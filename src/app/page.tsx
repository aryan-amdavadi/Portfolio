'use client';

import dynamic from 'next/dynamic';
import { Presentation } from '@/components/mobile/Presentation';
import { MobileHome } from '@/components/mobile/MobileHome';

const DesktopHome = dynamic(() => import('@/components/desktop/DesktopHome'));
export default function Home() {
  return <Presentation mobile={<MobileHome />} desktop={<DesktopHome />} />;
}
