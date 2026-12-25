import { Link } from 'react-router-dom';
import { formatPostDate, type Post } from '../data/insights';
import { EditorialArt } from './EditorialArt';
import { Reveal } from './ui/Reveal';
import { ArrowUpRight } from './ui/Icons';

type PostCardProps = {
  post: Post;
  featured?: boolean;
  delay?: number;
  className?: string;
};

export function PostCard({ post, featured = false, delay = 0, className = '' }: PostCardProps) {
  const to = `/insights/${post.slug}`;
  return (
    <Reveal
      className={`post-card ${featured ? 'post-card--featured' : ''} ${className}`.trim()}
      delay={delay}
      y={featured ? 36 : 26}
    >
      <Link to={to} className="post-card-link" aria-label={`Read: ${post.title}`}>
        <div className="post-art">
          <EditorialArt variant={post.art} />
          <span className="post-cat">{post.category}</span>
          {featured && <span className="post-featured-tag">EDITOR’S PICK</span>}
        </div>
        <div className="post-body">
          <div className="post-meta">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>
          <h3 className="post-title">{post.title}</h3>
          <p className="post-excerpt">{post.excerpt}</p>
          <div className="post-foot">
            <span className="post-author">
              <span className="post-author-avatar" aria-hidden="true">
                {post.initials}
              </span>
              <span>
                <strong>{post.author}</strong>
                <small>{post.role}</small>
              </span>
            </span>
            <span className="post-read">
              {featured ? 'Read the story' : 'Read'}
              <ArrowUpRight />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
