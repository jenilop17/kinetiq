import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { navLinks } from '../data/content';
import { site } from '../config';
import { scrollToSection, scrollToTop } from '../lib/scroll';
import { useScrollLock } from '../hooks/useScrollLock';
import { ArrowUpRight, CloseIcon, MenuIcon, Sparkle, StarMark } from './ui/Icons';

type NavbarProps = {
  onBook: () => void;
};

export function Navbar({ onBook }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  useScrollLock(menuOpen);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, y / max) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;
      setScrolled((prev) => {
        const next = y > 32;
        return prev === next ? prev : next;
      });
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

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 980) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const handleNav = useCallback(
    (e: MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const id = href.replace('#', '');
      const wasOpen = menuOpen;
      setMenuOpen(false);
      if (wasOpen) {
        window.setTimeout(() => scrollToSection(id), 90);
      } else {
        scrollToSection(id);
      }
    },
    [menuOpen],
  );

  const handleBook = () => {
    setMenuOpen(false);
    if (menuOpen) {
      window.setTimeout(onBook, 90);
    } else {
      onBook();
    }
  };

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
      <div className="nav-progress" ref={progressRef} aria-hidden="true" />

      <div className="nav-inner">
        <a
          className="logo"
          href="#top"
          aria-label="KINETIQ — back to top"
          onClick={(e) => {
            e.preventDefault();
            const wasOpen = menuOpen;
            setMenuOpen(false);
            window.setTimeout(scrollToTop, wasOpen ? 90 : 0);
          }}
        >
          <StarMark className="logo-mark" />
          <span className="logo-word">{site.name}</span>
          <span className="logo-reg">®</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={(e) => handleNav(e, link.href)}>
              <span>{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button type="button" className="btn btn-primary btn-sm nav-cta" onClick={handleBook}>
            <span>Book a call</span>
            <ArrowUpRight />
          </button>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu" id="mobile-menu">
          <nav className="mobile-menu-links" aria-label="Mobile">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                style={{ '--i': i } as CSSProperties}
              >
                <span className="mobile-menu-num">0{i + 1}</span>
                <span className="mobile-menu-label">{link.label}</span>
                <ArrowUpRight />
              </a>
            ))}
          </nav>

          <div className="mobile-menu-foot">
            <button type="button" className="btn btn-primary btn-lg" onClick={handleBook}>
              Book a growth call <Sparkle />
            </button>
            <div className="mobile-menu-meta">
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <span>{site.availability}</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
