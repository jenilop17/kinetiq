import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { caseStudies } from '../data/content';
import { PageHero } from '../components/ui/PageHero';
import { WorkCard } from '../components/WorkCard';
import { CtaBand } from '../components/CtaBand';
import { Reveal } from '../components/ui/Reveal';
import { useLead } from '../lead/LeadProvider';
import { ArrowUpRight, Sparkle } from '../components/ui/Icons';

const filters = ['All', 'Brand', 'Creative', 'Performance', 'Launch', 'Social', 'Campaign', 'Web'];

export function WorkPage() {
  const { openLead } = useLead();
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(() => {
    if (filter === 'All') return caseStudies;
    return caseStudies.filter((cs) => cs.tags.includes(filter));
  }, [filter]);

  return (
    <>
      <PageHero
        eyebrow="SELECTED WORK — 2023–2026"
        title={
          <>
            WORK THAT <em>works hard.</em>
          </>
        }
        lede="No vanity metrics. No paid-for awards. Four brands, four very different problems — and one thing in common: they refused to blend in, and the numbers followed."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Work' }]}
        tags={['Brand', 'Campaigns', 'Creative', 'Performance', 'Web']}
        meta={[
          { label: 'Brands scaled', value: '120+' },
          { label: 'Avg. blended ROAS', value: '4.2×' },
          { label: 'Client revenue influenced', value: '$180M+' },
        ]}
        actions={
          <>
            <button type="button" className="btn btn-primary btn-lg" onClick={() => openLead({ source: 'work-hero' })}>
              Start your case study
              <ArrowUpRight />
            </button>
            <Link className="btn btn-ghost-light btn-lg" to="/services">
              See how we do it
              <ArrowUpRight />
            </Link>
          </>
        }
      />

      <section className="work-browse page-section" aria-labelledby="work-browse-title">
        <div className="container">
          <div className="work-browse-top">
            <Reveal>
              <span className="eyebrow light">
                <span className="eyebrow-line" />
                THE CASE FILES
              </span>
              <h2 id="work-browse-title" className="page-h2">
                PICK A PROBLEM. <em>See the proof.</em>
              </h2>
            </Reveal>
            <Reveal delay={100} className="work-browse-note">
              <Sparkle /> Every case study opens with a product film — click through and watch the work.
            </Reveal>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter case studies by capability">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                className={`filter-chip ${filter === f ? 'is-active' : ''}`}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
            <span className="filter-count" aria-live="polite">
              {String(filtered.length).padStart(2, '0')} {filtered.length === 1 ? 'project' : 'projects'}
            </span>
          </div>

          {filtered.length > 0 ? (
            <div className="work-grid work-grid--index" key={filter}>
              {filtered.map((cs, i) => (
                <WorkCard
                  key={cs.id}
                  study={cs}
                  index={i}
                  number={caseStudies.findIndex((c) => c.id === cs.id)}
                  total={caseStudies.length}
                  delay={(i % 2) * 90}
                />
              ))}
            </div>
          ) : (
            <div className="work-empty">
              <p>No case studies tagged “{filter}” yet — but we’ve probably done it.</p>
              <button type="button" className="btn btn-ghost-light" onClick={() => setFilter('All')}>
                Show all work
              </button>
            </div>
          )}
        </div>
      </section>

      <CtaBand source="work-page" />
    </>
  );
}
