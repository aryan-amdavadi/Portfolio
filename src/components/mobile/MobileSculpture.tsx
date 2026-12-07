'use client';

import { useEffect, useRef } from 'react';

// Latitude rings and meridians share one orthographic projection.
const strands = [
  ...Array.from({ length: 9 }, (_, i) => ({ latitude: (i + 1) * Math.PI / 10 })),
  ...Array.from({ length: 12 }, (_, i) => ({ longitude: i * Math.PI / 6 })),
].map((ring) =>
  Array.from({ length: 49 }, (_, i) => {
    const latitude = 'latitude' in ring ? ring.latitude : (Math.PI * i) / 48;
    const longitude = 'longitude' in ring ? ring.longitude : (2 * Math.PI * i) / 48;
    return [
      Math.sin(latitude) * Math.cos(longitude),
      Math.cos(latitude),
      Math.sin(latitude) * Math.sin(longitude),
    ];
  })
);

function project(angle: number) {
  const sin = Math.sin(angle);
  const cos = Math.cos(angle);
  return strands
    .map((points) =>
      points
        .map(([x, y, z], i) => {
          const depth = x * sin + z * cos;
          const px = 110 + 82 * (x * cos - z * sin);
          const py = 110 + 82 * (y * 0.89 - depth * 0.456);
          return (i ? 'L' : 'M') + px.toFixed(1) + ' ' + py.toFixed(1);
        })
        .join('')
    )
    .join('');
}

const restingPose = project(0.35);

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function getPoseForProgress(p: number) {
  if (p < 0.25) {
    const t = p / 0.25;
    return {
      x: lerp(76, 84, t),
      y: lerp(29, 21, t),
      scale: lerp(1.06, 0.84, t),
      opacity: lerp(0.36, 0.16, t),
    };
  }
  if (p < 0.62) {
    const t = (p - 0.25) / 0.37;
    return {
      x: lerp(84, 22, t),
      y: lerp(21, 52, t),
      scale: lerp(0.84, 0.94, t),
      opacity: lerp(0.16, 0.25, t),
    };
  }
  if (p < 0.88) {
    const t = (p - 0.62) / 0.26;
    return {
      x: lerp(22, 74, t),
      y: lerp(52, 42, t),
      scale: lerp(0.94, 0.98, t),
      opacity: lerp(0.25, 0.28, t),
    };
  }
  const t = (p - 0.88) / 0.12;
  return {
    x: lerp(74, 50, t),
    y: lerp(42, 34, t),
    scale: lerp(0.98, 1.12, t),
    opacity: lerp(0.28, 0.34, t),
  };
}

export function MobileSculpture() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const sphereRef = useRef<SVGSVGElement>(null);
  const wireRef = useRef<SVGPathElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let range = 1;
    let lastProgress = -1;

    function draw() {
      frame = 0;
      const p = motion.matches ? 0 : Math.max(0, Math.min(1, window.scrollY / range));
      if (lastProgress === p) return;
      lastProgress = p;

      const pose = getPoseForProgress(p);
      sceneRef.current?.style.setProperty('--at-orb-x', `${pose.x.toFixed(1)}%`);
      sceneRef.current?.style.setProperty('--at-orb-y', `${pose.y.toFixed(1)}%`);
      document.documentElement.style.setProperty('--at-scroll-progress', p.toFixed(4));

      if (sphereRef.current) {
        sphereRef.current.style.left = `${pose.x.toFixed(1)}%`;
        sphereRef.current.style.top = `${pose.y.toFixed(1)}%`;
        sphereRef.current.style.opacity = pose.opacity.toFixed(2);
        sphereRef.current.style.transform = `translate(-50%, -50%) scale(${pose.scale.toFixed(3)})`;
      }

      wireRef.current?.setAttribute('d', project(0.35 + p * Math.PI * 1.85));
      ringRef.current?.setAttribute('transform', `rotate(${(p * 140).toFixed(1)} 110 110)`);
    }

    function schedule() {
      if (!frame && !document.hidden) {
        frame = requestAnimationFrame(draw);
      }
    }

    function measure() {
      range = Math.max(1, document.documentElement.scrollHeight - document.documentElement.clientHeight);
      schedule();
    }

    function visibility() {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!document.hidden) measure();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', schedule, { passive: true });
    document.addEventListener('visibilitychange', visibility);
    motion.addEventListener('change', schedule);
    measure();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', schedule);
      document.removeEventListener('visibilitychange', visibility);
      motion.removeEventListener('change', schedule);
    };
  }, []);

  return (
    <div ref={sceneRef} className="atelier-scene" aria-hidden="true">
      <div className="atelier-scene-glow" />
      <svg ref={sphereRef} viewBox="0 0 220 220" fill="none" stroke="currentColor">
        <circle
          ref={ringRef}
          cx="110"
          cy="110"
          r="98"
          strokeWidth="0.6"
          strokeDasharray="3 6"
          opacity="0.45"
        />
        <line x1="110" y1="4" x2="110" y2="14" strokeWidth="0.7" opacity="0.55" />
        <line x1="110" y1="206" x2="110" y2="216" strokeWidth="0.7" opacity="0.55" />
        <line x1="4" y1="110" x2="14" y2="110" strokeWidth="0.7" opacity="0.55" />
        <line x1="206" y1="110" x2="216" y2="110" strokeWidth="0.7" opacity="0.55" />
        <path ref={wireRef} d={restingPose} strokeWidth="0.7" />
      </svg>
    </div>
  );
}
