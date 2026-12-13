import Work from '../components/Work';

export default function Projects() {
  return (
    <main id="main" className="archive">
      <div className="page-intro">
        <h1>selected work<span>.</span></h1>
        <p>Desktop and web projects, alongside design systems and internal tools at Banco Bari.</p>
      </div>
      <section aria-label="Case studies"><Work full /></section>
    </main>
  );
}
