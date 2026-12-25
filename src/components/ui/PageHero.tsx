import type { ReactNode } from 'react';
import { Breadcrumbs, type Crumb } from './Breadcrumbs';

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  crumbs: Crumb[];
  actions?: ReactNode;
  tags?: string[];
  meta?: { label: string; value: string }[];
  children?: ReactNode;
  variant?: 'default' | 'compact' | 'tall';
  /** Optional extra content rendered in the bottom-left (author row, etc.) */
  footer?: ReactNode;
  titleId?: string;
  /** Set false for pages that include their own top spacing (e.g. case studies). */
  className?: string;
};

/**
 * Cinematic dark header used on every inner page. The fixed WebGL scene floats
 * in the empty space on the right, so copy is constrained to the left column.
 */
export function PageHero({
  eyebrow,
  title,
  lede,
  crumbs,
  actions,
  tags,
  meta,
  children,
  variant = 'default',
  footer,
  titleId = 'page-title',
  className = '',
}: PageHeroProps) {
  return (
    <section className={`page-hero page-hero--${variant} ${className}`.trim()} data-scene aria-labelledby={titleId}>
      <div className="page-hero-mesh" aria-hidden="true" />

      <div className="container page-hero-inner">
        <Breadcrumbs items={crumbs} />

        <span className="eyebrow light page-hero-eyebrow">
          <span className="eyebrow-line" />
          {eyebrow}
        </span>

        <h1 id={titleId} className="page-title">
          {title}
        </h1>

        {lede && <p className="page-lede">{lede}</p>}

        {tags && tags.length > 0 && (
          <ul className="page-tags" aria-label="Tags">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}

        {actions && <div className="page-hero-actions">{actions}</div>}

        {meta && meta.length > 0 && (
          <dl className="page-hero-meta">
            {meta.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {children}
        {footer}
      </div>

      <div className="page-hero-fade" aria-hidden="true" />
    </section>
  );
}
