'use client';

import { useSyncExternalStore, type ReactNode } from 'react';

const query = '(max-width: 768px)';
function subscribe(fn: () => void) {
  const media = matchMedia(query);
  media.addEventListener('change', fn);
  return () => media.removeEventListener('change', fn);
}

export function Presentation({ mobile, desktop }: { mobile: ReactNode; desktop: ReactNode }) {
  const compact = useSyncExternalStore(subscribe, () => matchMedia(query).matches, () => true);
  return compact ? mobile : desktop;
}
