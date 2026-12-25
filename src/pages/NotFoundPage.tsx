import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkle } from '../components/ui/Icons';

const links = [
  { no: '01', label: 'Work', to: '/work', desc: 'Case studies with the product films and the numbers.' },
  { no: '02', label: 'Services', to: '/services', desc: 'Five capabilities, one senior team, one growth engine.' },
  { no: '03', label: 'Insights', to: '/insights', desc: 'Playbooks on creative, media, CRO and brand building.' },
  { no: '04', label: 'Pricing', to: '/pricing', desc: 'Clear scopes for launch, scale and market leaders.' },
];

export function NotFoundPage() {
  return (
    <section className="notfound" data-scene aria-labelledby="notfound-title">
      <div className="notfound-mesh" aria-hidden="true" />
      <div className="container notfound-inner">
        <span className="eyebrow light">
          <span className="eyebrow-line" />
          ERROR 404 — PAGE NOT FOUND
        </span>

        <div className="notfound-code" aria-hidden="true">
          <span>4</span>
          <span className="notfound-star">
            <Sparkle />
          </span>
          <span>4</span>
        </div>

        <h1 id="notfound-title" className="notfound-title">
          LOST IN <em>the feed.</em>
        </h1>
        <p className="notfound-text">
          The page you’re looking for has moved, been renamed, or never existed. The good news: the work, the thinking
          and the good stuff are all one click away.
        </p>

        <div className="notfound-actions">
          <Link className="btn btn-primary btn-lg" to="/">
            Back to home
            <ArrowUpRight />
          </Link>
          <Link className="btn btn-ghost-light btn-lg" to="/work">
            Explore the work
            <ArrowUpRight />
          </Link>
        </div>
      </div>

      <div className="container">
        <div className="notfound-grid">
          {links.map((link) => (
            <Link key={link.to} to={link.to} className="notfound-card">
              <span className="notfound-card-no">{link.no}</span>
              <span className="notfound-card-label">{link.label}</span>
              <span className="notfound-card-desc">{link.desc}</span>
              <ArrowUpRight />
            </Link>
          ))}
        </div>
      </div>
      <div className="notfound-fade" aria-hidden="true" />
    </section>
  );
}
