'use client';

import { MobileHero } from './MobileHero';
import { MobileShowcase } from './MobileShowcase';
import { MobilePractice } from './MobilePractice';

export { MobileArchive } from './MobileArchive';

export function MobileHome() {
  return (
    <main id="top" className="atelier-main">
      <MobileHero />
      <MobileShowcase />
      <MobilePractice />
    </main>
  );
}
