import { useCallback, useState } from 'react';
import { caseStudies, type CaseStudy } from '../data/content';
import type { LeadContext } from '../config';
import { Reveal } from './ui/Reveal';
import { WorkArt } from './WorkArt';
import { CaseStudyModal } from './CaseStudyModal';
import { ArrowUpRight, Sparkle } from './ui/Icons';

type WorkSectionProps = {
  onBook: (context: LeadContext) => void;
};

export function WorkSection({ onBook }: WorkSectionProps) {
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);

  const closeCase = useCallback(() => setActiveCase(null), []);

  const handleBookFromCase = useCallback(
    (context: LeadContext) => {
      setActiveCase(null);
      window.setTimeout(() => onBook(context), 60);
    },
    [onBook],
  );

  return (
    <section id="work" className="work">
      <div className="container">
        <div className="work-head">
          <Reveal className="work-head-left">
            <span className="eyebrow dark">
              <span className="eyebrow-line" />
              01 — SELECTED WORK
            </span>
            <h2 className="work-title">
              <span>WORK THAT</span>
              <span>
                WORKS <em>hard.</em>
              </span>
            </h2>
          </Reveal>

          <Reveal className="work-head-right" delay={120}>
            <p>
              No vanity metrics. No paid-for awards. Just brave creative and sharp media that moved real revenue for
              brands you already know.
            </p>
            <div className="work-head-note">
              <Sparkle />
              <span>Four brands. Four different problems. One thing in common — they refused to blend in.</span>
            </div>
          </Reveal>
        </div>

        <div className="work-grid">
          {caseStudies.map((cs, i) => (
            <Reveal key={cs.id} className={`work-card work-card--${i + 1}`} delay={(i % 2) * 110} y={44}>
              <button
                type="button"
                className="work-card-btn"
                onClick={() => setActiveCase(cs)}
                aria-label={`Open ${cs.client} case study: ${cs.campaign}`}
              >
                <div className="work-art">
                  <WorkArt variant={cs.art} />
                  <span className="work-badge">
                    <strong>{cs.metrics[0].value}</strong>
                    <small>{cs.metrics[0].label}</small>
                  </span>
                  <span className="work-index">0{i + 1} / 04</span>
                  <span className="work-view">
                    View case study
                    <ArrowUpRight />
                  </span>
                </div>

                <div className="work-meta">
                  <div className="work-meta-main">
                    <h3>{cs.client}</h3>
                    <p>
                      <span>{cs.campaign}</span> — {cs.summary}
                    </p>
                  </div>
                  <span className="work-year">{cs.year}</span>
                </div>

                <div className="work-tags">
                  {cs.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal className="work-foot">
          <p>
            YOUR BRAND COULD BE <em>next.</em>
          </p>
          <button type="button" className="btn btn-dark btn-lg" onClick={() => onBook({ source: 'work-footer' })}>
            Start your case study
            <ArrowUpRight />
          </button>
        </Reveal>
      </div>

      <CaseStudyModal study={activeCase} onClose={closeCase} onBook={handleBookFromCase} />
    </section>
  );
}
