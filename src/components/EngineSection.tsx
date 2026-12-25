import { useEffect, useRef, useState } from 'react';
import { engineSteps } from '../data/content';
import { ArrowUpRight } from './ui/Icons';

type EngineSectionProps = {
  onBook: () => void;
};

/**
 * 400vh scrollytelling section. A sticky viewport stays pinned while scroll progress
 * drives both the copy (3 steps) and the 3D core (see SceneCanvas).
 */
export function EngineSection({ onBook }: EngineSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const meterRef = useRef<HTMLSpanElement>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height - vh)));
      const nextStep = Math.min(engineSteps.length - 1, Math.floor(p * engineSteps.length));
      setStepIndex((prev) => (prev === nextStep ? prev : nextStep));
      setHasEntered((prev) => {
        const next = rect.top < vh * 0.6 && rect.bottom > 0;
        return prev === next ? prev : next;
      });
      if (meterRef.current) meterRef.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const step = engineSteps[stepIndex];

  return (
    <section id="engine" ref={sectionRef} className={`engine ${hasEntered ? 'is-active' : ''}`} aria-label="The KINETIQ Growth Engine">
      <div className="engine-sticky">
        <div className="engine-shade" aria-hidden="true" />

        <div className="container engine-top">
          <span className="eyebrow light">
            <span className="eyebrow-line" />
            THE KINETIQ GROWTH ENGINE
          </span>
          <span className="engine-top-note">How attention becomes revenue</span>
        </div>

        <div className="container engine-grid">
          <div className="engine-copy">
            <div className="engine-step" key={step.key}>
              <div className="engine-step-head">
                <span className="engine-step-no">{step.no}</span>
                <span className="engine-step-label">{step.key}</span>
                <span className="engine-step-rule" />
              </div>

              <h2 className="engine-title">
                <span>{step.titleLead}</span>{' '}
                <em>{step.titleAccent}</em>
              </h2>

              <p className="engine-body">{step.body}</p>

              <div className="engine-tags">
                {step.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="engine-metric">
                <strong>{step.metric}</strong>
                <span>{step.metricLabel}</span>
              </div>
            </div>

            <div className="engine-nav" aria-hidden="true">
              {engineSteps.map((s, i) => (
                <span key={s.key} className={`engine-dot ${i === stepIndex ? 'is-active' : ''}`}>
                  <span />
                  {s.no}
                </span>
              ))}
            </div>
          </div>

          <div className="engine-stage" aria-hidden="true">
            <div className="engine-hud">
              <div className="engine-hud-top">
                <span>KINETIQ OS / V2.6</span>
                <span className="hud-live">
                  <span className="pulse-dot" />
                  SIMULATION LIVE
                </span>
              </div>

              <div className="engine-reticle">
                <span className="engine-reticle-ring engine-reticle-ring--1" />
                <span className="engine-reticle-ring engine-reticle-ring--2" />
                <span className="engine-reticle-tick engine-reticle-tick--t" />
                <span className="engine-reticle-tick engine-reticle-tick--b" />
                <span className="engine-reticle-tick engine-reticle-tick--l" />
                <span className="engine-reticle-tick engine-reticle-tick--r" />
              </div>

              <div className="engine-hud-bottom">
                <div className="engine-meter">
                  <span ref={meterRef} />
                </div>
                <div className="engine-hud-labels">
                  {engineSteps.map((s, i) => (
                    <span key={s.key} className={i === stepIndex ? 'is-active' : ''}>
                      {s.no} {s.key}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Frosted metric chip anchored to the core */}
            <div className="engine-stage-chip" key={`${step.key}-chip`}>
              <span className="engine-stage-chip-label">OUTPUT / {step.key}</span>
              <strong>{step.metric}</strong>
              <span>{step.metricLabel}</span>
            </div>
          </div>
        </div>

        <div className="container engine-bottom">
          <span className="engine-scroll-hint">
            <span className="engine-scroll-line">
              <span />
            </span>
            KEEP SCROLLING — {stepIndex + 1} / {engineSteps.length}
          </span>
          {stepIndex === engineSteps.length - 1 ? (
            <button type="button" className="engine-cta-link" onClick={onBook}>
              Build your engine
              <ArrowUpRight />
            </button>
          ) : (
            <span className="engine-bottom-note">One team. One system. Zero hand-offs.</span>
          )}
        </div>
      </div>
    </section>
  );
}
