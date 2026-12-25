import { Link } from 'react-router-dom';
import { privacySections, privacyUpdated, termsSections, termsUpdated } from '../data/legal';
import { site } from '../config';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { ArrowUpRight } from '../components/ui/Icons';

const slug = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export function LegalPage({ kind }: { kind: 'privacy' | 'terms' }) {
  const isPrivacy = kind === 'privacy';
  const sections = isPrivacy ? privacySections : termsSections;
  const updated = isPrivacy ? privacyUpdated : termsUpdated;
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Use';

  return (
    <>
      <PageHero
        variant="compact"
        eyebrow={`LEGAL — LAST UPDATED ${updated.toUpperCase()}`}
        title={
          isPrivacy ? (
            <>
              PRIVACY <em>policy.</em>
            </>
          ) : (
            <>
              TERMS OF <em>use.</em>
            </>
          )
        }
        lede={
          isPrivacy
            ? 'What we collect when you use this site or send an enquiry, why we collect it, and the choices you have.'
            : 'The ground rules for using this website, our content and anything you send us through it.'
        }
        crumbs={[{ label: 'Home', to: '/' }, { label: title }]}
        meta={[
          { label: 'Last updated', value: updated },
          { label: 'Questions?', value: site.email },
        ]}
      />

      <section className="legal-section page-section" aria-labelledby="legal-content-title">
        <div className="container legal-grid">
          <aside className="legal-toc" aria-label="On this page">
            <span className="legal-toc-label">ON THIS PAGE</span>
            <nav>
              {sections.map((section) => (
                <a key={section.heading} href={`#${slug(section.heading)}`}>
                  {section.heading}
                </a>
              ))}
            </nav>
            <div className="legal-switch">
              {isPrivacy ? (
                <Link to="/terms">
                  Read our Terms of Use <ArrowUpRight />
                </Link>
              ) : (
                <Link to="/privacy">
                  Read our Privacy Policy <ArrowUpRight />
                </Link>
              )}
            </div>
          </aside>

          <div className="legal-content">
            <h2 id="legal-content-title" className="sr-only">
              {title}
            </h2>
            <div className="legal-notice" role="note">
              <strong>Template notice:</strong> this document is a starting point for a demonstration site. Replace{' '}
              {site.legalName}, {site.email} and the service-provider details, then have a qualified lawyer review it
              against the laws that apply to your business before you publish.
            </div>

            {sections.map((section) => (
              <Reveal key={section.heading} className="legal-block" y={18}>
                <h3 id={slug(section.heading)}>{section.heading}</h3>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </Reveal>
            ))}

            <div className="legal-foot">
              <p>
                Questions about this policy? Email{' '}
                <a href={`mailto:${site.email}`}>{site.email}</a> and a human will reply.
              </p>
              <Link className="btn btn-ghost-light" to="/contact">
                Contact us
                <ArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
