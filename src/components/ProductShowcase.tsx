import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import type { ArtVariant } from '../data/content';
import { productSlides } from './ProductSlides';
import { ChevronLeft, ChevronRight } from './ui/Icons';

const AUTOPLAY_MS = 5600;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false,
  );
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

type ProductShowcaseProps = {
  variant: ArtVariant;
  client: string;
  campaign: string;
  /** Used for ids so multiple showcases on one page stay unique */
  idPrefix?: string;
};

/**
 * Product filmstrip: the case study's product worlds as an auto-playing,
 * controllable slideshow (arrows, thumbnails, keyboard and swipe).
 */
export function ProductShowcase({ variant, client, campaign, idPrefix = 'showcase' }: ProductShowcaseProps) {
  const slides = productSlides[variant];
  const [index, setIndex] = useState(0);
  // `null` = no explicit choice yet, so respect the motion preference (paused when reduced).
  const [paused, setPaused] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduced = usePrefersReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const dragX = useRef<number | null>(null);
  const count = slides.length;

  const go = useCallback(
    (next: number) => {
      setIndex(((next % count) + count) % count);
    },
    [count],
  );

  const prev = useCallback(() => go(index - 1), [go, index]);
  const next = useCallback(() => go(index + 1), [go, index]);

  // Explicit Play/Pause always wins, so "Play" works even with reduced motion turned on.
  const playing = paused === null ? !reduced : !paused;
  const autoplay = playing && !hovered && !focused;

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => go(index + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [autoplay, go, index]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    } else if (e.key === 'Home') {
      e.preventDefault();
      go(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      go(count - 1);
    }
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') return;
    dragX.current = e.clientX;
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (dragX.current === null) return;
    const dx = e.clientX - dragX.current;
    dragX.current = null;
    if (Math.abs(dx) > 44) {
      if (dx < 0) next();
      else prev();
    }
  };

  const active = slides[index];

  return (
    <section
      className="showcase"
      aria-roledescription="carousel"
      aria-label={`${client} product slideshow — ${campaign}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <div className="showcase-top">
        <div className="showcase-label">
          <span className="showcase-dot" aria-hidden="true" />
          <span>PRODUCT FILM — {client}</span>
          <span className="showcase-sep" aria-hidden="true">/</span>
          <span>{campaign}</span>
        </div>
        <div className="showcase-tools">
          <span className="showcase-counter" aria-live="polite" aria-atomic="true">
            <strong>{String(index + 1).padStart(2, '0')}</strong> / {String(count).padStart(2, '0')}
          </span>
          <button
            type="button"
            className="showcase-btn showcase-btn--text"
            onClick={() => setPaused(playing)}
            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            aria-pressed={!playing}
          >
            {playing ? 'Pause' : 'Play'}
          </button>
          <button type="button" className="showcase-btn" onClick={prev} aria-label="Previous slide">
            <ChevronLeft />
          </button>
          <button type="button" className="showcase-btn" onClick={next} aria-label="Next slide">
            <ChevronRight />
          </button>
        </div>
      </div>

      <div
        className="showcase-stage"
        ref={stageRef}
        role="group"
        aria-roledescription="slide"
        aria-label={`${index + 1} of ${count}: ${active.label}`}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          dragX.current = null;
        }}
      >
        {slides.map((slide, i) => (
          <div
            key={slide.label}
            id={`${idPrefix}-slide-${i}`}
            className={`showcase-slide ${i === index ? 'is-active' : ''}`}
            aria-hidden={i !== index}
            role="tabpanel"
            aria-labelledby={`${idPrefix}-tab-${i}`}
          >
            {slide.render()}
          </div>
        ))}

        <div className="showcase-caption">
          <span className="showcase-caption-index">{String(index + 1).padStart(2, '0')}</span>
          <div>
            <strong>{active.label}</strong>
            <p>{active.caption}</p>
          </div>
        </div>

        <div className="showcase-progress" aria-hidden="true">
          {slides.map((slide, i) => (
            <span key={slide.label} className={i === index ? 'is-active' : i < index ? 'is-done' : ''}>
              {i === index && autoplay && (
                <i key={`${index}-${paused}`} style={{ animationDuration: `${AUTOPLAY_MS}ms` }} />
              )}
            </span>
          ))}
        </div>
      </div>

      <div className="showcase-thumbs" role="tablist" aria-label="Slides">
        {slides.map((slide, i) => (
          <button
            key={slide.label}
            id={`${idPrefix}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-controls={`${idPrefix}-slide-${i}`}
            tabIndex={i === index ? 0 : -1}
            className={`showcase-thumb ${i === index ? 'is-active' : ''}`}
            onClick={() => go(i)}
          >
            <span className="showcase-thumb-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="showcase-thumb-label">{slide.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
