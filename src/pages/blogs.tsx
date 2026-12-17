import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PUBLISHED_POSTS } from '../data/blogs';
import { setPageSeo } from '../utils/seo';

export const Blogs: React.FC = () => {
  useEffect(() => {
    setPageSeo({
      title: 'Fly Ash Bricks Blog & Guides | TNFAPMFRA',
      description:
        'Explore expert guides from TNFAPMFRA on fly ash bricks, raw materials, 7-step manufacturing, IS 12894 & IS 16720 standards, and Tamil Nadu construction.',
      path: '/blogs'
    });
  }, []);

  return (
    <div className="blogs-page-wrapper">
      {/* Hero Banner */}
      <div className="blogs-hero">
        <div className="blogs-hero-inner">
          <span className="blogs-hero-badge">Knowledge Hub &amp; Guides</span>
          <h1>Fly Ash Bricks Knowledge Hub &amp; Blogs</h1>
          <p className="blogs-hero-text">
            Technical guides, manufacturing insights, Indian Standards, and sustainable construction resources curated by the Tamil Nadu Fly Ash Product Manufacturer Association (TNFAPMFRA).
          </p>
        </div>
      </div>

      <div className="blogs-content-container">
        <section className="blogs-featured-section" aria-label="Published Articles">
          <div className="blogs-section-header">
            <h2>Latest Articles</h2>
          </div>

          {PUBLISHED_POSTS.map((post) => (
            <article key={post.slug} className="featured-blog-card">
              <div className="featured-blog-visual">
                <img
                  src={`${process.env.PUBLIC_URL}${post.coverImage}`}
                  alt={post.title}
                  className="featured-blog-img"
                />
              </div>

              <div className="featured-blog-body">
                <div className="featured-blog-meta">
                  <span>{post.publishedDate}</span>
                </div>
                <h3>
                  <Link to={`/blogs/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="featured-blog-excerpt">{post.excerpt}</p>

                <div className="featured-blog-actions">
                  <Link to={`/blogs/${post.slug}`} className="btn-primary">
                    Read Full Article
                  </Link>
                  <Link to="/members" className="blog-secondary-link">
                    Browse Association Members →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
};
