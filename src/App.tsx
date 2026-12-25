import { useCallback, useEffect, useState } from 'react';
import type { LeadContext } from './config';
import { useLenis } from './hooks/useLenis';
import { Preloader } from './components/Preloader';
import { SceneCanvas } from './components/SceneCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LogoMarquee } from './components/LogoMarquee';
import { EngineSection } from './components/EngineSection';
import { WorkSection } from './components/WorkSection';
import { StatsBand } from './components/StatsBand';
import { ServicesSection } from './components/ServicesSection';
import { Testimonials } from './components/Testimonials';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';
import { LeadModal } from './components/LeadModal';

const INTRO_KEY = 'kinetiq:intro-seen';

function shouldPlayIntro() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    if (window.location.hash) return false;
    if (window.sessionStorage.getItem(INTRO_KEY)) return false;
    return true;
  } catch {
    return false;
  }
}

/** Only keeps the WebGL canvas rendering while a 3D-backed section is on screen. */
function useSceneActive() {
  const [active, setActive] = useState(true);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      let visible = false;
      for (const id of ['hero', 'engine', 'contact']) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < vh) {
          visible = true;
          break;
        }
      }
      setActive((prev) => (prev === visible ? prev : visible));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return active;
}

export default function App() {
  const [showPreloader, setShowPreloader] = useState<boolean>(shouldPlayIntro);
  const [introDone, setIntroDone] = useState<boolean>(() => !shouldPlayIntro());
  const [leadOpen, setLeadOpen] = useState(false);
  const [leadContext, setLeadContext] = useState<LeadContext | null>(null);
  const sceneActive = useSceneActive();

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

  const openLead = useCallback((context?: LeadContext) => {
    setLeadContext(context ?? { source: 'website' });
    setLeadOpen(true);
  }, []);

  const closeLead = useCallback(() => setLeadOpen(false), []);

  const bookHero = useCallback(() => openLead({ source: 'hero' }), [openLead]);
  const bookNav = useCallback(() => openLead({ source: 'nav' }), [openLead]);
  const bookEngine = useCallback(() => openLead({ source: 'engine' }), [openLead]);
  const bookCta = useCallback(() => openLead({ source: 'cta' }), [openLead]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {showPreloader && <Preloader exiting={introDone} />}

      <SceneCanvas active={sceneActive} />

      <Navbar onBook={bookNav} />

      <main id="main" tabIndex={-1}>
        <Hero ready={introDone} onBook={bookHero} />
        <LogoMarquee />
        <EngineSection onBook={bookEngine} />
        <WorkSection onBook={openLead} />
        <StatsBand />
        <ServicesSection onBook={openLead} />
        <Testimonials />
        <PricingSection onBook={openLead} />
        <FaqSection onBook={openLead} />
        <CtaSection onBook={bookCta} />
      </main>

      <Footer />

      {leadOpen && <LeadModal context={leadContext} onClose={closeLead} />}

      <div className="grain" aria-hidden="true" />
    </>
  );
}
