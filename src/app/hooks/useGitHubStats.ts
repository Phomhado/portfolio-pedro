'use client';

import { useEffect, useState } from 'react';
import { isCount, isDate, type GitHubActivity } from '@/types/github-activity';

const empty: GitHubActivity = { repos: null, stars: null, commits: null, calendar: null, period: null };

export function useGitHubStats() {
  const [stats, setStats] = useState(empty);
  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);
  const [retryAt, setRetryAt] = useState(0);

  function retry() {
    if (loading || retryAt) return;
    setLoading(true);
    setAttempt(value => value + 1);
  }

  useEffect(() => {
    if (!retryAt) return;
    const timer = window.setTimeout(() => setRetryAt(0), Math.max(0, retryAt - Date.now()));
    return () => window.clearTimeout(timer);
  }, [retryAt]);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timeout = window.setTimeout(() => controller.abort(), 10_000);

    async function load() {
      let retryDelay = 0;
      try {
        const response = await fetch('/api/github-stats', { signal: controller.signal });
        const seconds = Number(response.headers.get('retry-after'));
        if (Number.isFinite(seconds) && seconds > 0) retryDelay = Math.min(seconds, 2_147_000) * 1000;
        if (!response.ok) throw new Error('GitHub activity unavailable');
        const data = await response.json();
        if (!active) return;
        const numberOrNull = (value: unknown) => isCount(value) ? value : null;
        setStats(previous => ({
          repos: numberOrNull(data.repos) ?? previous.repos,
          stars: numberOrNull(data.stars) ?? previous.stars,
          commits: numberOrNull(data.commits) ?? previous.commits,
          period: isDate(data.period?.from) && isDate(data.period?.to) ? data.period : previous.period,
          calendar: isCount(data.calendar?.total) && Array.isArray(data.calendar.weeks)
            && data.calendar.weeks.every((week: unknown) => Array.isArray(week)
              && week.every(day => isDate(day?.date) && isCount(day?.count)))
            ? data.calendar : previous.calendar,
        }));
        if (retryDelay) setRetryAt(Date.now() + retryDelay);
      } catch {
        if (active) setRetryAt(Date.now() + (retryDelay || 60_000));
      } finally {
        window.clearTimeout(timeout);
        if (active) setLoading(false);
      }
    }

    void load();
    return () => {
      active = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [attempt]);

  return { stats, loading, retry, canRetry: !loading && !retryAt };
}
