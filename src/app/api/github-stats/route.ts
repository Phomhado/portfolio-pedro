import { unstable_cache } from 'next/cache';
import { loadActivity, loadRepos, loadStars, UpstreamFailure } from './upstream';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function cachedSource<T>(name: string, load: () => Promise<T>) {
  let pending: Promise<T> | undefined;
  let failure: UpstreamFailure | undefined;
  const cached = unstable_cache(async () => {
    if (failure && failure.retryAt > Date.now()) throw failure;
    pending ??= load().catch((error: unknown) => {
      if (error instanceof UpstreamFailure) failure = error;
      throw error;
    }).finally(() => { pending = undefined; });
    return pending;
  }, ['portfolio-github-v1', name], { revalidate: 2700 });

  return async () => {
    try {
      return { value: await cached(), retryAt: 0 };
    } catch (error) {
      if (error instanceof UpstreamFailure) return { value: null, retryAt: error.retryAt, error };
      console.error(JSON.stringify({ event: 'github_activity_failure', source: name, reason: 'unexpected_internal_error' }));
      return { value: null, retryAt: Date.now() + 60_000 };
    }
  };
}

const getRepos = cachedSource('repos', loadRepos);
const getStars = cachedSource('stars', loadStars);
const getActivity = cachedSource('activity', loadActivity);

export async function GET() {
  const [repos, stars, activity] = await Promise.all([getRepos(), getStars(), getActivity()]);
  const contributions = activity.value ?? activity.error?.partial;
  const full = repos.value !== null && stars.value !== null && activity.value !== null;
  const unavailable = repos.value === null && stars.value === null
    && contributions?.commits == null && contributions?.calendar == null;
  const retryAfter = Math.max(0, Math.ceil((Math.max(repos.retryAt, stars.retryAt, activity.retryAt) - Date.now()) / 1000));

  return Response.json({
    repos: repos.value,
    stars: stars.value,
    commits: contributions?.commits ?? null,
    calendar: contributions?.calendar ?? null,
    period: contributions?.period ?? null,
  }, {
    status: unavailable ? 503 : 200,
    headers: {
      'Cache-Control': full ? 'public, max-age=60' : 'no-store',
      ...(full ? { 'Vercel-CDN-Cache-Control': 's-maxage=2700, stale-while-revalidate=300' } : {}),
      ...(retryAfter ? { 'Retry-After': String(retryAfter) } : {}),
    },
  });
}
