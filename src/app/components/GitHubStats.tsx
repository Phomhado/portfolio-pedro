'use client';

import { useGitHubStats } from '../hooks/useGitHubStats';

export default function GitHubStats() {
  const { repos, commits, retry } = useGitHubStats();
  const loading = repos === 'loading';
  const unavailable = commits === 'unavailable' || repos === 'unavailable';

  return (
    <div className="stats">
      <a className="inline-link" href="https://github.com/Phomhado">GitHub</a>
      <span role="status" aria-busy={loading}>
        {loading && <span className="loading">Loading activity…</span>}
        {typeof repos === 'number' && <span>{repos} repositories</span>}
        {typeof commits === 'number' && <span>{commits.toLocaleString('en-US')} all-time commits</span>}
        {unavailable && <span>{typeof repos === 'number' ? 'Commits unavailable' : 'Activity unavailable'}</span>}
      </span>
      {unavailable && <button className="inline-link" onClick={retry}>Retry</button>}
    </div>
  );
}
