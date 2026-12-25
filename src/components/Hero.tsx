import type { CSSProperties } from 'react';
import { site } from '../config';
import { scrollToSection } from '../lib/scroll';
import { ArrowDown, ArrowUpRight, Sparkle, StarMark } from './ui/Icons';

type HeroProps = {
  ready: boolean;
  onBook: () => void;
};

const chartBars = [30, 44, 36, 58, 50, 72, 84, 100];
const trustAvatars = [
  { initials: 'MC', tint: 'aurelia' },
  { initials: 'ER', tint: 'ritual' },
  { initials: 'MH', tint: 'tilt' },
  { initials: 'PN', tint: 'halo' },
];

const delay = (s: string) => ({ '--d': s }) as CSSProperties;

export function Hero({ ready, onBook }: HeroProps) {
  return (
    <section id="hero" className={`hero ${ready ? 'is-ready' : ''}`}>
      <div className="hero-bg" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="hero-eyebrow hero-fade" style={delay('0.12s')}>
            <span className="pill">
              <span className="pulse-dot" />
              {site.availability}
            </span>
            <span className="hero-eyebrow-text">Strategy · Creative · Performance</span>
          </div>

          <h1 className="hero-title" aria-label="We make brands impossible to ignore.">
            <span className="hero-line">
              <span className="hero-line-inner" style={delay('0.2s')}>
                WE MAKE
              </span>
            </span>
            <span className="hero-line">
              <span className="hero-line-inner" style={delay('0.3s')}>
                BRANDS
                <StarMark className="hero-star" />
              </span>
            </span>
            <span className="hero-line hero-line--em">
              <span className="hero-line-inner" style={delay('0.4s')}>
                impossible
              </span>
            </span>
            <span className="hero-line">
              <span className="hero-line-inner" style={delay('0.5s')}>
                TO IGNORE<span className="hero-dot">.</span>
              </span>
            </span>
          </h1>

          <p className="hero-sub hero-fade" style={delay('0.78s')}>
            KINETIQ is the creative growth studio for ambitious consumer brands. Sharp strategy, scroll-stopping
            creative and ruthless performance media — engineered as one system to turn attention into{' '}
            <em>revenue.</em>
          </p>

          <div className="hero-actions hero-fade" style={delay('0.92s')}>
            <button type="button" className="btn btn-primary btn-lg" onClick={onBook}>
              Book a growth call
              <ArrowUpRight />
            </button>
            <a
              className="btn btn-ghost btn-lg"
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('work');
              }}
            >
              See the work
              <ArrowDown />
            </a>
          </div>

          <div className="hero-proof hero-fade" style={delay('1.06s')}>
            <div className="avatar-stack" aria-hidden="true">
              {trustAvatars.map((a) => (
                <span key={a.initials} className={`avatar avatar--${a.tint}`}>
                  {a.initials}
                </span>
              ))}
              <span className="avatar avatar--more">+</span>
            </div>
            <div className="hero-proof-copy">
              <strong>Trusted by 120+ ambitious brands</strong>
              <span>4.2× avg. ROAS · $180M+ revenue influenced</span>
            </div>
          </div>
        </div>

        {/* Floating proof cards — decorative, layered over the 3D core on desktop */}
        <div className="hero-cards" aria-hidden="true">
          <div className="float-card float-card--revenue hero-fade" style={delay('1.2s')}>
            <div className="fc-head">
              <span className="fc-tag">
                <span className="fc-mark">A</span>
                AURELIA · 90 DAYS
              </span>
              <span className="fc-live">
                <span className="pulse-dot" />
                LIVE
              </span>
            </div>
            <div className="fc-value">
              +312<span>%</span>
            </div>
            <div className="fc-label">revenue influenced</div>
            <div className="fc-chart" aria-hidden="true">
              {chartBars.map((h, i) => (
                <span
                  key={i}
                  className={i === chartBars.length - 1 ? 'is-hot' : ''}
                  style={{ height: `${h}%`, animationDelay: `${1.4 + i * 0.07}s` }}
                />
              ))}
            </div>
          </div>

          <div className="float-card float-card--campaign hero-fade" style={delay('1.35s')}>
            <div className="fc-campaign-head">
              <span className="fc-play">
                <Sparkle />
              </span>
              <div>
                <strong>RITUAL — POP CULTURE</strong>
                <span>Campaign is live</span>
              </div>
              <ArrowUpRight />
            </div>
            <div className="fc-metrics">
              <div>
                <strong>6.4×</strong>
                <span>ROAS</span>
              </div>
              <div>
                <strong>27M</strong>
                <span>views</span>
              </div>
              <div>
                <strong>48h</strong>
                <span>sell-out</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll hero-fade" style={delay('1.5s')} aria-hidden="true">
        <span className="hero-scroll-track">
          <span />
        </span>
        <span>SCROLL TO EXPLORE</span>
      </div>

      <div className="hero-meta hero-fade" style={delay('1.55s')} aria-hidden="true">
        <span>EST. 2019</span>
        <span>LDN — NYC — WORLDWIDE</span>
      </div>
    </section>
  );
}
