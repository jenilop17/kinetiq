import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { useLenis } from './hooks/useLenis';
import { Preloader } from './components/Preloader';
import { SceneCanvas } from './components/SceneCanvas';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { PricingPage } from './pages/PricingPage';
import { InsightsPage } from './pages/InsightsPage';
import { ArticlePage } from './pages/ArticlePage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { NotFoundPage } from './pages/NotFoundPage';

const INTRO_KEY = 'kinetiq:intro-seen';

function shouldPlayIntro(isHome: boolean) {
  try {
    if (!isHome) return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    if (window.location.hash) return false;
    if (window.sessionStorage.getItem(INTRO_KEY)) return false;
    return true;
  } catch {
    return false;
  }
}

/** Only keeps the WebGL canvas rendering while a 3D-backed section is on screen. */
function useSceneActive(pathname: string) {
  const [active, setActive] = useState(true);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const els = document.querySelectorAll<HTMLElement>('#hero, #engine, #contact, [data-scene]');
      let visible = false;
      els.forEach((el) => {
        if (visible) return;
        const rect = el.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < vh) visible = true;
      });
      setActive((prev) => (prev === visible ? prev : visible));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    // Re-evaluate after the route's DOM has committed.
    const first = requestAnimationFrame(update);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  return active;
}

export default function App() {
  const location = useLocation();
  const [showPreloader, setShowPreloader] = useState<boolean>(() => shouldPlayIntro(location.pathname === '/'));
  const [introDone, setIntroDone] = useState<boolean>(() => !shouldPlayIntro(location.pathname === '/'));
  const sceneActive = useSceneActive(location.pathname);

  useLenis();

  useEffect(() => {
    if (!showPreloader) return;
    const reveal = window.setTimeout(() => {
      setIntroDone(true);
      try {
        window.sessionStorage.setItem(INTRO_KEY, '1');
      } catch {
        /* ignore */
      }
    }, 1350);
    const unmount = window.setTimeout(() => setShowPreloader(false), 1980);
    return () => {
      window.clearTimeout(reveal);
      window.clearTimeout(unmount);
    };
  }, [showPreloader]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {showPreloader && <Preloader exiting={introDone} />}

      <SceneCanvas active={sceneActive} />

      <Navbar />

      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage ready={introDone} />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:id" element={<CaseStudyPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/insights/:slug" element={<ArticlePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<LegalPage kind="privacy" />} />
          <Route path="/terms" element={<LegalPage kind="terms" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />

      <div className="grain" aria-hidden="true" />
    </>
  );
}
