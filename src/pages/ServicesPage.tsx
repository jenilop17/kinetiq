import { Link } from 'react-router-dom';
import { engineSteps, services, type ServiceIcon } from '../data/content';
import { useLead } from '../lead/LeadProvider';
import { PageHero } from '../components/ui/PageHero';
import { CtaBand } from '../components/CtaBand';
import { Reveal } from '../components/ui/Reveal';
import { ArrowUpRight, ServiceIcon as ServiceIconView, Sparkle } from '../components/ui/Icons';

const serviceGoals: Record<ServiceIcon, string> = {
  compass: 'Rebuild our identity',
  spark: 'Launch a new brand',
  bolt: 'Fix our paid media',
  cursor: 'Scale DTC revenue',
  orbit: 'Get more qualified leads',
};

export function ServicesPage() {
  const { openLead } = useLead();

  return (
    <>
      <PageHero
        eyebrow="WHAT WE DO — FIVE CAPABILITIES"
        title={
          <>
            ONE TEAM. <em>Every lever.</em>
          </>
        }
        lede="Most agencies sell you a channel. We build the whole machine — the story, the creative, the media and the experience — so every part makes the others work harder."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        tags={['Strategy', 'Creative', 'Performance', 'Web', 'Lifecycle']}
        meta={[
          { label: 'Model', value: 'Senior team, zero hand-offs' },
          { label: 'Start', value: 'Free growth audit + 90-day plan' },
          { label: 'Engagements', value: 'Project or ongoing partner' },
        ]}
        actions={
          <>
            <button type="button" className="btn btn-primary btn-lg" onClick={() => openLead({ source: 'services-hero' })}>
              Design my growth engine
              <ArrowUpRight />
            </button>
            <Link className="btn btn-ghost-light btn-lg" to="/pricing">
              See engagements
              <ArrowUpRight />
            </Link>
          </>
        }
      />

      <section className="svc-engine page-section" aria-labelledby="svc-engine-title">
        <div className="container">
          <div className="page-section-head">
            <Reveal>
              <span className="eyebrow light">
                <span className="eyebrow-line" />
                THE OPERATING SYSTEM
              </span>
              <h2 id="svc-engine-title" className="page-h2">
                THE GROWTH <em>engine.</em>
              </h2>
            </Reveal>
            <Reveal delay={110} className="page-section-note">
              <p>
                Every engagement runs on the same three-stage system. Attention earns the stop. Desire makes you the only
                choice. Conversion turns that choice into revenue.
              </p>
            </Reveal>
          </div>

          <div className="svc-engine-grid">
            {engineSteps.map((step, i) => (
              <Reveal key={step.no} className="svc-engine-card" delay={i * 100} y={34}>
                <div className="svc-engine-top">
                  <span className="svc-engine-no">{step.no}</span>
                  <span className="svc-engine-key">{step.key}</span>
                </div>
                <h3 className="svc-engine-title">
                  {step.titleLead} <em>{step.titleAccent}</em>
                </h3>
                <p className="svc-engine-body">{step.body}</p>
                <div className="svc-engine-metric">
                  <strong>{step.metric}</strong>
                  <span>{step.metricLabel}</span>
                </div>
                <ul className="svc-engine-tags">
                  {step.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="svc-list page-section" aria-labelledby="svc-list-title">
        <div className="container">
          <div className="page-section-head">
            <Reveal>
              <span className="eyebrow light">
                <span className="eyebrow-line" />
                CAPABILITIES IN DETAIL
              </span>
              <h2 id="svc-list-title" className="page-h2">
                PICK YOUR <em>levers.</em>
              </h2>
            </Reveal>
            <Reveal delay={110} className="page-section-note">
              <p>
                Take one capability or all five. Each one is built to stand alone — and gets stronger when they run
                together. Every scope starts with your number, not our template.
              </p>
            </Reveal>
          </div>

          <div className="svc-rows">
            {services.map((service) => (
              <Reveal key={service.no} y={22}>
                <article id={`service-${service.no}`} className="svc-row" aria-labelledby={`svc-title-${service.no}`}>
                  <div className="svc-row-head">
                    <span className="svc-row-no">{service.no}</span>
                    <span className="svc-row-icon" aria-hidden="true">
                      <ServiceIconView name={service.icon} />
                    </span>
                    <div>
                      <h3 id={`svc-title-${service.no}`} className="svc-row-title">
                        {service.title}
                      </h3>
                      <p className="svc-row-outcome">{service.outcome}</p>
                    </div>
                    <span className="svc-row-timeline">
                      <Sparkle /> {service.timeline}
                    </span>
                  </div>

                  <div className="svc-row-grid">
                    <div className="svc-row-col">
                      <span className="svc-col-label">THE PROBLEM WE SOLVE</span>
                      <p>{service.desc}</p>
                      <ul className="svc-row-bullets">
                        {service.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="svc-row-col">
                      <span className="svc-col-label">WHAT YOU GET</span>
                      <ul className="svc-deliverables">
                        {service.deliverables.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="svc-row-cta">
                      <span className="svc-col-label">SOUND LIKE YOU?</span>
                      <button
                        type="button"
                        className="btn btn-ghost-light"
                        onClick={() =>
                          openLead({ source: `service:${service.title}`, goal: serviceGoals[service.icon] })
                        }
                      >
                        Talk about this
                        <ArrowUpRight />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand source="services-page" primaryLabel="Design my growth engine" titleId="services-cta-title" />
    </>
  );
}
