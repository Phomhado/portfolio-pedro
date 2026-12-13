import Reveal from './motion/Reveal';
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
          <Reveal as="p" className="availability" heroOrder={0}>Available for remote work worldwide</Reveal>
          <Reveal heroOrder={1}><h1 id="intro">frontend engineer<span>.</span></h1></Reveal>
          <Reveal as="p" className="lead" heroOrder={2}>I build thoughtful interfaces and the systems that power them.</Reveal>
          <Reveal as="p" className="bio" heroOrder={3}>
            I’m Pedro Henrique Oliveira, a software engineer based in Brazil (UTC−3).
            I specialize in React, Next.js, and TypeScript, with 3+ years of experience
            building production software, including my internship.
          </Reveal>
          <Reveal className="links" heroOrder={4}>
            <a href="#work" className="inline-link">Selected work <FiArrowDown aria-hidden /></a>
            <Link href="/resume" className="inline-link">Résumé <FiArrowUpRight aria-hidden /></Link>
            {CONTACT_INFO.filter(({ type }) => type === 'github' || type === 'linkedin').map(({ href, label }) => (
              <a className="inline-link" key={label} href={href}>{label} <FiArrowUpRight aria-hidden /></a>
            ))}
          </Reveal>
        </div>
        <Reveal className="desk" heroOrder={5} decorative />
      </section>

      <section id="work">
        <Reveal className="section-heading">
          <h2>selected work</h2>
          <Link className="inline-link" href="/projects">View all work <FiArrowRight aria-hidden /></Link>
        </Reveal>
        <Work />
      </section>

      <section id="experience">
        <Reveal className="section-heading">
          <h2>experience</h2>
          <Link className="inline-link" href="/experience">Full history <FiArrowRight aria-hidden /></Link>
        </Reveal>
        <Experience />
      </section>

      <Skills />

      <section id="about">
        <Reveal as="h2">about me</Reveal>
        <Reveal as="p" className="prose">
          I’m Pedro, a frontend engineer in Curitiba, Brazil. I like making complex workflows clear,
          down to the loading states and small interactions that tell people what’s happening.
          I’m curious about the systems behind the interface, from API contracts to what happens
          after a release. Outside work, I explore desktop development with Tauri and Rust through Sentinel.
        </Reveal>
        <GitHubStats />
      </section>
    </main>
  );
}
