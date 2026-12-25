import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navLinks } from '../data/content';
import { site } from '../config';
import { scrollToTop } from '../lib/scroll';
import { useScrollLock } from '../hooks/useScrollLock';
import { useLead } from '../lead/LeadProvider';
import { ArrowUpRight, CloseIcon, MenuIcon, Sparkle, StarMark } from './ui/Icons';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { openLead } = useLead();
  const isHome = location.pathname === '/';
  useScrollLock(menuOpen);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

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
  }, [location.pathname]);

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

  const handleLogo = useCallback(
    (e: MouseEvent<HTMLAnchorElement>) => {
      const wasOpen = menuOpen;
      setMenuOpen(false);
      if (isHome) {
        e.preventDefault();
        window.setTimeout(scrollToTop, wasOpen ? 90 : 0);
      }
    },
    [isHome, menuOpen],
  );

  const handleBook = () => {
    setMenuOpen(false);
    window.setTimeout(() => openLead({ source: 'nav' }), menuOpen ? 90 : 0);
  };

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
      <div className="nav-progress" ref={progressRef} aria-hidden="true" />

      <div className="nav-inner">
        <Link className="logo" to="/" aria-label={`${site.name} — home`} onClick={handleLogo}>
          <StarMark className="logo-mark" />
          <span className="logo-word">{site.name}</span>
          <span className="logo-reg">®</span>
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink key={link.href} to={link.href} end={link.href === '/'}>
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          {site.bookingUrl ? (
            <a
              className="btn btn-primary btn-sm nav-cta"
              href={site.bookingUrl}
              target="_blank"
              rel="noreferrer noopener"
            >
              <span>Book a call</span>
              <ArrowUpRight />
            </a>
          ) : (
            <button type="button" className="btn btn-primary btn-sm nav-cta" onClick={handleBook}>
              <span>Book a call</span>
              <ArrowUpRight />
            </button>
          )}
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
              <NavLink key={link.href} to={link.href} onClick={() => setMenuOpen(false)} style={{ '--i': i } as CSSProperties}>
                <span className="mobile-menu-num">0{i + 1}</span>
                <span className="mobile-menu-label">{link.label}</span>
                <ArrowUpRight />
              </NavLink>
            ))}
          </nav>

          <div className="mobile-menu-foot">
            {site.bookingUrl ? (
              <a
                className="btn btn-primary btn-lg"
                href={site.bookingUrl}
                target="_blank"
                rel="noreferrer noopener"
                onClick={() => setMenuOpen(false)}
              >
                Book a growth call <Sparkle />
              </a>
            ) : (
              <button type="button" className="btn btn-primary btn-lg" onClick={handleBook}>
                Book a growth call <Sparkle />
              </button>
            )}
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
