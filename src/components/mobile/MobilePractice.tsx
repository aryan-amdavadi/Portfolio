'use client';

import { useRef, useState } from 'react';
import { AtelierSurface, ChapterHeader, EditorialAction } from './AtelierPrimitives';
import { useAtelierReveal } from './motion';

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Understand',
    detail: 'Frame the user workflow, real-world friction, and exact boundary conditions before proposing tools.',
  },
  {
    num: '02',
    title: 'Decompose',
    detail: 'Isolate state transitions, data invariants, and competing constraints from surface presentation.',
  },
  {
    num: '03',
    title: 'Design',
    detail: 'Model schemas, API contracts, and deterministic algorithms alongside clear failure paths.',
  },
  {
    num: '04',
    title: 'Engineer',
    detail: 'Build modular, strictly typed backends and responsive interfaces with explicit edge-case handling.',
  },
  {
    num: '05',
    title: 'Test',
    detail: 'Validate boundary inputs, rounding and lookup rules, route contracts, and viewport ergonomics.',
  },
  {
    num: '06',
    title: 'Iterate',
    detail: 'Refine architecture and interaction clarity based on measured behavior and real usage feedback.',
  },
] as const;

export function MobilePractice() {
  const builderRef = useRef<HTMLElement>(null);
  const systemsRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLElement>(null);
  const connectRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useAtelierReveal(builderRef);
  useAtelierReveal(systemsRef);
  useAtelierReveal(processRef);
  useAtelierReveal(connectRef);

  return (
    <>
      <section id="builder" className="at-section" ref={builderRef}>
        <ChapterHeader index="02" label="THE BUILDER" meta="PRACTICE" />

        <div className="at-stack-lg">
          <h2 className="at-builder-quote" data-reveal="">
            Software should begin with the <em>person</em> using the system and the constraint they need solved.
          </h2>

          <AtelierSurface variant="elevated" corners className="at-stack" >
            <p className="atelier-prose" data-reveal="">
              My work brings full-stack engineering and product thinking together. Whether balancing multi-payer debts, normalizing pricing sheets, or matching student team skills, every interface sits atop an explicit structural model.
            </p>

            <div className="at-discipline-list" data-reveal="">
              <div className="at-discipline-cell">
                <strong>Full-Stack</strong>
                <span>TypeScript · Next.js · NestJS</span>
              </div>
              <div className="at-discipline-cell">
                <strong>Data Models</strong>
                <span>PostgreSQL · MySQL · Prisma</span>
              </div>
              <div className="at-discipline-cell">
                <strong>Algorithms</strong>
                <span>Graphs · Tokenizers · Matching</span>
              </div>
              <div className="at-discipline-cell">
                <strong>Next Horizon</strong>
                <span>AI Engineering</span>
              </div>
            </div>
          </AtelierSurface>
        </div>
      </section>

      <section id="problem-system" className="at-section" ref={systemsRef}>
        <ChapterHeader index="03" label="SYSTEMS" meta="CONSTRAINTS → CODE" />

        <div className="at-stack-lg">
          <h2 data-reveal="">From constraints to code.</h2>

          <p className="atelier-prose" data-reveal="">
            An expense ledger, a pricing grid, and a sensor stream each require a distinct data model. I map invariants and edge cases first so the interface reflects the true shape of the system.
          </p>

          <AtelierSurface variant="grid" corners>
            <svg
              viewBox="0 0 340 168"
              className="at-systems-svg"
              role="img"
              aria-label="Four-stage systems engineering flow: Constraint to Data Model to Invariants to Interface"
            >
              <defs>
                <marker id="at-sys-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--at-accent)" />
                </marker>
              </defs>

              <line x1="86" y1="42" x2="178" y2="42" stroke="var(--at-accent)" strokeWidth="1.4" markerEnd="url(#at-sys-arrow)" />
              <line x1="258" y1="68" x2="258" y2="96" stroke="var(--at-accent)" strokeWidth="1.4" markerEnd="url(#at-sys-arrow)" />
              <line x1="178" y1="124" x2="90" y2="124" stroke="var(--at-accent)" strokeWidth="1.4" markerEnd="url(#at-sys-arrow)" />

              <g transform="translate(10, 14)">
                <rect width="150" height="54" rx="2" fill="var(--at-surface)" stroke="var(--at-border-strong)" />
                <text x="10" y="20" fill="var(--at-accent)" fontSize="9" fontFamily="var(--at-font-mono)">01 // CONSTRAINT</text>
                <text x="10" y="38" fill="var(--at-ink-1)" fontSize="11" fontFamily="var(--at-font-sans)" fontWeight="600">Real-World Friction</text>
              </g>

              <g transform="translate(180, 14)">
                <rect width="150" height="54" rx="2" fill="var(--at-surface)" stroke="var(--at-border-strong)" />
                <text x="10" y="20" fill="var(--at-accent)" fontSize="9" fontFamily="var(--at-font-mono)">02 // MODEL</text>
                <text x="10" y="38" fill="var(--at-ink-1)" fontSize="11" fontFamily="var(--at-font-sans)" fontWeight="600">Schemas &amp; Contracts</text>
              </g>

              <g transform="translate(180, 98)">
                <rect width="150" height="54" rx="2" fill="var(--at-surface)" stroke="var(--at-border-strong)" />
                <text x="10" y="20" fill="var(--at-accent)" fontSize="9" fontFamily="var(--at-font-mono)">03 // ENGINE</text>
                <text x="10" y="38" fill="var(--at-ink-1)" fontSize="11" fontFamily="var(--at-font-sans)" fontWeight="600">Deterministic Logic</text>
              </g>

              <g transform="translate(10, 98)">
                <rect width="150" height="54" rx="2" fill="var(--at-surface-elevated)" stroke="var(--at-accent)" strokeWidth="1.4" />
                <text x="10" y="20" fill="var(--at-accent)" fontSize="9" fontFamily="var(--at-font-mono)">04 // SYSTEM</text>
                <text x="10" y="38" fill="var(--at-ink-1)" fontSize="11" fontFamily="var(--at-font-sans)" fontWeight="600">Usable Interface</text>
              </g>
            </svg>
          </AtelierSurface>
        </div>
      </section>

      <section id="thinking" className="at-section" ref={processRef}>
        <ChapterHeader index="04" label="METHODOLOGY" meta="06 STAGES" />

        <div className="at-stack-lg">
          <h2 data-reveal="">How I work.</h2>

          <div className="at-process-rail" data-reveal="">
            {PROCESS_STEPS.map((step, index) => {
              const expanded = activeStep === index;
              return (
                <button
                  key={step.num}
                  type="button"
                  className="at-process-row"
                  aria-expanded={expanded}
                  onClick={() => setActiveStep(index)}
                >
                  <span className="at-process-num">{step.num}</span>
                  <div>
                    <div className="at-process-title">{step.title}</div>
                    {expanded && <p className="at-process-detail">{step.detail}</p>}
                  </div>
                  <span className="at-process-state" aria-hidden="true">
                    {expanded ? '−' : '+'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section id="connect" className="at-section" ref={connectRef}>
        <ChapterHeader index="05" label="CONNECT" meta="COLLABORATE" />

        <div className="at-stack-lg">
          <h2 className="at-connect-display" data-reveal="">
            Have a problem worth <em>engineering?</em>
          </h2>

          <p className="atelier-lead" data-reveal="">
            Open to full-stack engineering roles, technical product collaboration, and applied AI systems work.
          </p>

          <div className="at-stack" data-reveal="">
            <EditorialAction
              href="mailto:aryanb4256@gmail.com"
              variant="primary"
              arrow="↗"
              ariaLabel="Email Aryan Amdavadi"
            >
              Email · aryanb4256@gmail.com
            </EditorialAction>

            <div className="at-connect-channels">
              <EditorialAction
                href="https://github.com/aryan-amdavadi"
                variant="ghost"
                arrow="↗"
                external
                ariaLabel="Aryan Amdavadi on GitHub"
              >
                GitHub
              </EditorialAction>
              <EditorialAction
                href="https://www.linkedin.com/in/amdavadi-aryan-6875b2380/"
                variant="ghost"
                arrow="↗"
                external
                ariaLabel="Aryan Amdavadi on LinkedIn"
              >
                LinkedIn
              </EditorialAction>
            </div>
          </div>

          <footer className="at-colophon">
            <span className="atelier-micro">ARYAN AMDAVADI // ENGINEERING ATELIER</span>
            <a href="#top" className="at-link-inline">
              Back to top ↑
            </a>
          </footer>
        </div>
      </section>
    </>
  );
}
