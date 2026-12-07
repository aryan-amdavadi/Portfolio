import React from 'react';
import Link from 'next/link';

interface ChapterHeaderProps {
  index: string;
  label: string;
  meta?: string;
}

export function ChapterHeader({ index, label, meta }: ChapterHeaderProps) {
  return (
    <div className="at-chapter-bar">
      <div className="at-chapter-left">
        <span className="at-chapter-num">{index}</span>
        <span className="at-chapter-tick" aria-hidden="true" />
        <span className="at-chapter-label">{label}</span>
      </div>
      {meta && <span className="at-chapter-meta">{meta}</span>}
    </div>
  );
}

interface AtelierSurfaceProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'recessed' | 'grid';
  corners?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function AtelierSurface({
  children,
  variant = 'default',
  corners = false,
  className = '',
  style,
}: AtelierSurfaceProps) {
  const variantClass =
    variant === 'elevated'
      ? 'at-plate-elevated'
      : variant === 'recessed'
        ? 'at-plate-recessed'
        : variant === 'grid'
          ? 'at-plate-recessed at-grid-field'
          : 'at-plate';

  return (
    <div
      className={`${variantClass} ${corners ? 'at-corners' : ''} ${className}`.trim()}
      style={style}
    >
      {children}
    </div>
  );
}

interface SpecItem {
  term: string;
  value: React.ReactNode;
}

export function SpecPairGrid({ items }: { items: SpecItem[] }) {
  return (
    <dl className="at-spec-grid">
      {items.map((item) => (
        <div key={item.term} className="at-spec-item">
          <dt className="at-spec-term">{item.term}</dt>
          <dd className="at-spec-val">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

interface ActionProps {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'ghost' | 'accent';
  arrow?: string;
  external?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function EditorialAction({
  href,
  children,
  variant = 'primary',
  arrow = '→',
  external = false,
  ariaLabel,
  className = '',
}: ActionProps) {
  const classes = `at-btn at-btn-${variant} ${className}`.trim();

  if (external || href.startsWith('mailto:')) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
        aria-label={ariaLabel}
      >
        <span>{children}</span>
        <span aria-hidden="true">{arrow}</span>
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      <span>{children}</span>
      <span aria-hidden="true">{arrow}</span>
    </Link>
  );
}
