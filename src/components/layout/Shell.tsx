'use client';

import dynamic from 'next/dynamic';
import { Presentation } from '../mobile/Presentation';
import { MobileSculpture } from '../mobile/MobileSculpture';
import { MobileNavigation } from '../mobile/MobileNavigation';
import React from 'react';

const DesktopShell = dynamic(() => import('../desktop/DesktopShell'));

interface ShellProps {
  children: React.ReactNode;
}

export const Shell: React.FC<ShellProps> = ({ children }) => {
  return (
    <>
      <a href="#main-content" className="sr-only skip-link">
        Skip to content
      </a>
      <Presentation mobile={<><MobileSculpture /><MobileNavigation /></>} desktop={<DesktopShell />} />

      <div id="main-content" tabIndex={-1}>
        {children}
      </div>
    </>
  );
};
