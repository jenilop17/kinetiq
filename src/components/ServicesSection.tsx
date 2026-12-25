import type { PointerEvent } from 'react';
import type { LeadContext } from '../config';
import { services } from '../data/content';
import { Reveal } from './ui/Reveal';
import { ArrowUpRight, ServiceIcon, Sparkle, StarMark } from './ui/Icons';

type ServicesSectionProps = {
  onBook: (context: LeadContext) => void;
};

function handleSpotlight(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  el.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export function ServicesSection({ onBook }: ServicesSectionProps) {
  return (
    <section id="services" className="services">
      <div className="services-glow" aria-hidden="true" />

      <div className="container">
        <div className="services-head">
          <Reveal className="services-head-left">
            <span className="eyebrow light">
              <span className="eyebrow-line" />
              02 — CAPABILITIES
            </span>
            <h2 className="section-title">
              EVERYTHING YOUR BRAND NEEDS TO <em>dominate.</em>
            </h2>
          </Reveal>

          <Reveal className="services-head-right" delay={120}>
            <p>
              Most agencies sell you a channel. We build the whole machine — the story, the creative, the media and the
              experience — so every part makes the others work harder.
            </p>
            <span className="services-head-tag">
              <Sparkle /> One senior team. Zero hand-offs.
            </span>
          </Reveal>
        </div>

        <div className="services-grid">
          {services.map((service, i) => (
            <Reveal
              key={service.no}
              className={`service-item service-item--${service.span}`}
              delay={(i % 3) * 90}
              y={34}
            >
              <article className="service-card" onPointerMove={handleSpotlight}>
                <div className="service-card-top">
                  <span className="service-num">{service.no}</span>
                  <span className="service-icon">
                    <ServiceIcon name={service.icon} />
                  </span>
                </div>

                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.desc}</p>

                <ul className="service-bullets">
                  {service.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>

                <span className="service-card-shine" aria-hidden="true" />
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="services-cta" y={30}>
          <div className="services-cta-icon" aria-hidden="true">
            <StarMark />
          </div>
          <div className="services-cta-copy">
            <h3>
              Need a custom squad? <em>We’ll build it.</em>
            </h3>
            <p>Every engagement is tailored to where you are and where you want to go. Tell us the goal — we’ll bring the team.</p>
          </div>
          <button type="button" className="btn btn-primary btn-lg" onClick={() => onBook({ source: 'services' })}>
            Design my growth engine
            <ArrowUpRight />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
