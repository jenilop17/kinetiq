import type { MouseEvent } from 'react';
import { site } from '../config';
import { navLinks, services } from '../data/content';
import { scrollToSection, scrollToTop } from '../lib/scroll';
import { ArrowUp, ArrowUpRight, StarMark } from './ui/Icons';

const scrollLinks = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
  e.preventDefault();
  scrollToSection(href.replace('#', ''));
};

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a
              className="logo logo--footer"
              href="#top"
              aria-label="KINETIQ — back to top"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
            >
              <StarMark className="logo-mark" />
              <span className="logo-word">{site.name}</span>
              <span className="logo-reg">®</span>
            </a>
            <p className="footer-tagline">We make brands impossible to ignore.</p>
            <a className="footer-mail" href={`mailto:${site.email}`}>
              {site.email}
              <ArrowUpRight />
            </a>
            <span className="footer-loc">{site.locations}</span>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={(e) => scrollLinks(e, link.href)}>
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={(e) => scrollLinks(e, '#contact')}>
              Contact
            </a>
          </div>

          <div className="footer-col">
            <h4>Capabilities</h4>
            {services.map((service) => (
              <a key={service.no} href="#services" onClick={(e) => scrollLinks(e, '#services')}>
                {service.title}
              </a>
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
          </div>
        </div>

        <div className="footer-mega" aria-hidden="true">
          <span>KINETIQ</span>
          <StarMark />
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </span>
          <span className="footer-bottom-mid">Made with obsession. Powered by caffeine.</span>
          <button type="button" className="footer-top-btn" onClick={scrollToTop}>
            Back to top
            <ArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}
