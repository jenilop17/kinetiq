import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { applyRouteSeo } from '../lib/seo';
import { captureAttribution } from '../lib/attribution';
import { jumpToTop, scrollToSection } from '../lib/scroll';

/**
 * Handles everything that should happen when the route changes:
 *  - sync document title / meta / canonical tags
 *  - start new pages at the top
 *  - smooth-scroll to `#hash` targets once the destination page has rendered
 */
export function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    captureAttribution();
  }, []);

  useEffect(() => {
    applyRouteSeo(location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    const id = decodeURIComponent(location.hash.replace(/^#/, ''));
    let cancelled = false;
    let attempts = 0;
    let timer = window.setTimeout(() => {}, 0);
    let frame = 0;

    if (!id) {
      jumpToTop();
      return () => {
        cancelled = true;
      };
    }

    jumpToTop();

    const attempt = () => {
      if (cancelled) return;
      if (document.getElementById(id)) {
        scrollToSection(id);
        return;
      }
      attempts += 1;
      if (attempts < 32) timer = window.setTimeout(attempt, 55);
    };

    // Wait two frames so the destination route has committed and laid out.
    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(attempt);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [location.key, location.pathname, location.hash]);

  return null;
}
