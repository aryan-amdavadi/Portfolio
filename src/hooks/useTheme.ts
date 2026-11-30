import { useSyncExternalStore } from 'react';

function subscribe(listener: () => void) {
  window.addEventListener('themechange', listener);
  return () => window.removeEventListener('themechange', listener);
}

export function useTheme() {
  return useSyncExternalStore<'light' | 'dark'>(subscribe, () => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark', () => 'dark');
}
