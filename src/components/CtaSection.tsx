import { site } from '../config';
import { ArrowUpRight, MailIcon } from './ui/Icons';

type CtaSectionProps = {
  onBook: () => void;
};

export function CtaSection({ onBook }: CtaSectionProps) {
  return (
    <section id="contact" className="cta" aria-labelledby="cta-title">
      <div className="cta-shade" aria-hidden="true" />

      <div className="container cta-inner">
        <span className="eyebrow light center">
          <span className="eyebrow-line" />
          YOUR NEXT MOVE
          <span className="eyebrow-line" />
        </span>

        <h2 id="cta-title" className="cta-title">
          <span>READY TO BE</span>
          <em>impossible</em>
          <span>TO IGNORE?</span>
        </h2>

        <p className="cta-sub">
          Tell us where you want to go. We’ll show you exactly how to get there — and bring a plan you can keep, even
          if we never work together.
        </p>

        <div className="cta-actions">
          <button type="button" className="btn btn-primary btn-xl" onClick={onBook}>
            Book your growth call
            <ArrowUpRight />
          </button>
          <a className="btn btn-ghost btn-xl" href={`mailto:${site.email}`}>
            Or email us
            <MailIcon />
          </a>
        </div>

        <p className="cta-fine">
          <span>30 minutes</span>
          <span>Free funnel teardown</span>
          <span>No pitch theatre</span>
        </p>
      </div>
    </section>
  );
}
