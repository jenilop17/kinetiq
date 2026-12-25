import { aboutParagraphs, engagementSteps, milestones, team, values } from '../data/company';
import { site } from '../config';
import { useLead } from '../lead/LeadProvider';
import { PageHero } from '../components/ui/PageHero';
import { StatsBand } from '../components/StatsBand';
import { LogoMarquee } from '../components/LogoMarquee';
import { CtaBand } from '../components/CtaBand';
import { Reveal } from '../components/ui/Reveal';
import { ArrowUpRight, Sparkle, StarMark } from '../components/ui/Icons';
import { Link } from 'react-router-dom';

export function AboutPage() {
  const { openLead } = useLead();

  return (
    <>
      <PageHero
        eyebrow={`ABOUT KINETIQ — EST. ${site.founded}`}
        title={
          <>
            SMALL TEAM. <em>Loud results.</em>
          </>
        }
        lede="We’re a deliberately small, deliberately senior creative growth studio for ambitious consumer brands. One team where positioning, storytelling, design, media and web answer to the same number."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
        tags={['Strategy', 'Creative', 'Performance', 'Web', 'Lifecycle']}
        meta={[
          { label: 'Founded', value: `${site.founded}, London` },
          { label: 'Team', value: 'London · New York · Everywhere' },
          { label: 'Partners', value: '120+ ambitious brands' },
        ]}
        actions={
          <>
            <button type="button" className="btn btn-primary btn-lg" onClick={() => openLead({ source: 'about-hero' })}>
              Meet your growth team
              <ArrowUpRight />
            </button>
            <Link className="btn btn-ghost-light btn-lg" to="/work">
              See the work
              <ArrowUpRight />
            </Link>
          </>
        }
      />

      <section className="about-story page-section" aria-labelledby="about-story-title">
        <div className="container about-story-grid">
          <Reveal className="about-story-left">
            <span className="eyebrow light">
              <span className="eyebrow-line" />
              WHY WE EXIST
            </span>
            <h2 id="about-story-title" className="page-h2">
              THE STUDIO WE ALWAYS WANTED TO <em>hire.</em>
            </h2>
            <div className="about-story-badge">
              <StarMark />
              <div>
                <strong>Senior only. No hand-offs.</strong>
                <span>The people in the pitch are the people doing the work.</span>
              </div>
            </div>
          </Reveal>

          <div className="about-story-right">
            <Reveal className="about-story-copy">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </Reveal>

            <Reveal className="about-milestones" delay={100}>
              <span className="about-block-label">THE SHORT VERSION</span>
              <ol className="milestones">
                {milestones.map((item) => (
                  <li key={item.year} className="milestone">
                    <span className="milestone-year">{item.year}</span>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="about-values page-section" aria-labelledby="about-values-title">
        <div className="container">
          <div className="page-section-head">
            <Reveal>
              <span className="eyebrow light">
                <span className="eyebrow-line" />
                WHAT WE BELIEVE
              </span>
              <h2 id="about-values-title" className="page-h2">
                HOUSE <em>rules.</em>
              </h2>
            </Reveal>
            <Reveal delay={110} className="page-section-note">
              <p>Four principles that shape every brief, every review and every decision we make on your behalf.</p>
            </Reveal>
          </div>

          <div className="values-grid">
            {values.map((value, i) => (
              <Reveal key={value.no} className="value-card" delay={i * 80} y={30}>
                <span className="value-no">{value.no}</span>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-body">{value.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StatsBand />

      <section className="about-team page-section" aria-labelledby="about-team-title">
        <div className="container">
          <div className="page-section-head">
            <Reveal>
              <span className="eyebrow light">
                <span className="eyebrow-line" />
                THE PEOPLE
              </span>
              <h2 id="about-team-title" className="page-h2">
                SENIOR BY <em>default.</em>
              </h2>
            </Reveal>
            <Reveal delay={110} className="page-section-note">
              <p>
                No junior pods. No telephone game. You work directly with the strategists, creatives, media buyers and
                builders who have done it before — and who are accountable for the outcome.
              </p>
            </Reveal>
          </div>

          <div className="team-grid">
            {team.map((member, i) => (
              <Reveal key={member.name} className={`team-card team-card--${member.tint}`} delay={(i % 3) * 90} y={34}>
                <div className="team-avatar" aria-hidden="true">
                  <span className="team-avatar-ring" />
                  <span className="team-initials">{member.initials}</span>
                </div>
                <div className="team-meta">
                  <h3>{member.name}</h3>
                  <span>{member.role}</span>
                  <p>{member.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="about-how page-section" aria-labelledby="about-how-title">
        <div className="container">
          <div className="page-section-head">
            <Reveal>
              <span className="eyebrow light">
                <span className="eyebrow-line" />
                HOW WE WORK
              </span>
              <h2 id="about-how-title" className="page-h2">
                FROM FIRST CALL TO <em>compounding.</em>
              </h2>
            </Reveal>
            <Reveal delay={110} className="page-section-note">
              <p>No 40-page decks. No mystery metrics. A tight weekly rhythm that turns strategy into shipped work fast.</p>
            </Reveal>
          </div>

          <ol className="how-steps">
            {engagementSteps.map((step, i) => (
              <Reveal key={step.no} as="li" className="how-step" delay={i * 80} y={26}>
                <div className="how-step-top">
                  <span className="how-step-no">{step.no}</span>
                  <span className="how-step-duration">
                    <Sparkle /> {step.duration}
                  </span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <LogoMarquee />

      <CtaBand source="about-page" />
    </>
  );
}
