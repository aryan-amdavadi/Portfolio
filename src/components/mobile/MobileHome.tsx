'use client';

import { useState } from 'react';
import { MobileWorkbench } from './MobileWorkbench';
import Link from 'next/link';
import { projects, type Project } from '@/data/projects';

export function ProjectResources({ project }: { project: Project }) {
  return <div className="folio-links">
    {project.githubUrl && <a href={project.githubUrl}>Source code ↗</a>}
    {project.liveUrl && <a href={project.liveUrl}>Visit project ↗</a>}
  </div>;
}

export function MobileArchive() {
  return <main className="folio">
    <header className="folio-intro"><Link href="/">← Home</Link><h1>Project archive<span>.</span></h1><p>Six engineering studies, from shared expenses to embedded sensing.</p></header>
    {projects.map((project, i) => <article className="folio-entry" key={project.id}>
      <small>0{i + 1} / {project.category}</small><h2><Link href={'/projects/' + project.id}>{project.title} ↗</Link></h2>
      <p>{project.problem}</p><p className="folio-stack">{project.technology.join(' · ')}</p><ProjectResources project={project} />
    </article>)}
    <Link href="/#connect">Contact Aryan →</Link>
  </main>;
}

export function MobileHome() {
  const [index, setIndex] = useState(0);
  const project = projects[index];
  return <main className="folio">
    <header className="folio-hero">
      <small>Full-stack engineer</small>
      <h1>Aryan<br /><em>Amdavadi</em><span>.</span></h1>
      <p>I build software around real-world problems, from shared expenses to language tools. I’m exploring AI engineering next.</p>
      <a className="folio-action" href="#work">Explore my work <span>↓</span></a>
    </header>
    <section id="work"><small>Selected work</small><h2>Project explorer</h2>
      <div className="folio-pager">
        <button aria-label="Previous project" onClick={() => setIndex((index + projects.length - 1) % projects.length)}>←</button>
        <label>Project <select aria-label="Choose project" value={index} onChange={e => setIndex(Number(e.target.value))}>{projects.map((p, i) => <option key={p.id} value={i}>{i + 1} / {projects.length} · {p.title}</option>)}</select></label>
        <button aria-label="Next project" onClick={() => setIndex((index + 1) % projects.length)}>→</button>
      </div>
      <article key={project.id} className="folio-feature">
        <small>{project.category}</small><h3>{project.title}</h3><p>{project.problem}</p>
        <p className="folio-stack">{project.technology.join(' · ')}</p>
        <Link className="folio-action" href={'/projects/' + project.id}>Read case study <span>↗</span></Link>
        <ProjectResources project={project} />
        <MobileWorkbench project={project} />
      </article>
      <Link href="/projects">Browse the project archive →</Link>
    </section>
    <section id="builder"><small>The builder</small><h2>Software with a purpose.</h2><p>My work brings full-stack engineering and product thinking together. I start with the person using the system and the problem they need it to solve.</p></section>
    <section id="problem-system"><small>Systems</small><h2>From constraints to code.</h2><p>An expense ledger, a pricing grid and a sensor stream each need a different data model. I break down those constraints before designing the interface.</p></section>
    <section id="thinking"><small>Process</small><h2>How I work</h2><ol className="folio-process">{['Understand','Decompose','Design','Engineer','Test','Iterate'].map(step => <li key={step}>{step}</li>)}</ol></section>
    <section id="connect"><small>Contact</small><h2>Let’s build something.</h2><a className="folio-action" href="mailto:aryanb4256@gmail.com">Email Aryan ↗</a><div className="folio-links"><a href="https://github.com/aryan-amdavadi">GitHub ↗</a><a href="https://www.linkedin.com/in/amdavadi-aryan-6875b2380/">LinkedIn ↗</a></div></section>
  </main>;
}
