'use client';

import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const ATELIER_MOTION = {
  ease: 'power3.out',
  easeSnap: 'expo.out',
  revealDuration: 0.55,
  staggerStep: 0.06,
  distanceY: 14,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

interface RevealOptions {
  selector?: string;
  y?: number;
  duration?: number;
  stagger?: number;
  start?: string;
}

/**
 * Purposeful GSAP entrance hook for mobile editorial chapters.
 * Content starts readable if reduced motion is enabled or when jumping anchors.
 */
export function useAtelierReveal(
  containerRef: RefObject<HTMLElement | null>,
  options: RevealOptions = {}
) {
  const {
    selector = '[data-reveal]',
    y = ATELIER_MOTION.distanceY,
    duration = ATELIER_MOTION.revealDuration,
    stagger = ATELIER_MOTION.staggerStep,
    start = 'top 90%',
  } = options;

  useEffect(() => {
    const root = containerRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const targets = gsap.utils.toArray<HTMLElement>(selector, root);
      if (targets.length === 0) return;

      gsap.fromTo(
        targets,
        { y, opacity: 0.12 },
        {
          y: 0,
          opacity: 1,
          duration,
          stagger,
          ease: ATELIER_MOTION.ease,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: root,
            start,
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, [containerRef, selector, y, duration, stagger, start]);
}
