import Reveal from '../motion/Reveal';
import Link from 'next/link';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { PROJECTS } from '@/constants/projects';
import dashboard from '../sentinel.png';
import board from '../kanban.png';
import Preview from './Preview';

export default function Work({ full = false }: { full?: boolean }) {
  const Heading = full ? 'h2' : 'h3';
  const [sentinel, ...otherProjects] = PROJECTS;
  const projects = full ? otherProjects : otherProjects.slice(0, 2);

  return (
    <>
      <Reveal as="article" className="feature" id={sentinel.id}>
        <Preview image={dashboard} title="Sentinel dashboard" alt="Sentinel’s CPU load, memory usage and disk usage display" />
        <div>
          <Heading>{sentinel.title}</Heading>
          <p>{full ? sentinel.description : 'A desktop system monitor for tracking CPU, memory, and disk usage in real time. I built the React interface and connected it to a Rust backend through Tauri.'}</p>
          <ul className="tags" aria-label="Technologies">
            {sentinel.technologies.map(tech => <li key={tech}>{tech}</li>)}
          </ul>
          <div className="links">
            {!full && <Link className="inline-link" href="/projects#sentinel" aria-label="Case study: Sentinel">Case study <FiArrowRight aria-hidden /></Link>}
            <a href={sentinel.githubUrl} className="inline-link">GitHub <FiArrowUpRight aria-hidden /></a>
          </div>
        </div>
      </Reveal>
      {projects.map(project => project.id === 'todo-webapp' ? (
        <Reveal as="article" className="feature board" id={project.id} key={project.id}>
          <Preview image={board} title="Kanban board" alt="An empty task board with To Do, Doing, Test, and Done columns" />
          <div>
            <Heading>{project.title}</Heading>
            <p>{project.description}</p>
            <p className="annotation">{project.technologies.join(' · ')}</p>
            <a className="inline-link" href={project.githubUrl}>GitHub <FiArrowUpRight aria-hidden /></a>
          </div>
        </Reveal>
      ) : (
        <Reveal as="article" className="project-row" key={project.id} id={project.id}>
          <div>
            <Heading>{project.title}</Heading>
            <p className="annotation">{project.context}</p>
          </div>
          {full ? (
            <div>
              <p>{project.description}</p>
              <p className="annotation">{project.technologies.join(' · ')}</p>
              {project.githubUrl && <a className="inline-link" href={project.githubUrl}>GitHub <FiArrowUpRight aria-hidden /></a>}
            </div>
          ) : (
            <Link href={'/projects#' + project.id} className="inline-link" aria-label={'Case study: ' + project.title}>
              Case study <FiArrowRight aria-hidden />
            </Link>
          )}
        </Reveal>
      ))}
    </>
  );
}
