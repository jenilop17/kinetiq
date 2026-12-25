import { useState } from 'react';
import type { LeadContext } from '../config';
import { site } from '../config';
import { faqs } from '../data/content';
import { Reveal } from './ui/Reveal';
import { ArrowUpRight, PlusIcon, StarMark } from './ui/Icons';

type FaqSectionProps = {
  onBook: (context: LeadContext) => void;
};

export function FaqSection({ onBook }: FaqSectionProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="faq">
      <div className="container faq-grid">
        <Reveal className="faq-intro">
          <span className="eyebrow light">
            <span className="eyebrow-line" />
            04 — GOOD TO KNOW
          </span>
          <h2 className="section-title">
            QUESTIONS, <em>answered.</em>
          </h2>
          <p className="faq-lede">
            Still weighing it up? Get a straight answer from a strategist — not a salesperson.
          </p>

          <div className="faq-card">
            <div className="faq-card-top">
              <span className="faq-card-icon" aria-hidden="true">
                <StarMark />
              </span>
              <div>
                <strong>Ask us anything</strong>
                <span>Replies within one business day.</span>
              </div>
            </div>
            <a className="faq-mail" href={`mailto:${site.email}`}>
              {site.email}
              <ArrowUpRight />
            </a>
            <button type="button" className="btn btn-primary" onClick={() => onBook({ source: 'faq' })}>
              Book a 30-min teardown
              <ArrowUpRight />
            </button>
          </div>
        </Reveal>

        <div className="faq-list">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 45} y={18}>
                <div className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                  <h3>
                    <button
                      type="button"
                      id={`faq-trigger-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                    >
                      <span className="faq-q">
                        <span className="faq-num">0{i + 1}</span>
                        {item.q}
                      </span>
                      <span className="faq-toggle" aria-hidden="true">
                        <PlusIcon />
                      </span>
                    </button>
                  </h3>
                  <div
                    className="faq-panel"
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${i}`}
                    aria-hidden={!isOpen}
                  >
                    <div className="faq-panel-inner">
                      <p>{item.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
