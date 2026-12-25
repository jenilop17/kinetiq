import { useEffect, useState } from 'react';
import { useScrollLock } from '../hooks/useScrollLock';
import { StarMark } from './ui/Icons';

/** Brief cinematic curtain on first visit. Locks scrolling while it plays. */
export function Preloader({ exiting }: { exiting: boolean }) {
  const [count, setCount] = useState(0);
  useScrollLock(true);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const duration = 1120;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (exiting) setCount(100);
  }, [exiting]);

  return (
    <div
      className={`preloader ${exiting ? 'is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading KINETIQ"
    >
      <div className="preloader-top">
        <span>KINETIQ®</span>
        <span className="preloader-hide-sm">CREATIVE GROWTH STUDIO</span>
      </div>

      <div className="preloader-center">
        <StarMark className="preloader-star" />
        <div className="preloader-word" aria-hidden="true">
          KINETIQ
        </div>
      </div>

      <div className="preloader-bottom">
        <span>LOADING THE GOOD STUFF</span>
        <span className="preloader-count">{String(count).padStart(3, '0')}</span>
      </div>
      <div className="preloader-bar" aria-hidden="true">
        <span style={{ transform: `scaleX(${count / 100})` }} />
      </div>
    </div>
  );
}
