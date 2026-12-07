'use client';

import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const ATELIER_MOTION = {
  ease: 'power3.out',
  easeSnap: 'expo.out',
  revealDuration: 0.5,
  staggerStep: 0.05,
  distanceY: 12,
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
  perElement?: boolean;
}

/**
 * Purposeful GSAP entrance hook for mobile editorial chapters.
 * Content remains visible when reduced motion is enabled.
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
    start = 'top 92%',
    perElement = false,
  } = options;

  useEffect(() => {
    const root = containerRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const targets = gsap.utils.toArray<HTMLElement>(selector, root);
      if (targets.length === 0) return;

      if (perElement) {
        targets.forEach((target) => {
          gsap.fromTo(
            target,
            { y, opacity: 0.18 },
            {
              y: 0,
              opacity: 1,
              duration,
              ease: ATELIER_MOTION.ease,
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: target,
                start,
                once: true,
              },
            }
          );
        });
        return;
      }

      gsap.fromTo(
        targets,
        { y, opacity: 0.18 },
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
  }, [containerRef, selector, y, duration, stagger, start, perElement]);
}
