import { useEffect, useState } from 'react';
import { testimonials } from '../data/content';
import { prefersReducedMotion } from '../lib/scroll';
import { Reveal } from './ui/Reveal';
import { ChevronLeft, ChevronRight, StarMark } from './ui/Icons';

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;
  const active = testimonials[index];

  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % count), 7500);
    return () => window.clearInterval(timer);
  }, [paused, count]);

  const go = (dir: number) => setIndex((i) => (i + dir + count) % count);

  return (
    <section
      className="testimonials"
      aria-label="Client stories"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="testimonials-watermark" aria-hidden="true">
        <StarMark />
      </div>

      <div className="container">
        <Reveal className="testimonials-head">
          <span className="eyebrow dark">
            <span className="eyebrow-line" />
            CLIENT STORIES
          </span>
          <span className="testimonials-head-note">Real partners. Unfiltered words.</span>

          <div className="testimonials-controls">
            <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial">
              <ChevronLeft />
            </button>
            <span className="testimonials-count" aria-hidden="true">
              <strong>0{index + 1}</strong> / 0{count}
            </span>
            <button type="button" onClick={() => go(1)} aria-label="Next testimonial">
              <ChevronRight />
            </button>
          </div>
        </Reveal>

        <div className="testimonial-stage" key={index}>
          <span className="testimonial-mark" aria-hidden="true">
            “
          </span>

          <blockquote className="testimonial-quote">
            <p>{active.quote}</p>
          </blockquote>

          <div className="testimonial-foot">
            <div className="testimonial-person">
              <span className={`testimonial-avatar testimonial-avatar--${active.tint}`} aria-hidden="true">
                {active.initials}
              </span>
              <div>
                <strong>{active.name}</strong>
                <span>
                  {active.role}, {active.company}
                </span>
              </div>
            </div>

            <div className="testimonial-results">
              {active.results.map((r) => (
                <div key={r.label}>
                  <strong>{r.value}</strong>
                  <span>{r.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="testimonial-dots" role="group" aria-label="Choose a testimonial">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              aria-pressed={i === index}
              aria-label={`Testimonial from ${t.name}, ${t.company}`}
              className={i === index ? 'is-active' : ''}
              onClick={() => setIndex(i)}
            >
              <span />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
