'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { projects, type Project } from '@/data/projects';
import { getWorkbenchData } from '@/data/workbench';
import {
  AtelierSurface,
  ChapterHeader,
  EditorialAction,
  SpecPairGrid,
} from './AtelierPrimitives';
import { MobileProjectVisual } from './MobileProjectVisual';
import { MobileWorkbench } from './MobileWorkbench';
import { useAtelierReveal } from './motion';

export function MobileCaseStudy({ project }: { project: Project }) {
  const study = project.caseStudy;
  const system = getWorkbenchData(project.id);
  const rootRef = useRef<HTMLElement>(null);
  const [openStep, setOpenStep] = useState<number>(0);

  useAtelierReveal(rootRef, { selector: '[data-study-reveal]', y: 10, perElement: true });

  if (!study || !system) return null;

  const index = projects.findIndex((item) => item.id === project.id);
  const next = projects[(index + 1) % projects.length];
  const previous = projects[(index + projects.length - 1) % projects.length];

  const hasLive = Boolean(
    project.liveUrl && project.liveUrl !== '#' && !project.liveUrl.includes('localhost')
  );
  const hasGithub = Boolean(project.githubUrl && project.githubUrl !== '#');

  const statusLabel = hasLive
    ? 'Live Deployment'
    : hasGithub
      ? 'Source Available'
      : 'Documented Prototype';

  const accentStyle = {
    '--p-accent-dark': project.accentColor || 'var(--at-accent)',
    '--p-accent-light': project.accentColorLight || 'var(--at-accent)',
  } as React.CSSProperties;

  return (
    <main
      ref={rootRef}
      className="atelier-main"
      data-project={project.id}
      style={accentStyle}
    >
      <div className="at-cs-breadcrumb">
        <Link href="/projects" className="at-link-inline">
          ← Project Archive
        </Link>
        <span className="atelier-micro">
          STUDY 0{index + 1} OF 0{projects.length}
        </span>
      </div>

      {/* HERO */}
      <header className="at-cs-hero">
        <div className="at-cs-status-row">
          <span className="at-feature-cat">{project.category}</span>
          <span className="at-badge at-badge-accent">{statusLabel}</span>
        </div>

        <h1 className="at-cs-title">
          {project.title}
          <span className="at-cs-title-dot">.</span>
        </h1>

        <p className="at-cs-thesis">{study.idea || project.solution}</p>

        <MobileProjectVisual project={project} />

        <SpecPairGrid
          items={[
            { term: 'Role', value: project.role },
            { term: 'Domain', value: project.category },
            { term: 'Status', value: statusLabel },
            { term: 'Primary Stack', value: project.technology.slice(0, 3).join(' · ') },
          ]}
        />

        <div className="at-feature-actions">
          <EditorialAction href="#architecture" variant="primary" arrow="↓">
            Explore Architecture
          </EditorialAction>
          {hasLive && project.liveUrl && (
            <EditorialAction href={project.liveUrl} variant="accent" arrow="↗" external>
              Live System
            </EditorialAction>
          )}
          {hasGithub && project.githubUrl && (
            <EditorialAction href={project.githubUrl} variant="ghost" arrow="↗" external>
              Source Code
            </EditorialAction>
          )}
        </div>

        <nav aria-label="Case study chapters" className="at-cs-jump-strip">
          {[
            ['#problem', '01 Problem'],
            ['#architecture', '02 Architecture'],
            ['#implementation', '03 Modules'],
            ['#decisions', '04 Decisions'],
            ['#outcome', '05 Outcome'],
          ].map(([href, label]) => (
            <a key={href} href={href} className="at-cs-jump-link">
              {label}
            </a>
          ))}
        </nav>
      </header>

      {/* 01 // THE PROBLEM */}
      <section id="problem" className="at-section" data-study-reveal="">
        <ChapterHeader index="01" label="THE PROBLEM" meta="CONSTRAINTS" />
        <div className="at-stack-lg">
          <h2>Why this problem matters.</h2>
          <blockquote className="at-cs-pull">{study.problem}</blockquote>
          <p className="atelier-prose">{study.idea}</p>
        </div>
      </section>

      {/* 02 // TECHNICAL APPROACH & WORKBENCH */}
      <section id="architecture" className="at-section" data-study-reveal="">
        <ChapterHeader index="02" label="ARCHITECTURE" meta="INTERACTIVE" />
        <div className="at-stack-lg">
          <h2>How the system was designed.</h2>
          <p className="atelier-prose">{study.system}</p>
          <MobileWorkbench key={project.id} project={project} />
        </div>
      </section>

      {/* 03 // WHAT WAS IMPLEMENTED */}
      <section id="implementation" className="at-section" data-study-reveal="">
        <ChapterHeader
          index="03"
          label="IMPLEMENTATION"
          meta={`0${system.flowSteps.length} MODULES`}
        />
        <div className="at-stack-lg">
          <h2>What was implemented.</h2>
          <p className="atelier-prose">{study.solution}</p>

          <div className="at-cs-pipeline">
            {system.flowSteps.map((step, idx) => {
              const isOpen = openStep === idx;
              const detailModule = study.details[idx];
              return (
                <div key={step.stepNumber} className="at-cs-step-item">
                  <button
                    type="button"
                    className="at-cs-step-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenStep(isOpen ? -1 : idx)}
                  >
                    <span className="at-cs-step-num">{step.stepNumber}</span>
                    <span className="at-cs-step-title-col">
                      <span className="at-cs-step-title">{step.title}</span>
                      <span className="at-cs-step-phase">{step.phase}</span>
                    </span>
                    <span className="atelier-mono" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="at-cs-step-body">
                      <p className="atelier-prose">
                        {detailModule ? detailModule.content : step.summary}
                      </p>

                      <div className="at-cs-io-list">
                        {step.inputPayload && (
                          <div className="at-cs-io-row">
                            <span className="atelier-micro">INPUT</span>
                            <span className="at-spec-val">{step.inputPayload}</span>
                          </div>
                        )}
                        {step.processingAction && (
                          <div className="at-cs-io-row">
                            <span className="atelier-micro">PROCESSING</span>
                            <span className="at-spec-val">{step.processingAction}</span>
                          </div>
                        )}
                        {step.outputResult && (
                          <div className="at-cs-io-row">
                            <span className="atelier-micro">OUTPUT</span>
                            <span className="at-spec-val">{step.outputResult}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 04 // ENGINEERING CHALLENGE & DECISIONS */}
      <section id="decisions" className="at-section" data-study-reveal="">
        <ChapterHeader
          index="04"
          label="DECISIONS & TRADE-OFFS"
          meta={`0${system.decisions.length} CHOICES`}
        />
        <div className="at-stack-lg">
          <h2>Key engineering decisions.</h2>

          <AtelierSurface variant="grid" corners className="at-cs-challenge-plate">
            <span className="at-highlight-label">CORE CONSTRAINT {'//'} COMPLEXITY</span>
            <p className="atelier-lead">{study.challenge}</p>
          </AtelierSurface>

          <div className="at-cs-decisions-grid">
            {system.decisions.map((decision, idx) => (
              <article key={decision.id} className="at-cs-decision-plate">
                <span className="at-highlight-label">DECISION 0{idx + 1}</span>
                <h3 className="at-cs-decision-heading">{decision.title}</h3>
                <p className="atelier-prose">
                  {decision.choice} {decision.rationale}
                </p>
                <div className="at-highlight-strip">
                  <span className="at-highlight-label">CONSIDERED TRADE-OFF</span>
                  <span className="at-highlight-copy">{decision.tradeOff}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 05 // OUTCOME & STACK */}
      <section id="outcome" className="at-section" data-study-reveal="">
        <ChapterHeader
          index="05"
          label={project.id === 'pulsesync' ? 'DOCUMENTED RESULT' : 'OUTCOME'}
          meta="VERIFIED"
        />
        <div className="at-stack-lg">
          <h2>
            {project.id === 'pulsesync'
              ? 'Documented prototype scope.'
              : 'Actual outcome & artifacts.'}
          </h2>
          <p className="atelier-lead">{study.result}</p>

          <div className="at-stack">
            <span className="atelier-micro">COMPLETE TECHNOLOGY STACK</span>
            <div className="at-stack-row">
              {project.technology.map((tech) => (
                <span key={tech} className="at-tech-chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="at-feature-actions">
            {hasLive && project.liveUrl && (
              <EditorialAction href={project.liveUrl} variant="primary" arrow="↗" external>
                Open Live System
              </EditorialAction>
            )}
            {hasGithub && project.githubUrl && (
              <EditorialAction
                href={project.githubUrl}
                variant={hasLive ? 'ghost' : 'primary'}
                arrow="↗"
                external
              >
                Inspect Source Code
              </EditorialAction>
            )}
            {!hasLive && !hasGithub && (
              <p className="atelier-prose">
                Documented hardware prototype without linked firmware repository or public deployment.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* NEXT / PREVIOUS NAVIGATION */}
      <nav aria-label="More case studies" className="at-cs-neighbors">
        <div className="at-cs-neighbor-grid">
          <Link href={`/projects/${previous.id}`} className="at-cs-neighbor-card">
            <span className="atelier-micro">← PREVIOUS</span>
            <span className="at-cs-neighbor-title">{previous.title}</span>
            <span className="atelier-micro">{previous.category}</span>
          </Link>

          <Link
            href={`/projects/${next.id}`}
            className="at-cs-neighbor-card at-cs-neighbor-card--next"
          >
            <span className="atelier-micro">NEXT →</span>
            <span className="at-cs-neighbor-title">{next.title}</span>
            <span className="atelier-micro">{next.category}</span>
          </Link>
        </div>

        <Link href="/projects" className="at-link-inline">
          Browse all 0{projects.length} case studies →
        </Link>
      </nav>
    </main>
  );
}
