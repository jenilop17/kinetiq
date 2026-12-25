import type { LeadContext } from '../config';
import { pricingIncludes, pricingTiers } from '../data/content';
import { Reveal } from './ui/Reveal';
import { ArrowUpRight, CheckIcon, Sparkle } from './ui/Icons';

type PricingSectionProps = {
  onBook: (context: LeadContext) => void;
  /** Hide the built-in section header when the page supplies its own hero. */
  showHead?: boolean;
};

export function PricingSection({ onBook, showHead = true }: PricingSectionProps) {
  return (
    <section id="pricing" className={`pricing ${showHead ? '' : 'pricing--bare'}`.trim()}>
      <div className="pricing-glow" aria-hidden="true" />

      <div className="container">
        {showHead && (
        <div className="pricing-head">
          <Reveal className="pricing-head-left">
            <span className="eyebrow light">
              <span className="eyebrow-line" />
              03 — ENGAGEMENTS
            </span>
            <h2 className="section-title">
              WAYS TO WORK <em>together.</em>
            </h2>
          </Reveal>

          <Reveal className="pricing-head-right" delay={120}>
            <p>
              Clear scopes. Senior people. No 40-page decks. Every engagement starts with a free growth audit and a
              90-day plan built around your numbers — not our template.
            </p>
          </Reveal>
        </div>
        )}

        <div className="pricing-grid">
          {pricingTiers.map((tier, i) => (
            <Reveal key={tier.name} className="price-card-wrap" delay={i * 110} y={38}>
              <article className={`price-card ${tier.featured ? 'is-featured' : ''}`}>
                {tier.featured && (
                  <span className="price-badge">
                    <Sparkle />
                    MOST POPULAR
                  </span>
                )}

                <div className="price-card-head">
                  <h3 className="price-name">{tier.name}</h3>
                  <p className="price-tagline">{tier.tagline}</p>
                </div>

                <div className="price-block">
                  <div className="price-amount">
                    {tier.price === 'Custom' ? (
                      <strong className="price-custom">Custom</strong>
                    ) : (
                      <>
                        <span className="price-from">from</span>
                        <strong>{tier.price}</strong>
                      </>
                    )}
                  </div>
                  <span className="price-note">{tier.priceNote}</span>
                </div>

                <div className="price-divider" aria-hidden="true" />

                <ul className="price-features">
                  {tier.features.map((feature) => (
                    <li key={feature}>
                      <CheckIcon />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={`btn btn-lg price-cta ${tier.featured ? 'btn-primary' : 'btn-ghost-light'}`}
                  onClick={() => onBook({ source: `pricing:${tier.name}`, tier: tier.name })}
                >
                  {tier.cta}
                  <ArrowUpRight />
                </button>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="pricing-includes" delay={80}>
          {pricingIncludes.map((item) => (
            <span key={item}>
              <Sparkle /> {item}
            </span>
          ))}
        </Reveal>

        <Reveal className="pricing-footnote" delay={140}>
          <p>
            Not sure which fits? <button type="button" onClick={() => onBook({ source: 'pricing:unsure' })}>Tell us your goal</button> and
            we’ll point you to the right one — even if that’s not us.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
