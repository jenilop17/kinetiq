import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/scroll';

type CountUpOptions = {
  value: number;
  decimals?: number;
  duration?: number;
};

function format(value: number, decimals: number) {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/** Counts from 0 → value the first time the returned ref enters the viewport. */
export function useCountUp<T extends HTMLElement>({ value, decimals = 0, duration = 1800 }: CountUpOptions) {
  const ref = useRef<T | null>(null);
  const [display, setDisplay] = useState(() => (prefersReducedMotion() ? format(value, decimals) : format(0, decimals)));
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || started.current) {
      setDisplay(format(value, decimals));
      return;
    }

    let raf = 0;
    let startTime = 0;
    const run = (time: number) => {
      if (!startTime) startTime = time;
      const t = Math.min(1, (time - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      setDisplay(format(value * eased, decimals));
      if (t < 1) raf = requestAnimationFrame(run);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            observer.disconnect();
            raf = requestAnimationFrame(run);
          }
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, decimals, duration]);

  return { ref, display };
}
