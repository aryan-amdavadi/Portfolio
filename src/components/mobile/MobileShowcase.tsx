'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { projects, type Project } from '@/data/projects';
import { ChapterHeader, EditorialAction } from './AtelierPrimitives';
import { MobileProjectVisual } from './MobileProjectVisual';
import { MobileWorkbench } from './MobileWorkbench';
import { prefersReducedMotion, useAtelierReveal } from './motion';

function getAccentVars(project: Project): React.CSSProperties {
  return {
    '--p-accent-dark': project.accentColor || 'var(--at-accent)',
    '--p-accent-light': project.accentColorLight || 'var(--at-accent)',
  } as React.CSSProperties;
}

export function MobileShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const [workbenchIndex, setWorkbenchIndex] = useState(0);
  const [secretMode, setSecretMode] = useState<'encode' | 'decode'>('encode');

  useAtelierReveal(sectionRef, { selector: '[data-showcase-reveal]', y: 12, perElement: true });

  const workbenchProject = projects[workbenchIndex];

  function inspectInWorkbench(idx: number) {
    setWorkbenchIndex(idx);
    dockRef.current?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  }

  return (
    <section id="work" className="at-section" ref={sectionRef}>
      <ChapterHeader index="01" label="SELECTED WORK" meta="06 SYSTEMS" />

      <div className="at-stack-lg">
        <div className="at-stack" data-showcase-reveal="">
          <h2>Engineered systems, presented as monographs.</h2>
          <p className="atelier-prose">
            Each build solves a distinct structural constraint — from financial graph reduction and matrix lookup to language tokenization and embedded scheduling.
          </p>
        </div>

        <nav aria-label="Project exhibition quick jump" className="at-showcase-index" data-showcase-reveal="">
          {projects.map((p, idx) => (
            <a key={p.id} href={`#project-${p.id}`} className="at-index-pill">
              <span className="at-index-pill-num">0{idx + 1}</span>
              <span className="at-index-pill-name">{p.title}</span>
            </a>
          ))}
        </nav>

        <div className="at-exhibition">
          {/* 01 // SPLITSPHERE — Asymmetric Giant Numeral Bleed */}
          {(() => {
            const p = projects[0];
            return (
              <article
                id={`project-${p.id}`}
                data-project={p.id}
                style={getAccentVars(p)}
                className="at-feature"
                data-showcase-reveal=""
              >
                <div className="at-feature-head-bleed">
                  <div className="at-stack">
                    <span className="at-feature-cat">{p.category}</span>
                    <h3 className="at-feature-title">{p.title}</h3>
                  </div>
                  <span className="at-feature-num-giant" aria-hidden="true">01</span>
                </div>

                <MobileProjectVisual project={p} />

                <p className="atelier-prose">{p.problem}</p>

                <div className="at-highlight-strip">
                  <span className="at-highlight-label">TECHNICAL HIGHLIGHT {'//'} SETTLEMENT ENGINE</span>
                  <span className="at-highlight-copy">{p.caseStudy?.solution}</span>
                </div>

                <div className="at-stack-row">
                  {p.technology.map((tech) => (
                    <span key={tech} className="at-tech-chip">{tech}</span>
                  ))}
                </div>

                <div className="at-feature-actions">
                  <EditorialAction href={`/projects/${p.id}`} variant="primary">
                    Read Case Study
                  </EditorialAction>
                  <button
                    type="button"
                    className="at-btn at-btn-ghost"
                    onClick={() => inspectInWorkbench(0)}
                  >
                    <span>Architecture</span>
                    <span aria-hidden="true">↓</span>
                  </button>
                </div>
              </article>
            );
          })()}

          {/* 02 // RAPAPORT CALCULATOR — Elevated Architectural Plate */}
          {(() => {
            const p = projects[1];
            return (
              <article
                id={`project-${p.id}`}
                data-project={p.id}
                style={getAccentVars(p)}
                className="at-feature at-feature--framed at-corners"
                data-showcase-reveal=""
              >
                <div className="at-feature-meta-row">
                  <span className="at-feature-cat">02 {'//'} {p.category}</span>
                  <span className="at-feature-role">{p.role}</span>
                </div>

                <h3 className="at-feature-title">{p.title}</h3>

                <div className="at-duplex-grid">
                  <div className="at-duplex-cell">
                    <strong>Ingestion</strong>
                    <span>ExcelJS worksheet import with bound carry-forward</span>
                  </div>
                  <div className="at-duplex-cell">
                    <strong>Valuation</strong>
                    <span>Normalized grade lookup with carat adjustment</span>
                  </div>
                </div>

                <MobileProjectVisual project={p} />

                <p className="atelier-prose">{p.problem}</p>

                <div className="at-stack-row">
                  {p.technology.map((tech) => (
                    <span key={tech} className="at-tech-chip">{tech}</span>
                  ))}
                </div>

                <div className="at-feature-actions">
                  <EditorialAction href={`/projects/${p.id}`} variant="primary">
                    Read Case Study
                  </EditorialAction>
                  <button
                    type="button"
                    className="at-btn at-btn-ghost"
                    onClick={() => inspectInWorkbench(1)}
                  >
                    <span>Architecture</span>
                    <span aria-hidden="true">↓</span>
                  </button>
                </div>
              </article>
            );
          })()}

          {/* 03 // SECRETSPEAK — Interactive Token Specimen */}
          {(() => {
            const p = projects[2];
            return (
              <article
                id={`project-${p.id}`}
                data-project={p.id}
                style={getAccentVars(p)}
                className="at-feature"
                data-showcase-reveal=""
              >
                <div className="at-feature-head-bleed">
                  <div className="at-stack">
                    <span className="at-feature-cat">{p.category}</span>
                    <h3 className="at-feature-title">{p.title}</h3>
                  </div>
                  <span className="at-feature-num-giant" aria-hidden="true">03</span>
                </div>

                <div className="at-specimen-toggle" role="group" aria-label="SecretSpeak translation direction specimen">
                  <button
                    type="button"
                    className="at-specimen-btn"
                    aria-pressed={secretMode === 'encode'}
                    onClick={() => setSecretMode('encode')}
                  >
                    Forward Pass
                  </button>
                  <button
                    type="button"
                    className="at-specimen-btn"
                    aria-pressed={secretMode === 'decode'}
                    onClick={() => setSecretMode('decode')}
                  >
                    Reverse Decode
                  </button>
                </div>

                <MobileProjectVisual project={p} interactiveMode={secretMode} />

                <div className="at-highlight-strip">
                  <span className="at-highlight-label">REVERSIBLE DISPATCH {'//'} SHARED SEED</span>
                  <span className="at-highlight-copy">{p.solution}</span>
                </div>

                <div className="at-stack-row">
                  {p.technology.map((tech) => (
                    <span key={tech} className="at-tech-chip">{tech}</span>
                  ))}
                </div>

                <div className="at-feature-actions">
                  <EditorialAction href={`/projects/${p.id}`} variant="primary">
                    Read Case Study
                  </EditorialAction>
                  {p.liveUrl && (
                    <EditorialAction href={p.liveUrl} variant="accent" arrow="↗" external>
                      Live App
                    </EditorialAction>
                  )}
                  <button
                    type="button"
                    className="at-btn at-btn-ghost"
                    onClick={() => inspectInWorkbench(2)}
                  >
                    <span>Architecture</span>
                    <span aria-hidden="true">↓</span>
                  </button>
                </div>
              </article>
            );
          })()}

          {/* 04 // TABSTER — Recessed Accent-Banded Commerce Plate */}
          {(() => {
            const p = projects[3];
            return (
              <article
                id={`project-${p.id}`}
                data-project={p.id}
                style={getAccentVars(p)}
                className="at-feature at-feature--banded"
                data-showcase-reveal=""
              >
                <div className="at-feature-meta-row">
                  <span className="at-feature-cat">04 {'//'} {p.category}</span>
                  <span className="at-feature-role">{p.role}</span>
                </div>

                <h3 className="at-feature-title">{p.title}</h3>

                <p className="atelier-prose">{p.solution}</p>

                <MobileProjectVisual project={p} />

                <div className="at-duplex-grid">
                  <div className="at-duplex-cell">
                    <strong>Guest State</strong>
                    <span>Browser localStorage cart</span>
                  </div>
                  <div className="at-duplex-cell">
                    <strong>Account State</strong>
                    <span>MySQL orders &amp; order_items</span>
                  </div>
                </div>

                <div className="at-stack-row">
                  {p.technology.map((tech) => (
                    <span key={tech} className="at-tech-chip">{tech}</span>
                  ))}
                </div>

                <div className="at-feature-actions">
                  <EditorialAction href={`/projects/${p.id}`} variant="primary">
                    Read Case Study
                  </EditorialAction>
                  <button
                    type="button"
                    className="at-btn at-btn-ghost"
                    onClick={() => inspectInWorkbench(3)}
                  >
                    <span>Architecture</span>
                    <span aria-hidden="true">↓</span>
                  </button>
                </div>
              </article>
            );
          })()}

          {/* 05 // PULSESYNC — Instrument Plate with Explicit Prototype Scope */}
          {(() => {
            const p = projects[4];
            return (
              <article
                id={`project-${p.id}`}
                data-project={p.id}
                style={getAccentVars(p)}
                className="at-feature at-feature--instrument at-corners"
                data-showcase-reveal=""
              >
                <div className="at-feature-meta-row">
                  <span className="at-feature-cat">05 {'//'} {p.category}</span>
                  <span className="at-badge at-badge-accent">DOCUMENTED PROTOTYPE</span>
                </div>

                <h3 className="at-feature-title">{p.title}</h3>

                <MobileProjectVisual project={p} />

                <p className="atelier-prose">{p.problem}</p>

                <div className="at-highlight-strip">
                  <span className="at-highlight-label">TASK SEPARATION {'//'} ESP32 + FREERTOS</span>
                  <span className="at-highlight-copy">{p.solution}</span>
                </div>

                <div className="at-stack-row">
                  {p.technology.map((tech) => (
                    <span key={tech} className="at-tech-chip">{tech}</span>
                  ))}
                </div>

                <div className="at-feature-actions">
                  <EditorialAction href={`/projects/${p.id}`} variant="primary">
                    Read Case Study
                  </EditorialAction>
                  <button
                    type="button"
                    className="at-btn at-btn-ghost"
                    onClick={() => inspectInWorkbench(4)}
                  >
                    <span>Architecture</span>
                    <span aria-hidden="true">↓</span>
                  </button>
                </div>
              </article>
            );
          })()}

          {/* 06 // ENGINEXUS — Asymmetric Two-Track Dossier */}
          {(() => {
            const p = projects[5];
            return (
              <article
                id={`project-${p.id}`}
                data-project={p.id}
                style={getAccentVars(p)}
                className="at-feature"
                data-showcase-reveal=""
              >
                <div className="at-feature-head-bleed">
                  <div className="at-stack">
                    <span className="at-feature-cat">{p.category}</span>
                    <h3 className="at-feature-title">{p.title}</h3>
                  </div>
                  <span className="at-feature-num-giant" aria-hidden="true">06</span>
                </div>

                <div className="at-duplex-grid">
                  <div className="at-duplex-cell">
                    <strong>Constraint</strong>
                    <span>Avoid duplicate credit on already-covered skills</span>
                  </div>
                  <div className="at-duplex-cell">
                    <strong>Output</strong>
                    <span>Members, reasons &amp; team score JSON</span>
                  </div>
                </div>

                <MobileProjectVisual project={p} />

                <p className="atelier-prose">{p.solution}</p>

                <div className="at-stack-row">
                  {p.technology.map((tech) => (
                    <span key={tech} className="at-tech-chip">{tech}</span>
                  ))}
                </div>

                <div className="at-feature-actions">
                  <EditorialAction href={`/projects/${p.id}`} variant="primary">
                    Read Case Study
                  </EditorialAction>
                  <button
                    type="button"
                    className="at-btn at-btn-ghost"
                    onClick={() => inspectInWorkbench(5)}
                  >
                    <span>Architecture</span>
                    <span aria-hidden="true">↓</span>
                  </button>
                </div>
              </article>
            );
          })()}
        </div>

        {/* Interactive Engineering Workbench Console */}
        <div id="workbench-console" ref={dockRef} className="at-showcase-workbench-dock">
          <div className="at-stack">
            <span className="atelier-micro">INTERACTIVE ARCHITECTURE CONSOLE {'//'} SELECT SYSTEM</span>
            <div className="at-workbench-switcher" role="group" aria-label="Select project for engineering workbench">
              {projects.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  className="at-wb-pick"
                  aria-pressed={workbenchIndex === idx}
                  onClick={() => setWorkbenchIndex(idx)}
                >
                  <span className="at-wb-pick-num">0{idx + 1}</span>
                  <span className="at-wb-pick-title">{p.title}</span>
                </button>
              ))}
            </div>
          </div>

          <MobileWorkbench key={workbenchProject.id} project={workbenchProject} />

          <Link href="/projects" className="at-link-inline">
            Browse full project archive (06) →
          </Link>
        </div>
      </div>
    </section>
  );
}
