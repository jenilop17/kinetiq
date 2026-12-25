import { contactSteps } from '../data/company';
import { site } from '../config';
import { useLead } from '../lead/LeadProvider';
import { scrollToSection } from '../lib/scroll';
import { PageHero } from '../components/ui/PageHero';
import { LeadForm } from '../components/LeadForm';
import { Reveal } from '../components/ui/Reveal';
import { ArrowUpRight, MailIcon, Sparkle, StarMark } from '../components/ui/Icons';

export function ContactPage() {
  const { openLead } = useLead();

  return (
    <>
      <PageHero
        variant="compact"
        eyebrow="CONTACT — START A PROJECT"
        title={
          <>
            TELL US THE GOAL. <em>We’ll bring the plan.</em>
          </>
        }
        lede="Share where you are and where you want to be. You’ll get a free funnel teardown, a 90-day growth plan you can keep, and a reply from a senior strategist within one business day."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        tags={['Free funnel teardown', 'Reply within 1 business day', 'No pitch theatre']}
        meta={[
          { label: 'Email', value: site.email },
          { label: 'Response time', value: 'Within 1 business day' },
          { label: 'Availability', value: site.availability },
        ]}
        actions={
          <>
            <button type="button" className="btn btn-primary btn-lg" onClick={() => scrollToSection('contact-form')}>
              Start your brief
              <ArrowUpRight />
            </button>
            {site.bookingUrl ? (
              <a className="btn btn-ghost-light btn-lg" href={site.bookingUrl} target="_blank" rel="noreferrer noopener">
                Book a call directly
                <ArrowUpRight />
              </a>
            ) : (
              <a className="btn btn-ghost-light btn-lg" href={`mailto:${site.email}`}>
                Or email us
                <MailIcon />
              </a>
            )}
          </>
        }
      />

      <section className="contact-section page-section" aria-label="Contact form and next steps">
        <div className="container contact-grid">
          <Reveal className="contact-info">
            <span className="eyebrow light">
              <span className="eyebrow-line" />
              WHAT HAPPENS NEXT
            </span>
            <h2 className="page-h2">
              THREE STEPS. <em>No runaround.</em>
            </h2>
            <p className="contact-lede">
              You don’t need a deck, a budget sign-off or a finished brief. Two minutes and a rough idea of the goal is
              plenty to start.
            </p>

            <ol className="contact-steps">
              {contactSteps.map((step) => (
                <li key={step.no}>
                  <span className="contact-step-no">{step.no}</span>
                  <div>
                    <strong>{step.title}</strong>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="contact-cards">
              <a className="contact-card" href={`mailto:${site.email}`}>
                <span className="contact-card-icon" aria-hidden="true">
                  <MailIcon />
                </span>
                <span>
                  <small>PREFER EMAIL?</small>
                  <strong>{site.email}</strong>
                </span>
                <ArrowUpRight />
              </a>

              <div className="contact-card contact-card--static">
                <span className="contact-card-icon" aria-hidden="true">
                  <StarMark />
                </span>
                <span>
                  <small>{site.availability.toUpperCase()}</small>
                  <strong>30-min growth call · Free</strong>
                </span>
                {site.bookingUrl ? (
                  <a href={site.bookingUrl} target="_blank" rel="noreferrer noopener" aria-label="Open booking calendar">
                    <ArrowUpRight />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openLead({ source: 'contact-booking' })}
                    aria-label="Open the enquiry form"
                  >
                    <ArrowUpRight />
                  </button>
                )}
              </div>
            </div>

            <p className="contact-fine">
              <Sparkle /> {site.locations}. Working with ambitious consumer brands worldwide.
            </p>
          </Reveal>

          <Reveal className="contact-form-card" delay={110} y={34}>
            <div className="contact-form-inner" id="contact-form">
              <div className="contact-form-head">
                <span className="contact-form-kicker">PROJECT ENQUIRY — {site.name}®</span>
                <span className="contact-form-status">
                  <span aria-hidden="true" /> {site.availability}
                </span>
              </div>
              <LeadForm context={{ source: 'contact-page' }} variant="inline" idPrefix="contact-lead" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
