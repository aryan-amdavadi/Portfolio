'use client';

import Link from 'next/link';
import { projects, type Project } from '@/data/projects';
import { MobileHero } from './MobileHero';
import { MobileShowcase } from './MobileShowcase';
import { MobilePractice } from './MobilePractice';

export function ProjectResources({ project }: { project: Project }) {
  return (
    <div className="folio-links">
      {project.githubUrl && (
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="at-link-inline">
          Source code ↗
        </a>
      )}
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="at-link-inline">
          Visit project ↗
        </a>
      )}
    </div>
  );
}

export function MobileArchive() {
  return (
    <main className="folio">
      <header className="folio-intro">
        <Link href="/">← Home</Link>
        <h1>Project archive<span>.</span></h1>
        <p>Six engineering studies, from shared expenses to embedded sensing.</p>
      </header>
      {projects.map((project, i) => (
        <article className="folio-entry" key={project.id}>
          <small>0{i + 1} / {project.category}</small>
          <h2><Link href={'/projects/' + project.id}>{project.title} ↗</Link></h2>
          <p>{project.problem}</p>
          <p className="folio-stack">{project.technology.join(' · ')}</p>
          <ProjectResources project={project} />
        </article>
      ))}
      <Link href="/#connect">Contact Aryan →</Link>
    </main>
  );
}

export function MobileHome() {
  return (
    <main id="top" className="atelier-main">
      <MobileHero />
      <MobileShowcase />
      <MobilePractice />
    </main>
  );
}
