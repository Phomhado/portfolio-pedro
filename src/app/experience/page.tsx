import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import Experience from '../components/Experience';
import Tenure from '../components/Tenure';
import Skills from '../components/Skills';

export default function History() {
  return (
    <main id="main">
      <div className="page-intro">
        <h1>experience<span>.</span></h1>
        <p>From frontend intern to full-stack developer, building production software at Banco Bari since November 2023.</p>
        <Tenure />
      </div>
      <section aria-label="Professional history">
        <Experience full standalone />
        <p className="annotation">Also used at Bari · Figma, Strapi, AWS ECS and S3, GitLab CI, and Docker</p>
        <Link className="inline-link" href="/projects#barihaus">Banco Bari case studies <FiArrowRight aria-hidden /></Link>
      </section>
      <Skills />
    </main>
  );
}
