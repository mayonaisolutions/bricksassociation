import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BLOG_ROADMAP, BLOG_ROADMAP_GROUPS, PUBLISHED_POSTS } from '../data/blogs';
import { setPageSeo } from '../utils/seo';

export const Blogs: React.FC = () => {
  const [selectedGroup, setSelectedGroup] = useState<string>('All Topics');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    setPageSeo({
      title: 'Fly Ash Bricks Blog & Guides | TNFAPMFRA',
      description:
        'Explore expert guides from TNFAPMFRA on fly ash bricks, raw materials, 7-step manufacturing, IS 12894 & IS 16720 standards, and Tamil Nadu construction.',
      path: '/blogs'
    });
  }, []);

  const filteredRoadmap = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return BLOG_ROADMAP.filter((item) => {
      const matchesGroup = selectedGroup === 'All Topics' || item.group === selectedGroup;
      if (!matchesGroup) return false;
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.primaryKeyword.toLowerCase().includes(query) ||
        item.lsiKeywords.toLowerCase().includes(query) ||
        item.code.toLowerCase().includes(query)
      );
    });
  }, [selectedGroup, searchQuery]);

  const featuredPost = PUBLISHED_POSTS[0];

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
        {/* Featured Published Article */}
        {featuredPost && (
          <section className="blogs-featured-section" aria-label="Featured Article">
            <div className="blogs-section-header">
              <span className="blogs-section-kicker">Featured Guide</span>
              <h2>Latest Published Article</h2>
            </div>

            <article className="featured-blog-card">
              <div className="featured-blog-visual">
                <img
                  src={`${process.env.PUBLIC_URL}${featuredPost.coverImage}`}
                  alt={featuredPost.title}
                  className="featured-blog-img"
                />
                <span className="featured-blog-pill">Published • Cluster {featuredPost.clusterCode}</span>
              </div>

              <div className="featured-blog-body">
                <div className="featured-blog-meta">
                  <span>{featuredPost.pillar}</span>
                  <span>•</span>
                  <span>{featuredPost.readTime}</span>
                  <span>•</span>
                  <span>Updated {featuredPost.publishedDate}</span>
                </div>
                <h3>
                  <Link to={`/blogs/${featuredPost.slug}`}>{featuredPost.title}</Link>
                </h3>
                <p className="featured-blog-excerpt">{featuredPost.excerpt}</p>

                <div className="featured-blog-tags">
                  {featuredPost.lsiKeywords.map((kw) => (
                    <span key={kw} className="blog-tag-chip">
                      {kw}
                    </span>
                  ))}
                </div>

                <div className="featured-blog-actions">
                  <Link to={`/blogs/${featuredPost.slug}`} className="btn-primary">
                    Read Full Article
                  </Link>
                  <Link to="/members" className="blog-secondary-link">
                    Browse Association Members →
                  </Link>
                </div>
              </div>
            </article>
          </section>
        )}

        {/* Complete Content Roadmap from Blog Titles Sheet */}
        <section className="blogs-roadmap-section" aria-label="Blog Topic Directory">
          <div className="blogs-section-header">
            <span className="blogs-section-kicker">Editorial Series</span>
            <h2>Fly Ash Industry Knowledge Directory</h2>
            <p className="blogs-section-sub">
              Explore our structured series of foundational guides, manufacturing pillars, sustainability topics, and Tamil Nadu industry insights.
            </p>
          </div>

          <div className="blogs-filter-bar">
            <div className="blogs-search-wrapper">
              <svg
                className="blogs-search-icon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search blog topics or keywords (e.g. IS standards, curing, Tamil Nadu)..."
                className="blogs-search-input"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="blogs-clear-btn"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  &times;
                </button>
              )}
            </div>

            <div className="blogs-pillar-pills">
              {BLOG_ROADMAP_GROUPS.map((group) => (
                <button
                  key={group}
                  type="button"
                  className={`blogs-pillar-pill ${selectedGroup === group ? 'active' : ''}`}
                  onClick={() => setSelectedGroup(group)}
                >
                  {group}
                </button>
              ))}
            </div>
          </div>

          <div className="blogs-roadmap-grid">
            {filteredRoadmap.map((item) => {
              const isPublished = Boolean(item.slug);
              return (
                <article
                  key={`${item.code}-${item.title}`}
                  className={`roadmap-card ${isPublished ? 'published' : ''}`}
                >
                  <div className="roadmap-card-top">
                    <span className="roadmap-code">{item.code}</span>
                    <span className={`roadmap-status ${isPublished ? 'live' : 'upcoming'}`}>
                      {isPublished ? 'Published' : 'Upcoming'}
                    </span>
                  </div>
                  <p className="roadmap-group-label">{item.group}</p>
                  <h3 className="roadmap-card-title">
                    {isPublished ? (
                      <Link to={`/blogs/${item.slug}`}>{item.title}</Link>
                    ) : (
                      item.title
                    )}
                  </h3>
                  <div className="roadmap-keywords">
                    <strong>Focus:</strong> {item.primaryKeyword}
                  </div>
                  {isPublished && (
                    <Link to={`/blogs/${item.slug}`} className="roadmap-read-link">
                      Read Full Guide →
                    </Link>
                  )}
                </article>
              );
            })}
          </div>

          {filteredRoadmap.length === 0 && (
            <div className="blogs-empty-state">
              <p>No blog topics matched &ldquo;{searchQuery}&rdquo;.</p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedGroup('All Topics');
                }}
              >
                Reset Topic Filters
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
