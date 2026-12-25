import { Link, useParams } from 'react-router-dom';
import { caseStudies } from '../data/content';
import { useLead } from '../lead/LeadProvider';
import { ProductShowcase } from '../components/ProductShowcase';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { CtaBand } from '../components/CtaBand';
import { Reveal } from '../components/ui/Reveal';
import { ArrowRight, ArrowUpRight, Sparkle } from '../components/ui/Icons';
import { NotFoundPage } from './NotFoundPage';

export function CaseStudyPage() {
  const { id } = useParams();
  const { openLead } = useLead();
  const index = caseStudies.findIndex((cs) => cs.id === id);
  const study = index >= 0 ? caseStudies[index] : undefined;

  if (!study) return <NotFoundPage />;

  const next = caseStudies[(index + 1) % caseStudies.length];
  const goal = study.id === 'halo' ? 'Get more qualified leads' : 'Scale DTC revenue';

  return (
    <>
      <header className="case-page-hero" data-scene aria-labelledby="case-page-title">
        <div className="case-page-mesh" aria-hidden="true" />
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Work', to: '/work' },
              { label: `${study.client} — ${study.campaign}` },
            ]}
          />

          <div className="case-page-head">
            <span className="eyebrow light">
              <span className="eyebrow-line" />
              CASE STUDY — {study.year} · {study.industry.toUpperCase()}
            </span>
            <h1 id="case-page-title" className="case-page-title">
              {study.client} <em>{study.campaign}</em>
            </h1>
            <p className="case-page-lede">{study.summary}</p>

            <div className="case-hero-tags case-page-tags">
              {study.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>

          <div className="case-metrics case-metrics--page">
            {study.metrics.map((m) => (
              <div key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>

          <div className="case-film-cue" aria-hidden="true">
            <Sparkle />
            <span>PRODUCT FILM — 4 FRAMES</span>
            <ArrowRight />
          </div>
        </div>
        <div className="case-page-fade" aria-hidden="true" />
      </header>

      <section className="case-showcase page-section" aria-label={`${study.client} product film`}>
        <div className="container">
          <Reveal>
            <ProductShowcase
              variant={study.art}
              client={study.client}
              campaign={study.campaign}
              idPrefix={`showcase-${study.id}`}
            />
          </Reveal>
        </div>
      </section>

      <section className="case-page-body page-section" aria-labelledby="case-story-title">
        <div className="container">
          <div className="case-body case-body--page">
            <div className="case-heading case-heading--row">
              <div>
                <span className="eyebrow light">
                  <span className="eyebrow-line" />
                  THE STORY
                </span>
                <h2 id="case-story-title" className="page-h2">
                  HOW IT <em>happened.</em>
                </h2>
              </div>
              <p className="case-body-note">
                Four moves, one compounding system. Here’s what we changed and why it moved the number.
              </p>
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
              <div className="case-cta-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-lg"
                  onClick={() => openLead({ source: `case:${study.client}`, goal })}
                >
                  Start your case study
                  <ArrowUpRight />
                </button>
                <Link className="btn btn-ghost-light btn-lg" to="/work">
                  All work
                  <ArrowUpRight />
                </Link>
              </div>
            </div>
          </div>

          <Reveal className="case-next">
            <span className="case-next-label">NEXT CASE STUDY</span>
            <Link to={`/work/${next.id}`} className="case-next-link" aria-label={`Next case study: ${next.client}, ${next.campaign}`}>
              <span className="case-next-client">{next.client}</span>
              <span className="case-next-campaign">
                <em>{next.campaign}</em> — {next.summary}
              </span>
              <span className="case-next-arrow" aria-hidden="true">
                <ArrowUpRight />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand source={`case:${study.client}:footer`} />
    </>
  );
}
