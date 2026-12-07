'use client';

import { useState } from 'react';
import Link from 'next/link';
import { projects, type Project } from '@/data/projects';
import { MobileWorkbench } from './MobileWorkbench';
import { MobileHero } from './MobileHero';
import { MobilePractice } from './MobilePractice';
import { ChapterHeader, EditorialAction } from './AtelierPrimitives';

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
  const [index, setIndex] = useState(0);
  const project = projects[index];

  return (
    <main id="top" className="atelier-main">
      <MobileHero />

      <section id="work" className="at-section">
        <ChapterHeader index="01" label="SELECTED WORK" meta="06 SYSTEMS" />
        <div className="at-stack">
          <h2>Project explorer</h2>
          <div className="folio-pager">
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => setIndex((index + projects.length - 1) % projects.length)}
            >
              ←
            </button>
            <label>
              Project{' '}
              <select
                aria-label="Choose project"
                value={index}
                onChange={(e) => setIndex(Number(e.target.value))}
              >
                {projects.map((p, i) => (
                  <option key={p.id} value={i}>
                    {i + 1} / {projects.length} · {p.title}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              aria-label="Next project"
              onClick={() => setIndex((index + 1) % projects.length)}
            >
              →
            </button>
          </div>
          <article key={project.id} className="at-plate at-stack">
            <span className="atelier-micro">{project.category}</span>
            <h3>{project.title}</h3>
            <p className="atelier-prose">{project.problem}</p>
            <div className="at-stack-row">
              {project.technology.map((tech) => (
                <span key={tech} className="at-tech-chip">{tech}</span>
              ))}
            </div>
            <EditorialAction href={'/projects/' + project.id}>
              Read case study
            </EditorialAction>
            <ProjectResources project={project} />
            <MobileWorkbench project={project} />
          </article>
          <Link href="/projects" className="at-link-inline">
            Browse the project archive →
          </Link>
        </div>
      </section>

      <MobilePractice />
    </main>
  );
}
