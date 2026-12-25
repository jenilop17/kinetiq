import { useEffect } from 'react';
import { lockScroll, unlockScroll } from '../lib/scroll';

/** Locks page scrolling (including Lenis) while `locked` is true. Reference-counted, so nested modals are safe. */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    lockScroll();
    return () => unlockScroll();
  }, [locked]);
}
