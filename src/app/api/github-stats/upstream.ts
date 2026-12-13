import { isCount, isDate, type ContributionCalendar, type GitHubActivity } from '@/types/github-activity';

const ACCOUNT = 'Phomhado';
const BASE = 'https://api.github.com';
const DAY = 86_400_000;
type Activity = Pick<GitHubActivity, 'commits' | 'calendar' | 'period'>;

export class UpstreamFailure extends Error {
  constructor(readonly retryAt: number, readonly partial?: Activity) {
    super('GitHub activity source unavailable');
  }
}

function failure(
  source: string, reason: string,
  details: { status?: number; githubRequestId?: string; graphqlErrors?: number } = {},
  retryAt = Date.now() + 60_000,
  partial?: Activity,
): never {
  console.warn(JSON.stringify({ event: 'github_activity_failure', source, reason, ...details, retryAt }));
  throw new UpstreamFailure(retryAt, partial);
}

function record(value: unknown): Record<string, unknown> | undefined {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    ? value as Record<string, unknown> : undefined;
}

function retryTime(headers: Headers): number {
  const now = Date.now();
  const after = headers.get('retry-after');
  const reset = headers.get('x-ratelimit-remaining') === '0'
    ? Number(headers.get('x-ratelimit-reset')) * 1000 : 0;
  const retry = after && /^\d+$/.test(after) ? now + Number(after) * 1000 : Date.parse(after ?? '');
  return Math.max(now + 60_000, Number.isFinite(retry) ? retry : 0, Number.isFinite(reset) ? reset : 0);
}

async function request(source: string, path: string, signal: AbortSignal, body?: object, token?: string) {
  let response: Response;
  try {
    response = await fetch(BASE + path, {
      method: body ? 'POST' : 'GET',
      cache: 'no-store',
      signal,
      headers: body
        ? { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }
        : { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    return failure(source, signal.aborted ? 'timeout' : 'network_error');
  }

  const id = response.headers.get('x-github-request-id') ?? '';
  const details = {
    status: response.status,
    githubRequestId: /^[a-f\d:]{1,80}$/i.test(id) ? id : undefined,
  };
  let data: unknown;
  try {
    data = await response.json();
  } catch {
    if (signal.aborted) return failure(source, 'timeout', details);
    if (response.ok) return failure(source, 'unexpected_response', details);
  }

  const message = record(data)?.message;
  const rateLimited = response.status === 429 || response.headers.has('retry-after')
    || response.headers.get('x-ratelimit-remaining') === '0'
    || (typeof message === 'string' && /rate limit/i.test(message));
  if (!response.ok) {
    const reason = rateLimited ? 'rate_limit' : response.status === 401 ? 'authentication'
      : response.status === 403 ? 'permissions' : 'upstream_http';
    return failure(source, reason, details, retryTime(response.headers));
  }
  return { data, headers: response.headers, details };
}

export async function loadRepos() {
  const source = 'public_repository_count';
  const { data, details } = await request(source, '/users/' + ACCOUNT, AbortSignal.timeout(5000));
  const user = record(data);
  if (user?.login !== ACCOUNT || !isCount(user.public_repos)) {
    return failure(source, 'unexpected_response', details);
  }
  return user.public_repos;
}

export async function loadStars() {
  const source = 'public_repository_stars';
  const signal = AbortSignal.timeout(6500);
  const seen = new Set<number>();
  let stars = 0;
  for (let page = 1; page <= 100; page++) {
    const path = '/users/' + ACCOUNT + '/repos?type=owner&sort=full_name&per_page=100&page=' + page;
    const { data, headers, details } = await request(source, path, signal);
    if (!Array.isArray(data) || data.length > 100) return failure(source, 'unexpected_response', details);
    for (const value of data) {
      const repo = record(value);
      if (!repo || repo.private !== false || record(repo.owner)?.login !== ACCOUNT
        || !isCount(repo.id) || seen.has(repo.id) || !isCount(repo.stargazers_count)) {
        return failure(source, 'unexpected_response', details);
      }
      seen.add(repo.id);
      stars += repo.stargazers_count;
    }
    if (!isCount(stars)) return failure(source, 'unexpected_response', details);
    if (!/(?:^|,)\s*<[^>]+>;\s*rel="next"/.test(headers.get('link') ?? '')) return stars;
    if (!data.length) return failure(source, 'unexpected_response', details);
  }
  return failure(source, 'pagination_limit');
}

function readCalendar(value: unknown, from: string, to: string): ContributionCalendar | null {
  const calendar = record(value);
  if (!calendar || !isCount(calendar.totalContributions) || !Array.isArray(calendar.weeks)
    || calendar.weeks.length > 54) return null;

  const weeks: ContributionCalendar['weeks'] = [];
  let total = 0;
  let previous = 0;
  for (const week of calendar.weeks) {
    const days = record(week)?.contributionDays;
    if (!Array.isArray(days) || !days.length || days.length > 7) return null;
    const parsed = [];
    for (const value of days) {
      const day = record(value);
      if (!day || !isDate(day.date) || !isCount(day.contributionCount)
        || day.date < from || day.date > to) return null;
      const time = Date.parse(day.date);
      if (previous && time !== previous + DAY) return null;
      previous = time;
      total += day.contributionCount;
      parsed.push({ date: day.date, count: day.contributionCount });
    }
    weeks.push(parsed);
  }
  if (total !== calendar.totalContributions) return null;
  return { total, weeks };
}

export async function loadActivity(): Promise<Activity> {
  const source = 'contributions';
  const token = process.env.GITHUB_TOKEN?.trim();
  if (!token) return failure(source, 'missing_configuration', {}, Date.now() + 300_000);
  const to = new Date();
  const from = new Date(to);
  from.setUTCHours(0, 0, 0, 0);
  from.setUTCDate(from.getUTCDate() - 364);
  const period = { from: from.toISOString().slice(0, 10), to: to.toISOString().slice(0, 10) };

  const { data, headers, details } = await request(source, '/graphql', AbortSignal.timeout(5500), {
    query: `query PortfolioActivity($login: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $login) {
        contributionsCollection(from: $from, to: $to) {
          totalCommitContributions
          contributionCalendar {
            totalContributions
            weeks { contributionDays { date contributionCount } }
          }
        }
      }
    }`,
    variables: { login: ACCOUNT, from: from.toISOString(), to: to.toISOString() },
  }, token);

  const payload = record(data);
  const collection = record(record(record(payload?.data)?.user)?.contributionsCollection);
  const commits = isCount(collection?.totalCommitContributions) ? collection.totalCommitContributions : null;
  const calendar = readCalendar(collection?.contributionCalendar, period.from, period.to);
  const result = { commits, calendar, period };
  const errors = Array.isArray(payload?.errors) ? payload.errors : [];
  if (errors.length) {
    const codes = errors.map(value => record(value)?.type ?? record(record(value)?.extensions)?.code);
    const reason = codes.includes('RATE_LIMITED') || headers.get('x-ratelimit-remaining') === '0' ? 'rate_limit'
      : codes.includes('FORBIDDEN') ? 'permissions' : 'graphql_error';
    return failure(source, reason, { ...details, graphqlErrors: errors.length }, retryTime(headers), result);
  }
  if (commits === null || calendar === null) {
    return failure(source, 'unexpected_response', details, undefined, result);
  }
  return result;
}
