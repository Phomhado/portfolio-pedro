import type { Metadata } from 'next';

const title = 'Experience';
const description = 'Pedro Henrique Oliveira’s engineering experience at Bari Tecnologia, from Frontend Developer Intern to Full-Stack Developer at Banco Bari.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title: `${title} | Pedro Henrique Oliveira`, description, type: 'website' },
};

export default function ExperienceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
