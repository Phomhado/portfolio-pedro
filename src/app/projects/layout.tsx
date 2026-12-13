import type { Metadata } from 'next';

const title = 'Selected Work';
const description = 'Engineering case studies from Pedro Henrique Oliveira, including Sentinel, the Barihaus design system, and internal workflow interfaces.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title: `${title} | Pedro Henrique Oliveira`, description, type: 'website' },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
