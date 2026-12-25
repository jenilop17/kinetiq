import { useEffect } from 'react';
import Lenis from 'lenis';
import { prefersReducedMotion, registerLenis } from '../lib/scroll';

/** Silky inertial scrolling. Automatically disabled for visitors who prefer reduced motion. */
export function useLenis() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (typeof window === 'undefined') return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    registerLenis(lenis);
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      registerLenis(null);
      lenis.destroy();
    };
  }, []);
}
