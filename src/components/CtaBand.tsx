import type { ReactNode } from 'react';
import { site } from '../config';
import { useLead } from '../lead/LeadProvider';
import { ArrowUpRight, MailIcon, Sparkle, StarMark } from './ui/Icons';

type CtaBandProps = {
  eyebrow?: string;
  title?: ReactNode;
  body?: string;
  primaryLabel?: string;
  source: string;
  titleId?: string;
};

const defaultTitle = (
  <>
    GOT A GOAL? <em>Let’s make it happen.</em>
  </>
);

/** Closing conversion band used at the bottom of inner pages. */
export function CtaBand({
  eyebrow = 'YOUR NEXT MOVE',
  title = defaultTitle,
  body = 'Tell us where you want to go. We’ll show you exactly how to get there — and bring a plan you can keep, even if we never work together.',
  primaryLabel = 'Book your growth call',
  source,
  titleId = 'cta-band-title',
}: CtaBandProps) {
  const { openLead } = useLead();

  return (
    <section className="cta-band" aria-labelledby={titleId}>
      <div className="container">
        <div className="cta-band-card">
          <div className="cta-band-grid" aria-hidden="true" />
          <div className="cta-band-glow" aria-hidden="true" />
          <StarMark className="cta-band-star cta-band-star--a" aria-hidden="true" />
          <StarMark className="cta-band-star cta-band-star--b" aria-hidden="true" />

          <div className="cta-band-content">
            <span className="eyebrow light">
              <span className="eyebrow-line" />
              {eyebrow}
            </span>

            <h2 id={titleId} className="cta-band-title">
              {title}
            </h2>

            <p className="cta-band-sub">{body}</p>

            <div className="cta-band-actions">
              <button
                type="button"
                className="btn btn-primary btn-xl"
                onClick={() => openLead({ source })}
              >
                {primaryLabel}
                <ArrowUpRight />
              </button>

              {site.bookingUrl ? (
                <a
                  className="btn btn-ghost btn-xl"
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Pick a time instead
                  <ArrowUpRight />
                </a>
              ) : (
                <a className="btn btn-ghost btn-xl" href={`mailto:${site.email}`}>
                  Or email us
                  <MailIcon />
                </a>
              )}
            </div>

            <p className="cta-fine">
              <span>
                <Sparkle /> 30 minutes
              </span>
              <span>Free funnel teardown</span>
              <span>No pitch theatre</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
