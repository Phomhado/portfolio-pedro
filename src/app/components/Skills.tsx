import Reveal from '../motion/Reveal';
const categories = [
  {
    title: 'Frontend engineering',
    description: 'I translate designs into responsive interfaces and shared components, with particular attention to data visualization, loading states, motion, and microinteractions.',
    tools: 'React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, Ant Design, Storybook, Redux, Framer Motion, Styled Components',
  },
  {
    title: 'Backend & full-stack',
    description: 'I connect interfaces to REST APIs and work across the application lifecycle, from database integration to deployment and incident fixes.',
    tools: 'Node.js, NestJS, PostgreSQL, REST APIs, Ruby on Rails',
  },
  {
    title: 'Software engineering',
    description: 'I use automated tests and CI/CD in production. In my own projects I explore desktop development with Tauri and Rust.',
    tools: 'Git, GitLab CI/CD, Jest, React Testing Library, Docker, AWS, Tauri, Rust',
  },
];

export default function Skills() {
  return (
    <section id="skills">
      <Reveal as="h2">technical expertise</Reveal>
      <p>Frontend by specialization. Full-stack by capability.</p>
      {categories.map(({ title, description, tools }) => (
        <Reveal className="skill" key={title}>
          <h3>{title}</h3>
          <div>
            <p>{description}</p>
            <p className="annotation">{tools}</p>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
