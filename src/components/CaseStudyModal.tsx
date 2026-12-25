import type { CaseStudy } from '../data/content';
import type { LeadContext } from '../config';
import { Modal } from './ui/Modal';
import { WorkArt } from './WorkArt';
import { ArrowUpRight, CloseIcon } from './ui/Icons';

type CaseStudyModalProps = {
  study: CaseStudy | null;
  onClose: () => void;
  onBook: (context: LeadContext) => void;
};

export function CaseStudyModal({ study, onClose, onBook }: CaseStudyModalProps) {
  const titleId = `case-title-${study?.id ?? 'none'}`;

  return (
    <Modal open={Boolean(study)} onClose={onClose} labelledBy={titleId} className="case-modal">
      {study && (
        <>
          <button type="button" className="modal-close modal-close--float" onClick={onClose} aria-label="Close case study">
            <CloseIcon />
          </button>

          <div className="case-hero">
            <WorkArt variant={study.art} />
            <div className="case-hero-shade" aria-hidden="true" />
            <div className="case-hero-tags">
              {study.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>

          <div className="case-body">
            <div className="case-heading">
              <span className="eyebrow light">
                <span className="eyebrow-line" />
                CASE STUDY — {study.year}
              </span>
              <h2 id={titleId} className="case-title">
                {study.client} <em>{study.campaign}</em>
              </h2>
              <p className="case-lede">{study.summary}</p>
            </div>

            <div className="case-metrics">
              {study.metrics.map((m) => (
                <div key={m.label}>
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>

            <div className="case-grid">
              <div className="case-main">
                <h3>The challenge</h3>
                <p>{study.challenge}</p>

                <h3>The approach</h3>
                <ul className="case-approach">
                  {study.approach.map((item, i) => (
                    <li key={item}>
                      <span>0{i + 1}</span>
                      <p>{item}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <aside className="case-aside">
                <div className="case-facts">
                  <div>
                    <span>Client</span>
                    <strong>{study.client}</strong>
                  </div>
                  <div>
                    <span>Industry</span>
                    <strong>{study.industry}</strong>
                  </div>
                  <div>
                    <span>Year</span>
                    <strong>{study.year}</strong>
                  </div>
                  <div>
                    <span>What we did</span>
                    <strong>{study.services.join(' · ')}</strong>
                  </div>
                </div>

                <blockquote className="case-quote">
                  <p>“{study.quote.text}”</p>
                  <footer>
                    <span className={`case-quote-avatar case-quote-avatar--${study.art}`}>
                      {study.quote.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </span>
                    <div>
                      <strong>{study.quote.name}</strong>
                      <span>{study.quote.role}</span>
                    </div>
                  </footer>
                </blockquote>
              </aside>
            </div>

            <div className="case-cta">
              <div>
                <span className="eyebrow light">YOUR TURN</span>
                <h3>
                  Want numbers like <em>these?</em>
                </h3>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={() =>
                  onBook({
                    source: `case:${study.client}`,
                    goal: study.id === 'halo' ? 'Get more qualified leads' : 'Scale DTC revenue',
                  })
                }
              >
                Start your case study
                <ArrowUpRight />
              </button>
            </div>
          </div>
        </>
      )}
    </Modal>
  );
}
