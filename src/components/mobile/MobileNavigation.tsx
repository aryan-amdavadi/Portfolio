'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { ThemeToggle } from '../layout/ThemeToggle';

const links = [
  ['/', 'Home'], ['/#work', 'Selected work'], ['/projects', 'Project archive'],
  ['/#builder', 'About Aryan'], ['/#problem-system', 'Systems'], ['/#thinking', 'Process'], ['/#connect', 'Contact']
];

export function MobileNavigation() {
  const route = usePathname();
  return <NavigationBar key={route} path={route} />;
}

function NavigationBar({ path }: { path: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(path);
  function open() {
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const active = sections.filter(section => section.getBoundingClientRect().top <= innerHeight / 2).at(-1);
    setCurrent(path === '/' && active ? '/#' + active.id : path.startsWith('/projects') ? '/projects' : path);
    dialog.current?.showModal();
  }
  return <header className="folio-header">
    <Link href="/" className="folio-brand">Aryan Amdavadi<span aria-hidden="true">.</span></Link>
    <ThemeToggle /><button onClick={open} aria-haspopup="dialog">Menu <span aria-hidden="true">≡</span></button>
    <dialog ref={dialog} aria-label="Portfolio navigation" className="folio-menu">
      <button onClick={() => dialog.current?.close()}>Close ×</button>
      <nav>{links.map(([href, label]) => <Link key={href} href={href} aria-current={href === current ? 'location' : undefined} onClick={() => dialog.current?.close()}>{label}</Link>)}</nav>
    </dialog>
  </header>;
}
