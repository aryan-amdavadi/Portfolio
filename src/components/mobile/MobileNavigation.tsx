'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ThemeToggle } from '../layout/ThemeToggle';
import { projects } from '@/data/projects';

const CHAPTER_LINKS = [
  { href: '/', num: '01', label: 'Studio Home', desc: 'Opening & overview' },
  { href: '/#work', num: '02', label: 'Selected Work', desc: 'Six engineered systems' },
  { href: '/projects', num: '03', label: 'Project Archive', desc: 'Complete technical catalog' },
  { href: '/#builder', num: '04', label: 'The Builder', desc: 'Engineering focus' },
  { href: '/#problem-system', num: '05', label: 'Systems', desc: 'Constraints to code' },
  { href: '/#thinking', num: '06', label: 'Process', desc: 'Six-stage method' },
  { href: '/#connect', num: '07', label: 'Connect', desc: 'Direct contact & links' },
] as const;

export function MobileNavigation() {
  const route = usePathname();
  return <NavigationBar key={route} path={route} />;
}

function NavigationBar({ path }: { path: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [activeHref, setActiveHref] = useState(path);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const routeBadge = path === '/'
    ? 'PORTFOLIO // INDEX'
    : path === '/projects'
      ? 'ARCHIVE // 06'
      : 'CASE STUDY';

  function openMenu() {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const active = sections
      .filter((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.45)
      .at(-1);

    if (path === '/' && active) {
      setActiveHref('/#' + active.id);
    } else if (path.startsWith('/projects/')) {
      setActiveHref(path);
    } else {
      setActiveHref(path);
    }

    setIsClosing(false);
    setIsOpen(true);
    dialogRef.current?.showModal();

    if (
      bodyRef.current &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      import('gsap').then(({ default: gsap }) => {
        if (!bodyRef.current || !dialogRef.current?.open) return;
        const items = bodyRef.current.querySelectorAll(
          '.atelier-menu-link, .atelier-menu-study-link, .atelier-menu-footer'
        );
        gsap.fromTo(
          items,
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.34,
            stagger: 0.025,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      });
    }
  }

  function finishClose(restoreFocus = true) {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsClosing(false);
    setIsOpen(false);
    dialogRef.current?.close();
    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  }

  function closeMenu() {
    const dialog = dialogRef.current;
    if (!dialog?.open) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      finishClose(true);
      return;
    }

    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => finishClose(true), 185);
  }

  function handleNavigate() {
    finishClose(false);
  }

  function handleDialogCancel(e: React.SyntheticEvent<HTMLDialogElement>) {
    e.preventDefault();
    closeMenu();
  }

  return (
    <>
      <header className="atelier-header">
        <Link href="/" className="atelier-header-brand" aria-label="Aryan Amdavadi home">
          <span className="atelier-brand-mark" aria-hidden="true">AA</span>
          <span className="atelier-brand-stack">
            <span className="atelier-brand-name">Aryan Amdavadi</span>
            <span className="atelier-brand-sub">{routeBadge}</span>
          </span>
        </Link>

        <div className="atelier-header-actions">
          <ThemeToggle />
          <button
            ref={triggerRef}
            type="button"
            className="atelier-nav-trigger"
            onClick={openMenu}
            aria-haspopup="dialog"
            aria-expanded={isOpen}
            aria-controls="atelier-mobile-menu"
            aria-label="Open portfolio navigation menu"
          >
            <span>Index</span>
            <span className="atelier-trigger-bars" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>

        <div className="atelier-scroll-track" aria-hidden="true">
          <div className="atelier-scroll-fill" />
        </div>
      </header>

      <dialog
        id="atelier-mobile-menu"
        ref={dialogRef}
        aria-label="Portfolio navigation"
        className="atelier-menu"
        data-closing={isClosing ? 'true' : undefined}
        onCancel={handleDialogCancel}
      >
        <div className="atelier-menu-shell">
          <div className="atelier-menu-top">
            <span className="atelier-micro">
              ATELIER DIRECTORY {'//'} 0{CHAPTER_LINKS.length} CHAPTERS
            </span>
            <button
              type="button"
              className="atelier-menu-close"
              onClick={closeMenu}
              aria-label="Close navigation menu"
            >
              <span>Close</span>
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <div className="atelier-menu-body" ref={bodyRef}>
            <nav aria-label="Primary chapters" className="atelier-menu-nav">
              {CHAPTER_LINKS.map((item) => {
                const isCurrent =
                  item.href === activeHref ||
                  (item.href === '/projects' && path === '/projects');
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="atelier-menu-link"
                    aria-current={isCurrent ? 'location' : undefined}
                    onClick={handleNavigate}
                  >
                    <span className="atelier-menu-num">{item.num}</span>
                    <span className="atelier-menu-title-group">
                      <span className="atelier-menu-label">{item.label}</span>
                      <span className="atelier-menu-desc">{item.desc}</span>
                    </span>
                    <span className="atelier-menu-arrow" aria-hidden="true">↗</span>
                  </Link>
                );
              })}
            </nav>

            <div className="atelier-menu-studies">
              <span className="atelier-micro">DIRECT CASE STUDIES {'//'} 06 SYSTEMS</span>
              <div className="atelier-menu-study-grid">
                {projects.map((project, idx) => {
                  const studyHref = `/projects/${project.id}`;
                  return (
                    <Link
                      key={project.id}
                      href={studyHref}
                      className="atelier-menu-study-link"
                      aria-current={path === studyHref ? 'page' : undefined}
                      onClick={handleNavigate}
                    >
                      <span className="atelier-menu-study-id">
                        0{idx + 1} {'//'} {project.category.split(' ')[0]}
                      </span>
                      <span className="atelier-menu-study-name">{project.title}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="atelier-menu-footer">
              <div className="atelier-menu-theme-row">
                <ThemeToggle />
                <span className="atelier-micro">THEME MODE</span>
              </div>

              <div className="atelier-menu-links">
                <a href="mailto:aryanb4256@gmail.com" className="at-link-inline">
                  Email ↗
                </a>
                <a
                  href="https://github.com/aryan-amdavadi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="at-link-inline"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/amdavadi-aryan-6875b2380/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="at-link-inline"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
