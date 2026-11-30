'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useExperienceState, experienceStore } from '@/store/ExperienceStore';
import './ExperienceBootstrap.css';

export const ExperienceBootstrap = () => {
  const { phase, hasInitialized } = useExperienceState();
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [showIntro, setShowIntro] = useState(() => !experienceStore.getState().hasInitialized);

  useEffect(() => {
    if (!showIntro) return;
    experienceStore.startMaxTimeout(4000);
    document.fonts.ready.then(() => experienceStore.setFontsReady());
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [showIntro]);

  useEffect(() => {
    if (!hasInitialized || !showIntro) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      gsap.timeline({ onComplete: () => setShowIntro(false) })
        .to(contentRef.current, { opacity: 0, y: reduce ? 0 : -20, duration: reduce ? 0 : 0.4 })
        .to(containerRef.current, { opacity: 0, duration: reduce ? 0 : 0.4 });
    }, containerRef);
    return () => ctx.revert();
  }, [hasInitialized, showIntro]);

  if (!showIntro) return null;

  const getStepClass = (stepPhase: string) => {
    const phases = ['BOOT', 'ENVIRONMENT', 'INTERACTION', 'IDENTITY', 'READY'];
    const currentIndex = phases.indexOf(phase);
    const stepIndex = phases.indexOf(stepPhase);
    
    if (currentIndex === stepIndex) return 'experience-step is-active';
    if (currentIndex > stepIndex) return 'experience-step is-complete';
    return 'experience-step';
  };

  return (
    <div 
      ref={containerRef} 
      className="experience-bootstrap"
      data-phase={phase}
      aria-live="polite"
      aria-atomic="true"
    >
      <div ref={contentRef} className="experience-bootstrap-content">
        <div className="experience-bootstrap__header">
          <span>ARYAN AMDAVADI</span>
          <span>SYSTEM INITIALIZATION</span>
          <div className="experience-bootstrap__divider" />
        </div>
        
        <div className="experience-bootstrap__indicator" aria-hidden="true" />
        
        <div className="experience-bootstrap__steps">
          <div className={getStepClass('ENVIRONMENT')}>ENVIRONMENT</div>
          <div className={getStepClass('INTERACTION')}>INTERACTION</div>
          <div className={getStepClass('IDENTITY')}>IDENTITY</div>
          
          <div className={`${getStepClass('READY')} experience-step--ready`}>
            {phase === 'READY' ? 'READY' : ''}
          </div>
        </div>
      </div>
    </div>
  );
};
