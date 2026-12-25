import { Link } from 'react-router-dom';
import type { CaseStudy } from '../data/content';
import { Reveal } from './ui/Reveal';
import { WorkArt } from './WorkArt';
import { ArrowUpRight } from './ui/Icons';

type WorkCardProps = {
  study: CaseStudy;
  index: number;
  total?: number;
  /** Optional short label for the hover action */
  actionLabel?: string;
  /** Optional position number displayed in the corner (defaults to index + 1) */
  number?: number;
  className?: string;
  delay?: number;
};

/** Case-study card. Used on the home page and the work index; links to the full case page. */
export function WorkCard({ study, index, number, total = 4, actionLabel = 'View case study', className = '', delay }: WorkCardProps) {
  const displayNumber = (number ?? index + 1);
  return (
    <Reveal className={`work-card work-card--${index + 1} ${className}`.trim()} delay={delay ?? (index % 2) * 110} y={44}>
      <Link
        className="work-card-btn"
        to={`/work/${study.id}`}
        aria-label={`${study.client} case study: ${study.campaign} — ${study.metrics[0].value} ${study.metrics[0].label}`}
      >
        <div className="work-art">
          <WorkArt variant={study.art} />
          <span className="work-badge">
            <strong>{study.metrics[0].value}</strong>
            <small>{study.metrics[0].label}</small>
          </span>
          <span className="work-index">
            {String(displayNumber).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <span className="work-view">
            {actionLabel}
            <ArrowUpRight />
          </span>
        </div>

        <div className="work-meta">
          <div className="work-meta-main">
            <h3>{study.client}</h3>
            <p>
              <span>{study.campaign}</span> — {study.summary}
            </p>
          </div>
          <span className="work-year">{study.year}</span>
        </div>

        <div className="work-tags">
          {study.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </Link>
    </Reveal>
  );
}
