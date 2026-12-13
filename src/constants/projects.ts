interface Project {
  id: string;
  title: string;
  context: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'sentinel',
    title: 'Sentinel',
    context: 'Personal project · Desktop monitoring',
    description:
      'I built Sentinel to see live CPU, memory, and disk usage in one desktop interface. The React UI polls Tauri commands once a second, while Rust reuses a shared system monitor and keeps the last 60 CPU samples. That keeps operating system queries out of the UI and limits the history the app stores.',
    technologies: ['React', 'TypeScript', 'Tauri', 'Rust', 'Vite'],
    githubUrl: 'https://github.com/Phomhado/sentinel',
  },
  {
    id: 'barihaus',
    title: 'Barihaus Design System',
    context: 'Banco Bari · Shared component architecture',
    description:
      'I co-built a shared React component library for internal portals. We used Ant Design as the base and translated Figma designs into reusable components. Shared components gave the portals a common UI layer while application-specific workflows stayed in the portals.',
    technologies: ['React', 'TypeScript', 'Ant Design', 'Storybook', 'Figma'],
  },
  {
    id: 'pix',
    title: 'Pix Fraud-Prevention Interface',
    context: 'Banco Bari · Internal workflow',
    description:
      'I built the frontend for an internal workflow that looks up Pix payment keys through DICT and produces printable PDF reports. The same data had to be clear both on screen and in a standalone printed report.',
    technologies: ['React', 'REST APIs', 'PDF reports'],
  },
  {
    id: 'observability',
    title: 'Internal Logging and Observability Tool',
    context: 'Banco Bari · Internship project',
    description:
      'I built the frontend from scratch for an internal logging tool integrated with Datadog. The challenge was giving colleagues a dedicated React and TypeScript interface for the data that Datadog collected.',
    technologies: ['React', 'TypeScript', 'Datadog'],
  },
  {
    id: 'todo-webapp',
    title: 'Kanban To-Do App',
    context: 'Personal project · Full-stack workflow',
    description:
      'I built a Kanban-style board with four fixed stages to track tasks from To Do to Done. The Next.js frontend presents the board, while Rails and PostgreSQL keep each account’s tasks separate and record or clear the completion time as a task moves into or out of Done.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Ruby on Rails', 'PostgreSQL'],
    githubUrl: 'https://github.com/Phomhado/todo-app',
  },
  {
    id: 'devotional-api',
    title: 'Devotional API',
    context: 'Personal project · Backend development',
    description:
      'I built a Rails API for managing daily devotional entries. The REST API supports edits by entry ID and provides a date-based lookup so a client can show today’s devotional without fetching and filtering the full collection.',
    technologies: ['Ruby on Rails', 'SQLite', 'REST APIs'],
    githubUrl: 'https://github.com/Phomhado/devotional-api',
  },
];
