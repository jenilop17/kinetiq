import type { MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { site } from '../config';
import { services } from '../data/content';
import { scrollToTop } from '../lib/scroll';
import { ArrowUp, ArrowUpRight, StarMark } from './ui/Icons';

const exploreLinks = [
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'Growth Engine', to: '/#engine' },
  { label: 'About', to: '/about' },
  { label: 'Insights', to: '/insights' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  const handleLogo = (e: MouseEvent<HTMLAnchorElement>) => {
    if (isHome) {
      e.preventDefault();
      scrollToTop();
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link className="logo logo--footer" to="/" aria-label={`${site.name} — home`} onClick={handleLogo}>
              <StarMark className="logo-mark" />
              <span className="logo-word">{site.name}</span>
              <span className="logo-reg">®</span>
            </Link>
            <p className="footer-tagline">We make brands impossible to ignore.</p>
            <a className="footer-mail" href={`mailto:${site.email}`}>
              {site.email}
              <ArrowUpRight />
            </a>
            <span className="footer-loc">{site.locations}</span>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            {exploreLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="footer-col">
            <h4>Capabilities</h4>
            {services.map((service) => (
              <Link key={service.no} to={`/services#service-${service.no}`}>
                {service.title}
              </Link>
            ))}
          </div>

          <div className="footer-col">
            <h4>Follow the noise</h4>
            {site.socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer noopener">
                {social.label}
                <ArrowUpRight />
              </a>
            ))}
            <Link to="/contact">Start a project</Link>
          </div>
        </div>

        <div className="footer-mega" aria-hidden="true">
          <span>{site.name}</span>
          <StarMark />
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </span>
          <span className="footer-bottom-mid">Made with obsession. Powered by caffeine.</span>
          <div className="footer-bottom-right">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <button type="button" className="footer-top-btn" onClick={scrollToTop}>
              Back to top
              <ArrowUp />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
