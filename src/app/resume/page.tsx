import type { Metadata } from 'next';
import Link from 'next/link';
import { CONTACT_INFO } from '@/constants';
import Experience from '../components/Experience';

const title = 'Résumé';
const description = 'Résumé of Pedro Henrique Oliveira, a frontend engineer with 3+ years of production software experience and full-stack capabilities.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title: `${title} | Pedro Henrique Oliveira`, description, type: 'website' },
};

export default function Resume() {
  return (
    <main id="main" className="resume">
      <div className="page-intro">
        <h1>Pedro Henrique Oliveira</h1>
        <p className="lead">Frontend Engineer</p>
        <p>Curitiba, Brazil (UTC−3) · Open to remote opportunities worldwide</p>
        <div className="links">
          {CONTACT_INFO.filter(({ type }) => type !== 'phone').map(({ type, label, href, value }) => (
            <a key={type} className="inline-link" href={href}>
              {type === 'email' ? value : label}
            </a>
          ))}
        </div>
      </div>
      <section>
        <h2>experience</h2>
        <p className="prose">
          I specialize in React, Next.js, and TypeScript, with 3+ years of experience building
          production software, including my internship. My work spans design systems, internal
          interfaces, API integration, and production delivery.
        </p>
        <Experience full />
      </section>
      <section>
        <h2>selected project</h2>
        <p className="prose">
          <Link className="inline-link" href="/projects#sentinel">Sentinel</Link>
          {' · '}A desktop app for live CPU, memory, and disk monitoring built with React, TypeScript, Tauri, and Rust.
        </p>
      </section>
    </main>
  );
}
