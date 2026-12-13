# Pedro Oliveira's Portfolio

Portfolio for Pedro Henrique Oliveira, a frontend engineer specializing in React, Next.js, and TypeScript, with experience across the stack. The site includes selected engineering case studies, professional experience, and a web résumé.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: TypeScript 7
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) + CSS custom properties
- **Animations**: [Framer Motion 12](https://www.framer.com/motion/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **Fonts**: IBM Plex Mono, self-hosted with Next.js

## Features

- Selected work with an expandable Sentinel dashboard preview
- Professional experience, technical expertise, and a printable web résumé
- Keyboard-accessible navigation and contact dialogs
- Local time in Curitiba and GitHub contribution totals
- Scroll progress and subtle transitions with reduced-motion support

## Development

```bash
npm install
npm run dev        # Start dev server (Turbopack)
npm run build      # Production build
npm run typecheck  # TypeScript check
```

Visit `http://localhost:3000`.

## Contact

- [LinkedIn](https://www.linkedin.com/in/pedro-he-oli-dev)
- [GitHub](https://github.com/Phomhado)
- pedro.he.oli10@gmail.com

## GitHub activity

Public repository counts and stars work without credentials. Stars include all owned public repositories, including forks, and are shown only after every page loads successfully.

For the contribution calendar and GitHub-recorded commit contributions, create a GitHub personal access token with no private repository access. A classic token with no scopes can read public information. No `repo` or `read:user` scope is needed for this public query. The calendar includes all contribution types GitHub makes visible to the credential. The commit count covers the last 365 UTC calendar dates, including today, and follows GitHub's contribution rules.

Copy `.env.example` to `.env.local`, set `GITHUB_TOKEN`, and restart the local server. In Vercel, open the project’s **Settings → Environment Variables**, add `GITHUB_TOKEN` to **Production**, then redeploy. Keep the token server-side and rotate it when it expires. The production endpoint is `/api/github-stats`. Check Vercel function logs for structured `github_activity_failure` events when a metric is unavailable.

Successful sources refresh after 45 minutes. The Next.js Data Cache can serve the last successful result while revalidating. Failed upstream results are not cached as statistics. Retry delays and in-flight deduplication are local to each running server instance.
