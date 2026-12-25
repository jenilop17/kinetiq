import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { formatPostDate, posts, type PostBlock } from '../data/insights';
import { absoluteUrl } from '../config';
import { useLead } from '../lead/LeadProvider';
import { PageHero } from '../components/ui/PageHero';
import { EditorialArt } from '../components/EditorialArt';
import { PostCard } from '../components/PostCard';
import { CtaBand } from '../components/CtaBand';
import { Reveal } from '../components/ui/Reveal';
import { ArrowUpRight, CheckIcon, CopyIcon, MailIcon, Sparkle } from '../components/ui/Icons';
import { NotFoundPage } from './NotFoundPage';

function headingId(text: string) {
  return `section-${text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')}`;
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

function Block({ block }: { block: PostBlock }) {
  if (block.type === 'p') return <p className="article-p">{block.text}</p>;
  if (block.type === 'h2') {
    return (
      <h2 id={headingId(block.text)} className="article-h2">
        <span aria-hidden="true">—</span> {block.text}
      </h2>
    );
  }
  if (block.type === 'list') {
    return (
      <ul className="article-list">
        {block.items.map((item) => (
          <li key={item}>
            <span aria-hidden="true">
              <CheckIcon />
            </span>
            <p>{item}</p>
          </li>
        ))}
      </ul>
    );
  }
  if (block.type === 'quote') {
    return (
      <blockquote className="article-quote">
        <span className="article-quote-mark" aria-hidden="true">
          “
        </span>
        <p>{block.text}</p>
        {block.cite && <cite>{block.cite}</cite>}
      </blockquote>
    );
  }
  return (
    <div className="article-stats">
      {block.items.map((item) => (
        <div key={item.label}>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}

export function ArticlePage() {
  const { slug } = useParams();
  const { openLead } = useLead();
  const post = posts.find((p) => p.slug === slug);
  const [copied, setCopied] = useState(false);

  if (!post) return <NotFoundPage />;

  const url = absoluteUrl(`/insights/${post.slug}`);
  const related = posts.filter((p) => p.slug !== post.slug).sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category)).slice(0, 3);
  const tweet = `https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(url)}`;
  const linkedin = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

  const handleCopy = async () => {
    const ok = await copyText(url);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <>
      <article className="article-page">
        <PageHero
          variant="compact"
          eyebrow={`${post.category.toUpperCase()} — ${post.readTime.toUpperCase()}`}
          title={post.title}
          lede={post.excerpt}
          crumbs={[{ label: 'Home', to: '/' }, { label: 'Insights', to: '/insights' }, { label: post.category }]}
          footer={
            <div className="article-byline">
              <span className="article-avatar" aria-hidden="true">
                {post.initials}
              </span>
              <div>
                <strong>{post.author}</strong>
                <span>{post.role}</span>
              </div>
              <span className="article-byline-sep" aria-hidden="true" />
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span>{post.readTime}</span>
            </div>
          }
        />

        <div className="article-body page-section">
          <div className="container">
            <Reveal className="article-cover">
              <EditorialArt variant={post.art} />
            </Reveal>

            <div className="article-layout">
              <div className="article-main">
                {post.body.map((block, i) => (
                  <Block key={i} block={block} />
                ))}

                <div className="article-end">
                  <div className="article-end-card">
                    <span className="eyebrow light">
                      <span className="eyebrow-line" />
                      WANT THIS FOR YOUR BRAND?
                    </span>
                    <h3>
                      Let’s find your <em>unfair advantage.</em>
                    </h3>
                    <p>
                      Bring your funnel and your numbers to a free 30-minute growth call. We’ll show you the three
                      biggest opportunities we see — and what we’d test first.
                    </p>
                    <button
                      type="button"
                      className="btn btn-primary btn-lg"
                      onClick={() => openLead({ source: `insight:${post.slug}` })}
                    >
                      Book your growth call
                      <ArrowUpRight />
                    </button>
                  </div>
                </div>

                <div className="article-author">
                  <span className="article-avatar article-avatar--lg" aria-hidden="true">
                    {post.initials}
                  </span>
                  <div>
                    <span className="article-author-label">WRITTEN BY</span>
                    <strong>{post.author}</strong>
                    <span className="article-author-role">{post.role}, KINETIQ</span>
                    <p>
                      Part of the senior team at KINETIQ — strategists, creatives, media buyers and builders who spend
                      every week shipping work and measuring what it does to the number.
                    </p>
                  </div>
                </div>
              </div>

              <aside className="article-aside" aria-label="Share this article">
                <div className="article-share">
                  <span className="article-share-label">SHARE</span>
                  <button type="button" className="article-share-btn" onClick={handleCopy} aria-label="Copy link to this article">
                    {copied ? <CheckIcon /> : <CopyIcon />}
                    <span>{copied ? 'Copied' : 'Copy link'}</span>
                  </button>
                  <a className="article-share-btn" href={tweet} target="_blank" rel="noreferrer noopener">
                    <span className="article-share-x" aria-hidden="true">
                      X
                    </span>
                    <span>Post on X</span>
                  </a>
                  <a className="article-share-btn" href={linkedin} target="_blank" rel="noreferrer noopener">
                    <span className="article-share-in" aria-hidden="true">
                      in
                    </span>
                    <span>LinkedIn</span>
                  </a>
                  <a className="article-share-btn" href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(`Thought you’d like this: ${url}`)}`}>
                    <MailIcon />
                    <span>Email</span>
                  </a>
                  <Link className="article-share-back" to="/insights">
                    ← All insights
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </article>

      <section className="article-related page-section" aria-labelledby="related-title">
        <div className="container">
          <div className="page-section-head">
            <Reveal>
              <span className="eyebrow light">
                <span className="eyebrow-line" />
                KEEP READING
              </span>
              <h2 id="related-title" className="page-h2">
                MORE <em>growth notes.</em>
              </h2>
            </Reveal>
            <Reveal delay={110} className="page-section-note">
              <p>
                <Sparkle /> Hand-picked from the journal — the next most useful things to read after this one.
              </p>
            </Reveal>
          </div>

          <div className="posts-grid posts-grid--related">
            {related.map((p, i) => (
              <PostCard key={p.slug} post={p} delay={i * 90} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand source={`insight-footer:${post.slug}`} />
    </>
  );
}
