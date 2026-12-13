export const GITHUB_PROFILE = 'https://github.com/Phomhado';

export interface ContributionDay {
  date: string;
  count: number;
}

export interface ContributionCalendar {
  total: number;
  weeks: ContributionDay[][];
}

export interface GitHubActivity {
  repos: number | null;
  stars: number | null;
  commits: number | null;
  calendar: ContributionCalendar | null;
  period: { from: string; to: string } | null;
}

export function isCount(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}

export function isDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}
