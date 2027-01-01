import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { LeadContext } from '../config';
import { caseStudies, caseStudyFilters } from '../data/content';
import { Reveal } from './ui/Reveal';
import { WorkCard } from './WorkCard';
import { ArrowUpRight, Sparkle } from './ui/Icons';

type WorkSectionProps = {
  onBook: (context: LeadContext) => void;
};

export function WorkSection({ onBook }: WorkSectionProps) {
  const [filter, setFilter] = useState('All');
  const filteredStudies = useMemo(
    () => (filter === 'All' ? caseStudies : caseStudies.filter((study) => study.tags.includes(filter))),
    [filter],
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

        <div className="work-filter-bar" role="group" aria-label="Filter featured case studies by capability">
          {caseStudyFilters.map((capability) => (
            <button
              key={capability}
              type="button"
              className={`filter-chip ${filter === capability ? 'is-active' : ''}`}
              aria-pressed={filter === capability}
              onClick={() => setFilter(capability)}
            >
              {capability}
            </button>
          ))}
          <span className="work-filter-count" aria-live="polite">
            {String(filteredStudies.length).padStart(2, '0')} {filteredStudies.length === 1 ? 'project' : 'projects'}
          </span>
        </div>

        <div className={`work-grid${filter === 'All' ? '' : ' work-grid--filtered'}`} key={filter}>
          {filteredStudies.map((cs, i) => (
            <WorkCard key={cs.id} study={cs} index={i} total={caseStudies.length} />
          ))}
        </div>

        <Reveal className="work-foot">
          <p>
            YOUR BRAND COULD BE <em>next.</em>
          </p>
          <div className="work-foot-actions">
            <Link className="btn btn-ghost-dark btn-lg" to="/work">
              Explore all work
              <ArrowUpRight />
            </Link>
            <button type="button" className="btn btn-dark btn-lg" onClick={() => onBook({ source: 'work-footer' })}>
              Start your case study
              <ArrowUpRight />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
