import { clientLogos } from '../data/content';

export function LogoMarquee() {
  return (
    <section className="logo-strip" aria-label="Selected clients">
      <div className="container logo-strip-head">
        <span className="logo-strip-label">TRUSTED BY ICONIC BRANDS</span>
        <span className="logo-strip-note">Some of the teams we’ve helped make history with</span>
      </div>
      <div className="marquee" role="presentation">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div className="marquee-group" key={copy} aria-hidden={copy === 1}>
              {clientLogos.map((logo) => (
                <span key={`${copy}-${logo.name}`} className={`client-logo client-logo--${logo.style}`}>
                  {logo.name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
