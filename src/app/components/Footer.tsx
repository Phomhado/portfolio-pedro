'use client';

import Reveal from '../motion/Reveal';

import Link from 'next/link';
import { FiArrowUp, FiClock } from 'react-icons/fi';
import { useLiveTime } from '../hooks/useLiveTime';
import { CONTACT_INFO } from '@/constants';

export default function Footer() {
  const reading = useLiveTime();
  return (
    <footer>
      <Reveal className="section-heading">
        <h2>contact</h2>
        <a href="#top" className="inline-link">Back to top <FiArrowUp aria-hidden /></a>
      </Reveal>
      <Reveal className="contact">
        <p>Open to remote frontend engineering opportunities worldwide.</p>
        <div className="links">
          {CONTACT_INFO.filter(({ type }) => type !== 'phone').map(({ href, type, label, value }) => (
            <a className="inline-link" key={type} href={href}>{type === 'email' ? value : label}</a>
          ))}
          <Link className="inline-link" href="/resume">Résumé</Link>
        </div>
      </Reveal>
      <Reveal className="colophon">
        <span>© {new Date().getFullYear()} Pedro Henrique Oliveira</span>
        <span><FiClock aria-hidden /> Curitiba, BR · <time dateTime={reading ? reading.date + 'T' + reading.time + '-03:00' : undefined}>{reading?.time ?? '––:––:––'}</time> UTC−3</span>
      </Reveal>
    </footer>
  );
}
