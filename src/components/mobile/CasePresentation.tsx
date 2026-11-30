'use client';

import dynamic from 'next/dynamic';
import { projects } from '@/data/projects';
import { Presentation } from './Presentation';
import { MobileCaseStudy } from './MobileCaseStudy';

const DesktopCaseStudy = dynamic(() => import('../desktop/DesktopCaseStudy'));

export function CasePresentation({ projectIndex }: { projectIndex: number }) {
  return <Presentation mobile={<MobileCaseStudy project={projects[projectIndex]} />} desktop={<DesktopCaseStudy projectIndex={projectIndex} />} />;
}
