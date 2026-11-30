'use client';

import { usePathname } from 'next/navigation';
import { GhostFibersBackground } from '../backgrounds/GhostFibersBackground';
import { CustomCursor } from '../cursor/CustomCursor';
import { ExperienceBootstrap } from '../layout/ExperienceBootstrap';
import { Navigation } from '../layout/Navigation';
import { ScrollOrchestrator } from '../layout/ScrollOrchestrator';

export default function DesktopShell() {
  const home = usePathname() === '/';
  return <>
    <GhostFibersBackground /><CustomCursor /><Navigation />
    {home && <><ExperienceBootstrap /><ScrollOrchestrator /></>}
  </>;
}
