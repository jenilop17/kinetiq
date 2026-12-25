import { useMemo, useState } from 'react';
import { postCategories, posts } from '../data/insights';
import { PageHero } from '../components/ui/PageHero';
import { PostCard } from '../components/PostCard';
import { CtaBand } from '../components/CtaBand';
import { Reveal } from '../components/ui/Reveal';
import { Sparkle } from '../components/ui/Icons';

export function InsightsPage() {
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    if (category === 'All') return posts;
    return posts.filter((post) => post.category === category);
  }, [category]);

  const [featured, ...rest] = filtered;

  return (
    <>
      <PageHero
        eyebrow="INSIGHTS — GROWTH NOTES"
        title={
          <>
            GROWTH NOTES. <em>No fluff.</em>
          </>
        }
        lede="Practical playbooks from the people running the accounts, writing the briefs and shipping the pages. What we’re testing, what’s working, and what we’d do differently."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Insights' }]}
        tags={['Strategy', 'Performance', 'CRO & Web', 'Brand', 'Social & Creators']}
        meta={[
          { label: 'Published', value: 'Every other Thursday' },
          { label: 'Written by', value: 'The senior team, not a ghostwriter' },
          { label: 'Reading time', value: '6–8 minutes, zero filler' },
        ]}
      />

      <section className="insights-index page-section" aria-labelledby="insights-latest">
        <div className="container">
          <div className="insights-bar">
            <div>
              <span className="eyebrow light">
                <span className="eyebrow-line" />
                THE JOURNAL
              </span>
              <h2 id="insights-latest" className="page-h2">
                LATEST <em>thinking.</em>
              </h2>
            </div>
            <div className="filter-bar filter-bar--insights" role="group" aria-label="Filter articles by category">
              {postCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-chip ${category === cat ? 'is-active' : ''}`}
                  aria-pressed={category === cat}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {featured ? (
            <div className="posts-wrap" key={category}>
              <PostCard post={featured} featured delay={0} />
              {rest.length > 0 && (
                <div className="posts-grid">
                  {rest.map((post, i) => (
                    <PostCard key={post.slug} post={post} delay={(i % 3) * 90} />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="work-empty">
              <p>Nothing filed under “{category}” yet. New notes land every other Thursday.</p>
              <button type="button" className="btn btn-ghost-light" onClick={() => setCategory('All')}>
                Show all insights
              </button>
            </div>
          )}

          <Reveal className="insights-note" delay={80}>
            <Sparkle />
            <p>
              Want these in your inbox — plus the teardown we’d run on your brand? Book a growth call and we’ll send the
              good stuff afterwards.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        source="insights-page"
        eyebrow="WANT THIS APPLIED TO YOUR BRAND?"
        title={
          <>
            READING IS GOOD. <em>Doing is better.</em>
          </>
        }
        body="Bring your funnel, your creative and your numbers to a 30-minute growth call. We’ll show you where the biggest opportunities are hiding — and what we’d do first."
      />
    </>
  );
}
