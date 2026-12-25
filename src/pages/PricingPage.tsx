import { Link } from 'react-router-dom';
import { pricingIncludes } from '../data/content';
import { contactSteps } from '../data/company';
import { useLead } from '../lead/LeadProvider';
import { PageHero } from '../components/ui/PageHero';
import { PricingSection } from '../components/PricingSection';
import { FaqSection } from '../components/FaqSection';
import { CtaBand } from '../components/CtaBand';
import { Reveal } from '../components/ui/Reveal';
import { ArrowUpRight, Sparkle } from '../components/ui/Icons';

export function PricingPage() {
  const { openLead } = useLead();

  return (
    <>
      <PageHero
        eyebrow="PRICING & ENGAGEMENTS"
        title={
          <>
            CLEAR SCOPES. <em>No surprises.</em>
          </>
        }
        lede="Senior people, transparent starting points and a free growth audit before anyone signs anything. Pick the engagement that matches where you are — or tell us the goal and we’ll point you to the right one."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Pricing' }]}
        tags={['Free growth audit', '90-day plan', 'No long lock-ins']}
        meta={[
          { label: 'Launch Sprint', value: 'From $6k · 4 weeks' },
          { label: 'Growth Engine', value: 'From $12k / month' },
          { label: 'Brand Partner', value: 'Custom · 6-month partnership' },
        ]}
        actions={
          <>
            <button type="button" className="btn btn-primary btn-lg" onClick={() => openLead({ source: 'pricing-hero' })}>
              Book your growth call
              <ArrowUpRight />
            </button>
            <Link className="btn btn-ghost-light btn-lg" to="/work">
              See the results
              <ArrowUpRight />
            </Link>
          </>
        }
      />

      <PricingSection onBook={openLead} showHead={false} />

      <section className="pricing-process page-section" aria-labelledby="pricing-process-title">
        <div className="container">
          <div className="page-section-head">
            <Reveal>
              <span className="eyebrow light">
                <span className="eyebrow-line" />
                WHAT HAPPENS NEXT
              </span>
              <h2 id="pricing-process-title" className="page-h2">
                FROM FIRST CALL TO <em>first win.</em>
              </h2>
            </Reveal>
            <Reveal delay={110} className="page-section-note">
              <p>
                No pitch theatre, no pressure. You leave the first call with a sharper read on your funnel and a plan
                you can run with — whether we work together or not.
              </p>
            </Reveal>
          </div>

          <div className="pricing-steps">
            {contactSteps.map((step, i) => (
              <Reveal key={step.no} className="pricing-step" delay={i * 90} y={28}>
                <span className="pricing-step-no">{step.no}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="pricing-promise" delay={80}>
            <span className="pricing-promise-label">
              <Sparkle /> EVERY ENGAGEMENT INCLUDES
            </span>
            <ul>
              {pricingIncludes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              All prices are starting points in USD, excluding media spend and third-party production. Final scope is
              confirmed in a written proposal within 48 hours of your growth call.
            </p>
          </Reveal>
        </div>
      </section>

      <FaqSection onBook={openLead} />

      <CtaBand source="pricing-page" />
    </>
  );
}
