import Link from 'next/link';
import { FiArrowDown, FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { CONTACT_INFO } from '@/constants';
import Experience from './components/Experience';
import GitHubStats from './components/GitHubStats';
import Skills from './components/Skills';
import Work from './components/Work';

export default function Home() {
  return (
    <main id="main">
      <section className="hero" aria-labelledby="intro">
        <div>
          <p className="availability">Available for remote work worldwide</p>
          <h1 id="intro">frontend engineer<span>.</span></h1>
          <p className="lead">I build thoughtful interfaces and the systems that power them.</p>
          <p className="bio">
            I’m Pedro Henrique Oliveira, a software engineer based in Brazil (UTC−3).
            I specialize in React, Next.js, and TypeScript, with 3+ years of experience
            building production software, including my internship.
          </p>
          <div className="links">
            <a href="#work" className="inline-link">Selected work <FiArrowDown aria-hidden /></a>
            <Link href="/resume" className="inline-link">Résumé <FiArrowUpRight aria-hidden /></Link>
            {CONTACT_INFO.filter(({ type }) => type === 'github' || type === 'linkedin').map(({ href, label }) => (
              <a className="inline-link" key={label} href={href}>{label} <FiArrowUpRight aria-hidden /></a>
            ))}
          </div>
        </div>
        <div className="desk" aria-hidden />
      </section>

      <section id="work">
        <div className="section-heading">
          <h2>selected work</h2>
          <Link className="inline-link" href="/projects">View all work <FiArrowRight aria-hidden /></Link>
        </div>
        <Work />
      </section>

      <section id="experience">
        <div className="section-heading">
          <h2>experience</h2>
          <Link className="inline-link" href="/experience">Full history <FiArrowRight aria-hidden /></Link>
        </div>
        <Experience />
      </section>

      <Skills />

      <section id="about">
        <h2>about me</h2>
        <p className="prose">
          I’m Pedro, a frontend engineer in Curitiba, Brazil. I like making complex workflows clear,
          down to the loading states and small interactions that tell people what’s happening.
          I’m curious about the systems behind the interface, from API contracts to what happens
          after a release. Outside work, I explore desktop development with Tauri and Rust through Sentinel.
        </p>
        <GitHubStats />
      </section>
    </main>
  );
}
