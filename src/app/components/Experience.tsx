import Reveal from '../motion/Reveal';
import { employer, experience } from '@/constants/experience';

interface ExperienceProps {
  full?: boolean;
  standalone?: boolean;
}

export default function Experience({ full = false, standalone = false }: ExperienceProps) {
  const Employer = standalone ? 'h2' : 'h3';
  const Role = standalone ? 'h3' : 'h4';
  return (
    <>
      <Employer>{employer}</Employer>
      {experience.map(({ title, dates, contributions }) => (
        <Reveal as="article" key={title} className="job">
          <div>
            <Role>{title}</Role>
            <p className="annotation">{dates}</p>
          </div>
          <ul className="contributions">
            {(full ? contributions : contributions.slice(0, 2)).map(item => <li key={item}>{item}</li>)}
          </ul>
        </Reveal>
      ))}
    </>
  );
}
