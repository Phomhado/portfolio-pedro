'use client';

import { FiArrowUpRight } from 'react-icons/fi';
import { m, useReducedMotion } from 'framer-motion';
import { useId, useState } from 'react';
import AnimatedCounter from '../motion/AnimatedCounter';
import Reveal from '../motion/Reveal';
import { ease, timing } from '../motion/tokens';
import { GITHUB_PROFILE, type ContributionCalendar } from '@/types/github-activity';
import { useGitHubStats } from '../hooks/useGitHubStats';

const monthFormat = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' });
const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' });

function Calendar({ calendar }: { calendar: ContributionCalendar }) {
  const days = calendar.weeks.flat();
  const reduce = useReducedMotion();
  const dailyLabel = useId();
  const [selectedDate, setSelectedDate] = useState<string>();
  if (!days.length) return <p>No contributions recorded in this period.</p>;
  const foundIndex = days.findIndex(day => day.date === selectedDate);
  const index = foundIndex === -1 ? days.length - 1 : foundIndex;
  const selected = days[index];
  const selectedDescription = dateFormat.format(new Date(selected.date)) + ' · ' + selected.count + ' contributions';
  const leading = new Date(days[0].date).getUTCDay();
  const columns = Math.ceil((leading + days.length) / 7);
  const monthly = new Map<string, number>();
  const max = Math.max(1, ...days.map(day => day.count));
  for (const { date, count } of days) {
    const key = date.slice(0, 7);
    monthly.set(key, (monthly.get(key) ?? 0) + count);
  }

  return (
    <>
      <p>{calendar.total.toLocaleString('en-US')} contributions of all types</p>
      <m.div
        className="activity-calendar"
        aria-hidden="true"
        initial={reduce ? false : { opacity: 0.45, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : timing.reveal, ease }}
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {days.map(({ date, count }, index) => (
          <span key={date} data-selected={date === selected.date || undefined} data-level={Math.ceil(4 * count / max)} title={`${dateFormat.format(new Date(date))} · ${count}`}
            style={{
              gridRowStart: (leading + index) % 7 + 1,
              gridColumnStart: Math.floor((leading + index) / 7) + 1,
            }} />
        ))}
      </m.div>
      <div className="activity-scale" aria-hidden="true">Less
        {[0, 1, 2, 3, 4].map(level => <span key={level} data-level={level} />)} More
      </div>
      <details className="activity-details">
        <summary>Monthly contribution totals</summary>
        <div className="activity-date">
          <label htmlFor={dailyLabel}>Explore contribution days</label>
          <input id={dailyLabel} type="range" min={0} max={days.length - 1} value={index}
            aria-valuetext={selectedDescription}
            onChange={event => setSelectedDate(days[Number(event.target.value)].date)} />
          <p>{selectedDescription}</p>
        </div>
        <dl>
          {Array.from(monthly, ([month, count]) => (
            <div key={month}>
              <dt>{monthFormat.format(new Date(month + '-01'))} {month.slice(0, 4)}</dt>
              <dd>{count.toLocaleString('en-US')}</dd>
            </div>
          ))}
        </dl>
      </details>
    </>
  );
}

export default function GitHubStats() {
  const { stats, loading, retry, canRetry } = useGitHubStats();
  const unavailable = stats.repos === null || stats.stars === null || stats.commits === null || stats.calendar === null;

  return (
    <Reveal className="activity">
      <div className="section-heading">
        <h3>GitHub activity</h3>
        <a className="inline-link" href={GITHUB_PROFILE}>GitHub profile <FiArrowUpRight aria-hidden /></a>
      </div>
      <div aria-busy={loading}>
        <p className="sr-only" role="status">{loading ? 'Loading GitHub activity' : unavailable ? 'Some GitHub activity is unavailable' : 'GitHub activity loaded'}</p>
        <dl className="activity-metrics">
          {([
            ['Public repositories', stats.repos],
            ['Public repository stars', stats.stars],
            ['Commit contributions · last year', stats.commits],
          ] as const).map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                {value !== null ? <AnimatedCounter value={value} />
                  : loading ? <span className="activity-skeleton" aria-hidden="true" /> : 'Unavailable'}
              </dd>
            </div>
          ))}
        </dl>
        <p className="annotation">
          {stats.period
            ? `${dateFormat.format(new Date(stats.period.from))} – ${dateFormat.format(new Date(stats.period.to))} (UTC)`
            : 'Last 365 days (UTC)'}
          {' · GitHub-recorded activity'}
        </p>
        <div className="activity-history">
          {stats.calendar ? <Calendar calendar={stats.calendar} /> : loading
            ? <div className="activity-skeleton calendar-placeholder" aria-hidden="true" />
            : <p>Contribution calendar unavailable.</p>}
        </div>
      </div>
      {unavailable && loading && <p className="activity-feedback" role="status">Checking GitHub activity…</p>}
      {unavailable && !loading && canRetry && (
        <button className="inline-link" onClick={retry}>Try again</button>
      )}
      {unavailable && !loading && !canRetry && (
        <p className="activity-feedback" role="status">GitHub activity will refresh automatically.</p>
      )}
    </Reveal>
  );
}
