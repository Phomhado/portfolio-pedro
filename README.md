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

## GitHub statistics

Set `GITHUB_TOKEN` in `.env.local` and in the deployment environment. Use a token
for `Phomhado` with access to the repositories you want counted and permission to
read private contributions (a classic token uses `repo` and `read:user`). Restart
the dev server after configuration.

The homepage displays the aggregate count of repositories owned by the account
and all-time commit contributions GitHub records for it. The API returns only
the two totals. Stats display as unavailable without a valid token.
