'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { projects, type Project } from '@/data/projects';
import { ChapterHeader, EditorialAction } from './AtelierPrimitives';
import { MobileProjectVisual } from './MobileProjectVisual';
import { useAtelierReveal } from './motion';

type ArchiveFilter = 'all' | 'fullstack' | 'systems' | 'hardware';

function matchesFilter(project: Project, filter: ArchiveFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'fullstack') {
    return project.id === 'splitsphere' || project.id === 'tabster' || project.id === 'enginexus';
  }
  if (filter === 'systems') {
    return project.id === 'rapaport' || project.id === 'secretspeak';
  }
  return project.id === 'pulsesync';
}

export function MobileArchive() {
  const rootRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<ArchiveFilter>('all');

  useAtelierReveal(rootRef, { selector: '[data-archive-reveal]', y: 10, perElement: true });

  const filtered = useMemo(
    () => projects.filter((p) => matchesFilter(p, filter)),
    [filter]
  );

  return (
    <main ref={rootRef} className="atelier-main">
      <div className="at-cs-breadcrumb">
        <Link href="/" className="at-link-inline">
          ← Studio Home
        </Link>
        <span className="atelier-micro">
          CATALOG {'//'} 0{filtered.length} OF 0{projects.length}
        </span>
      </div>

      <header className="at-archive-hero">
        <h1>
          Project<br />
          <em>archive</em>
          <span className="at-hero-dot">.</span>
        </h1>
        <p className="atelier-lead">
          Six engineering monographs — from ledger settlement graphs and pricing matrices to seeded language rules and embedded sensing.
        </p>

        <div className="at-archive-filters" role="group" aria-label="Filter projects by discipline">
          {(
            [
              ['all', 'All (06)'],
              ['fullstack', 'Full-Stack (03)'],
              ['systems', 'Pricing & Language (02)'],
              ['hardware', 'Hardware (01)'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className="at-filter-btn"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      <section className="at-section at-section--flush" aria-label="Project archive index">
        <ChapterHeader
          index="01"
          label="INDEX"
          meta={`SHOWING 0${filtered.length}`}
        />

        <div className="at-archive-list">
          {filtered.map((project) => {
            const globalIndex = projects.findIndex((p) => p.id === project.id);
            const hasLive = Boolean(project.liveUrl && project.liveUrl !== '#');
            return (
              <article
                key={project.id}
                data-project={project.id}
                data-archive-reveal=""
                className="at-archive-entry"
                style={
                  {
                    '--p-accent-dark': project.accentColor || 'var(--at-accent)',
                    '--p-accent-light': project.accentColorLight || 'var(--at-accent)',
                  } as React.CSSProperties
                }
              >
                <div className="at-archive-head">
                  <div className="at-stack" style={{ gap: '0.35rem' }}>
                    <span className="at-feature-cat">
                      {project.category} · {project.role}
                    </span>
                    <Link
                      href={`/projects/${project.id}`}
                      className="at-archive-title-link"
                    >
                      <h2 className="at-archive-title">{project.title}</h2>
                    </Link>
                  </div>
                  <span className="at-feature-num-giant" aria-hidden="true">
                    0{globalIndex + 1}
                  </span>
                </div>

                <MobileProjectVisual project={project} />

                <p className="atelier-prose">{project.problem}</p>

                <div className="at-stack-row">
                  {project.technology.map((tech) => (
                    <span key={tech} className="at-tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="at-feature-actions">
                  <EditorialAction href={`/projects/${project.id}`} variant="primary">
                    Read Case Study
                  </EditorialAction>
                  {hasLive && project.liveUrl && (
                    <EditorialAction href={project.liveUrl} variant="accent" arrow="↗" external>
                      Live
                    </EditorialAction>
                  )}
                  {project.githubUrl && (
                    <EditorialAction href={project.githubUrl} variant="ghost" arrow="↗" external>
                      Source
                    </EditorialAction>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="at-section">
        <ChapterHeader index="02" label="COLLABORATE" meta="CONTACT" />
        <div className="at-stack-lg">
          <h2 className="at-connect-display">
            Want to inspect or <em>build</em> together?
          </h2>
          <EditorialAction href="/#connect" variant="primary">
            Contact Aryan
          </EditorialAction>
        </div>
      </section>
    </main>
  );
}
