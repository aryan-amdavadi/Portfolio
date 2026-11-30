'use client';

import { useEffect, useRef } from 'react';

// Latitude rings and meridians share one orthographic projection.
const strands = [
  ...Array.from({ length: 9 }, (_, i) => ({ latitude: (i + 1) * Math.PI / 10 })),
  ...Array.from({ length: 12 }, (_, i) => ({ longitude: i * Math.PI / 6 }))
].map(ring => Array.from({ length: 49 }, (_, i) => {
  const latitude = 'latitude' in ring ? ring.latitude : Math.PI * i / 48;
  const longitude = 'longitude' in ring ? ring.longitude : 2 * Math.PI * i / 48;
  return [Math.sin(latitude) * Math.cos(longitude), Math.cos(latitude), Math.sin(latitude) * Math.sin(longitude)];
}));

function project(angle: number) {
  const sin = Math.sin(angle), cos = Math.cos(angle);
  return strands.map(points => points.map(([x, y, z], i) => {
    const depth = x * sin + z * cos;
    const px = 100 + 88 * (x * cos - z * sin);
    const py = 100 + 88 * (y * .89 - depth * .456);
    return (i ? 'L' : 'M') + px.toFixed(1) + ' ' + py.toFixed(1);
  }).join('')).join('');
}
const restingPose = project(.3);

export function MobileSculpture() {
  const sphere = useRef<SVGSVGElement>(null);
  const wire = useRef<SVGPathElement>(null);
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let range = 1;
    let lastProgress = -1;
    function draw() {
      frame = 0;
      const p = motion.matches ? 0 : Math.max(0, Math.min(1, window.scrollY / range));
      if (lastProgress === p) return;
      lastProgress = p;
      const x = 50 + 24 * Math.cos(p * 2 * Math.PI);
      const y = 37 + 22 * Math.sin(p * Math.PI);
      sphere.current?.style.setProperty('left', x + '%');
      sphere.current?.style.setProperty('top', y + '%');
      wire.current?.setAttribute('d', project(.3 + p * Math.PI * 1.7));
    }
    function schedule() {
      if (!frame && !document.hidden) frame = requestAnimationFrame(draw);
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
  return <div className="folio-scene" aria-hidden="true"><svg ref={sphere} viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth=".65">
    <path ref={wire} d={restingPose} />
  </svg></div>;
}
