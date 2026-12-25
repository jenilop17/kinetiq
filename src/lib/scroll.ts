import type Lenis from 'lenis';

let lenisInstance: Lenis | null = null;
let lockCount = 0;

const SPIN_MS = 1100;

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function registerLenis(instance: Lenis | null) {
  lenisInstance = instance;
  if (instance && lockCount > 0) instance.stop();
}

function applyLock() {
  const root = document.documentElement;
  root.classList.add('scroll-locked');
  lenisInstance?.stop();
}

function releaseLock() {
  const root = document.documentElement;
  root.classList.remove('scroll-locked');
  lenisInstance?.start();
}

export function lockScroll() {
  lockCount += 1;
  if (lockCount === 1) applyLock();
}

export function unlockScroll() {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) releaseLock();
}

export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  // Measure the target's layout position (offsetTop chain) rather than getBoundingClientRect():
  // reveal animations translate elements before they enter the viewport, which would skew a
  // rect-based target and leave the section sitting a few pixels off once it animates in.
  const margin = parseFloat(window.getComputedStyle(target).scrollMarginTop || '0') || 0;
  let y = 0;
  let node: HTMLElement | null = target;
  while (node) {
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  const top = Math.max(0, y - margin);
  if (lenisInstance) {
    lenisInstance.start();
    lenisInstance.scrollTo(top, { duration: 1.15 });
    return;
  }
  target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
}

export function scrollToTop() {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { duration: 1.1 });
    return;
  }
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

/** Instantly jump to the top — used on route changes so new pages start at the top. */
export function jumpToTop() {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { immediate: true, force: true });
  }
  window.scrollTo(0, 0);
}

/** Add the `is-inview` class the first time an element enters the viewport. */
export function observeReveal(el: Element, once = true): () => void {
  if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
    el.classList.add('is-inview');
    return () => {};
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-inview');
          if (once) observer.unobserve(entry.target);
        } else if (!once) {
          entry.target.classList.remove('is-inview');
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );
  observer.observe(el);
  return () => observer.disconnect();
}

export { SPIN_MS };
