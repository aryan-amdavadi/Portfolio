'use client';

import { useRef } from 'react';
import { EditorialAction } from './AtelierPrimitives';
import { useAtelierReveal } from './motion';

export function MobileHero() {
  const heroRef = useRef<HTMLElement>(null);
  useAtelierReveal(heroRef, { selector: '[data-hero-reveal]', y: 10, stagger: 0.05 });

  return (
    <header className="at-hero" ref={heroRef}>
      <div className="at-hero-ledger" data-hero-reveal="">
        <div className="at-hero-status">
          <span className="at-status-pip" aria-hidden="true" />
          <span className="atelier-micro">FULL-STACK &amp; SYSTEMS ENGINEER</span>
        </div>
        <span className="atelier-micro">AI NEXT</span>
      </div>

      <div className="at-hero-headline-wrap">
        <div className="at-hero-kicker" data-hero-reveal="">
          <span className="at-rule-accent" aria-hidden="true" />
          <span className="atelier-mono">ARYAN AMDAVADI</span>
        </div>

        <h1 className="at-hero-title" data-hero-reveal="">
          <span className="at-hero-line">Software</span>
          <span className="at-hero-line at-hero-line--indent">built around</span>
          <span className="at-hero-line">real-world</span>
          <span className="at-hero-line">
            problems<span className="at-hero-dot">.</span>
          </span>
        </h1>

        <div className="at-hero-statement-box" data-hero-reveal="">
          <div className="at-hero-rail" aria-hidden="true">
            <span className="at-hero-rail-cap" />
            <span className="at-hero-rail-line" />
          </div>
          <p className="atelier-lead">
            From shared expense settlement graphs and diamond pricing engines to procedural languages and embedded telemetry — exploring AI engineering next.
          </p>
        </div>

        <div className="at-hero-actions" data-hero-reveal="">
          <EditorialAction href="#work" variant="primary" arrow="↓">
            Explore Work
          </EditorialAction>
          <EditorialAction href="/projects" variant="ghost" arrow="→">
            Archive · 06
          </EditorialAction>
        </div>
      </div>

      <div className="at-hero-footer" data-hero-reveal="">
        <div className="at-hero-coords">
          <span className="atelier-micro">EDITION // ENGINEERING ATELIER</span>
          <span className="atelier-micro">06 CASE STUDIES · INTERACTIVE WORKBENCH</span>
        </div>

        <a href="#work" className="at-scroll-cue" aria-label="Scroll to selected work">
          <span className="atelier-micro">SCROLL</span>
          <span className="at-scroll-stem" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
