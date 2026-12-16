import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PUBLISHED_POSTS } from '../data/blogs';
import { setPageSeo } from '../utils/seo';

export const BlogDetail: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const post = PUBLISHED_POSTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!post) {
      setPageSeo({
        title: 'Blog Not Found | TNFAPMFRA',
        description: 'Explore fly ash brick guides and articles from TNFAPMFRA.',
        path: '/blogs'
      });
      return;
    }

    setPageSeo({
      title: post.metaTitle,
      description: post.metaDescription,
      path: `/blogs/${post.slug}`
    });

    const ldScript = document.createElement('script');
    ldScript.type = 'application/ld+json';
    ldScript.id = 'blog-jsonld';
    ldScript.text = JSON.stringify([
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        description: post.metaDescription,
        image: `https://www.tnfapmfra.com${post.coverImage}`,
        datePublished: post.publishedDate,
        dateModified: post.publishedDate,
        author: {
          '@type': 'Organization',
          name: 'TamilNadu Flyash Product Manufacturer Association',
          url: 'https://www.tnfapmfra.com/'
        },
        publisher: {
          '@type': 'Organization',
          name: 'TamilNadu Flyash Product Manufacturer Association',
          logo: {
            '@type': 'ImageObject',
            url: 'https://www.tnfapmfra.com/tnfapmfra-icon-512.png'
          }
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `https://www.tnfapmfra.com/blogs/${post.slug}`
        }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: post.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer
          }
        }))
      }
    ]);
    document.head.appendChild(ldScript);

    return () => {
      const existing = document.getElementById('blog-jsonld');
      if (existing) existing.remove();
    };
  }, [post]);

  if (!post) {
    return (
      <div className="blogs-page-wrapper">
        <div className="blogs-content-container" style={{ paddingTop: '80px', textAlign: 'center' }}>
          <h1>Article Not Found</h1>
          <p style={{ color: '#475569', marginBottom: '24px' }}>
            The requested blog article is not available yet. Browse our published guides and upcoming topics below.
          </p>
          <Link to="/blogs" className="btn-primary">
            Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-detail-wrapper">
      {/* Top Breadcrumb & Visual Banner (matching uploaded Canva banner design) */}
      <div className="blog-detail-header">
        <div className="blog-detail-header-inner">
          <nav className="blog-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/blogs">Blogs</Link>
            <span>/</span>
            <span>{post.title}</span>
          </nav>

          <div className="blog-banner-card">
            <div className="blog-banner-copy">
              <span className="blog-banner-kicker">{post.bannerKicker}</span>
              <h1 className="blog-banner-title">{post.title}</h1>
              <p className="blog-banner-subtitle">{post.bannerHeadline}</p>
              <div className="blog-banner-meta">
                <span>By TNFAPMFRA</span>
                <span>•</span>
                <span>{post.readTime}</span>
                <span>•</span>
                <span>Published {post.publishedDate}</span>
              </div>
            </div>

            <div className="blog-banner-media">
              <img
                src={`${process.env.PUBLIC_URL}${post.coverImage}`}
                alt="Masonry worker laying fly ash bricks"
                className="blog-banner-img"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Two-Column Article Layout */}
      <div className="blog-article-layout">
        {/* Sticky Outline Sidebar */}
        <aside className="blog-toc-sidebar" aria-label="Article Outline">
          <div className="blog-toc-card">
            <h3>In This Guide</h3>
            <ul>
              <li><a href="#introduction">Introduction</a></li>
              <li><a href="#what-are-fly-ash-bricks">What Are Fly Ash Bricks?</a></li>
              <li><a href="#raw-materials">Raw Materials Used</a></li>
              <li><a href="#manufacturing-steps">How Are They Made? (7 Steps)</a></li>
              <li><a href="#characteristics">Important Characteristics</a></li>
              <li><a href="#benefits">Benefits of Fly Ash Bricks</a></li>
              <li><a href="#applications">Where Are They Used?</a></li>
              <li><a href="#comparison">Fly Ash vs Clay Bricks</a></li>
              <li><a href="#quality-standards">Quality Standards &amp; Testing</a></li>
              <li><a href="#tamil-nadu-industry">Industry in Tamil Nadu</a></li>
              <li><a href="#faqs">Frequently Asked Questions</a></li>
            </ul>
            <div className="blog-toc-cta">
              <p>Looking for certified manufacturers?</p>
              <Link to="/members" className="btn-primary">
                Explore Members
              </Link>
            </div>
          </div>
        </aside>

        {/* Full Article Content */}
        <article className="blog-article-body">
          <section id="introduction">
            <h2>Introduction</h2>
            <p>
              Flyash Bricks are one of the most widely used building materials in residential, commercial and industrial construction. As the construction industry continues to develop, there is growing awareness of alternative building materials that make better use of available resources.
            </p>
            <p>
              One such material is fly ash bricks. These bricks are manufactured using fly ash, an industrial by-product generated by coal-based thermal power plants, along with other suitable materials. They provide an alternative option for masonry construction while supporting the utilisation of industrial by-products.
            </p>
            <p>
              Today, fly ash brick manufacturing is an important part of the construction materials industry. Understanding what fly ash bricks are, how they are made and where they are used helps builders, contractors, engineers and other construction professionals make informed decisions.
            </p>
            <p>
              In this article, the <strong>Tamil Nadu Fly Ash Product Manufacturer Association (TNFAPMFRA)</strong> explains the fly ash brick manufacturing process, the raw materials involved, the characteristics of these bricks and their role in the construction industry.
            </p>
          </section>

          <section id="what-are-fly-ash-bricks">
            <h2>What Are Fly Ash Bricks?</h2>
            <p>
              Fly ash bricks are masonry units manufactured using fly ash as a major raw material, along with other suitable ingredients such as sand or stone dust and binding materials.
            </p>
            <p>
              Fly ash is a fine powder collected from the flue gases of coal-fired thermal power plants. Instead of being treated only as an industrial waste material, it can be used as a raw material in the production of fly ash based building materials.
            </p>
            <p>
              During manufacturing, the selected materials are proportioned, mixed and compressed using suitable machinery. The newly formed bricks are then cured under appropriate conditions to develop the required properties.
            </p>
            <p>
              These bricks are used in different masonry construction applications, depending on their strength, dimensions and compliance with relevant product specifications.
            </p>
            <div className="blog-callout-note">
              <strong>Related Topic:</strong> To understand their uses, properties and benefits in more detail, see{' '}
              <Link to="/blogs">What Are Fly Ash Bricks? A Complete Guide to Their Uses, Properties and Benefits</Link> in our knowledge directory.
            </div>
          </section>

          <section id="raw-materials">
            <h2>Raw Materials Used in Fly Ash Brick Manufacturing</h2>
            <p>
              The quality of fly ash bricks depends on the raw materials used and how they are combined during production. The exact composition may vary depending on the manufacturing method and product requirements.
            </p>
            <p>The commonly used fly ash brick raw materials include:</p>

            <div className="blog-grid-cards">
              <div className="blog-info-card">
                <span className="blog-card-num">1</span>
                <h3>Fly Ash</h3>
                <p>
                  Fly ash is the primary material used in many fly ash brick formulations. It is collected from thermal power plants and contains fine particles generated during coal combustion. Its characteristics can vary depending on the source, so manufacturers consider its quality and suitability before production.
                </p>
              </div>
              <div className="blog-info-card">
                <span className="blog-card-num">2</span>
                <h3>Sand or Stone Dust</h3>
                <p>
                  Sand or stone dust may be added to the mixture to achieve the required material composition and workability. The quality and particle size of these materials are important for maintaining consistency in the brick manufacturing process.
                </p>
              </div>
              <div className="blog-info-card">
                <span className="blog-card-num">3</span>
                <h3>Lime or Cement</h3>
                <p>
                  Lime or cement may be used as binding materials, depending on the type of fly ash brick being manufactured. They help bind the ingredients and contribute to the hardening process.
                </p>
              </div>
              <div className="blog-info-card">
                <span className="blog-card-num">4</span>
                <h3>Gypsum</h3>
                <p>
                  Gypsum may be used in certain fly ash-lime brick formulations. It plays a role in the setting and hardening characteristics of the mixture.
                </p>
              </div>
            </div>

            <p>
              The selection and proportion of each material should be based on the product formulation and applicable manufacturing requirements.
            </p>
          </section>

          <section id="manufacturing-steps">
            <h2>How Are Fly Ash Bricks Made?</h2>
            <p>
              The fly ash brick manufacturing process involves several stages. Each stage is important for producing bricks with consistent dimensions and the required quality.
            </p>

            <ol className="blog-steps-list">
              <li>
                <h3>Step 1: Raw Material Selection</h3>
                <p>
                  The manufacturing process begins with selecting suitable raw materials. Fly ash, sand or stone dust, lime or cement and other required ingredients are checked before production. Using suitable and consistent materials helps maintain the quality of the finished bricks.
                </p>
              </li>
              <li>
                <h3>Step 2: Proportioning the Materials</h3>
                <p>
                  Once the raw materials are selected, they are measured and combined in the required proportions. Accurate proportioning is important because variations in the mixture can affect the production process and the properties of the finished bricks.
                </p>
              </li>
              <li>
                <h3>Step 3: Mixing the Raw Materials</h3>
                <p>
                  The measured materials are transferred to a suitable mixing machine. The mixer combines the ingredients to create a uniform mixture. Proper mixing helps distribute the materials evenly before they are sent for moulding.
                </p>
              </li>
              <li>
                <h3>Step 4: Moulding and Compaction</h3>
                <p>
                  The prepared mixture is fed into a fly ash brick-making machine. The machine uses a mould to form the mixture into the required brick shape and dimensions. Compaction helps create a uniform product. The type of machinery and production technology used may vary depending on the manufacturing unit.
                </p>
              </li>
              <li>
                <h3>Step 5: Curing the Bricks</h3>
                <p>
                  After moulding, the newly formed bricks are carefully transferred to a designated curing area. Curing is an important stage in the manufacturing process because it supports the development of the required brick properties. The curing method and duration depend on the materials used and the manufacturing process.
                </p>
              </li>
              <li>
                <h3>Step 6: Quality Inspection and Testing</h3>
                <p>
                  After the required curing period, the bricks are inspected for dimensions, appearance and visible defects. Samples may also be tested for important quality parameters, including compressive strength and water absorption, according to the applicable product standard.
                </p>
              </li>
              <li>
                <h3>Step 7: Storage and Transportation</h3>
                <p>
                  Once the bricks meet the required quality checks, they are arranged and stored carefully before transportation. Proper handling and storage help reduce damage and maintain the condition of the bricks until they reach the construction site.
                </p>
              </li>
            </ol>
          </section>

          <section id="characteristics">
            <h2>Important Characteristics of Fly Ash Bricks</h2>
            <p>
              <strong>Fly ash bricks</strong> have several characteristics that make them suitable for consideration in masonry construction:
            </p>
            <ul className="blog-bullet-list">
              <li><strong>Dimensional consistency:</strong> Controlled manufacturing can help produce bricks with uniform dimensions.</li>
              <li><strong>Surface finish:</strong> Proper moulding and production practices can provide a relatively uniform surface.</li>
              <li><strong>Compressive strength:</strong> Strength depends on the raw materials, formulation and manufacturing process.</li>
              <li><strong>Water absorption:</strong> This is an important parameter that should be checked through appropriate testing.</li>
              <li><strong>Product uniformity:</strong> Consistent raw materials and production controls help maintain uniformity between batches.</li>
            </ul>
            <p>
              These characteristics can vary between products. Buyers and construction professionals should check actual test results and product specifications before selecting bricks.
            </p>
          </section>

          <section id="benefits">
            <h2>Benefits of Fly Ash Bricks</h2>
            <p>
              The use of <strong>fly ash bricks</strong> has gained attention because of their manufacturing process and utilisation of industrial by-products. Key benefits associated with <strong>fly ash brick production</strong> include:
            </p>
            <div className="blog-benefits-list">
              <div className="blog-benefit-item">
                <h3>1. Utilisation of Industrial By-Products</h3>
                <p>Fly ash bricks provide a practical application for fly ash generated by thermal power plants. This supports the utilisation of industrial by-products in the construction materials industry.</p>
              </div>
              <div className="blog-benefit-item">
                <h3>2. Reduced Dependence on Natural Clay</h3>
                <p>Since fly ash is used as a major raw material, its use can reduce the need for natural clay compared with conventional clay brick production.</p>
              </div>
              <div className="blog-benefit-item">
                <h3>3. Consistent Brick Dimensions</h3>
                <p>When manufactured with suitable machinery and proper production controls, fly ash bricks can achieve consistent dimensions. This can support more uniform masonry work.</p>
              </div>
              <div className="blog-benefit-item">
                <h3>4. Suitable for Different Construction Applications</h3>
                <p>Depending on their specifications and quality, fly ash bricks can be considered for residential, commercial and industrial masonry projects.</p>
              </div>
              <div className="blog-benefit-item">
                <h3>5. Supports Resource Utilisation</h3>
                <p>The incorporation of fly ash into building materials encourages the productive use of an industrial by-product and contributes to discussions about resource-efficient construction.</p>
              </div>
            </div>
          </section>

          <section id="applications">
            <h2>Where Are Fly Ash Bricks Used?</h2>
            <p>
              Fly ash bricks are used in different types of construction, depending on their technical specifications and suitability for the intended application. Common applications include:
            </p>
            <ul className="blog-bullet-list">
              <li>Residential building construction</li>
              <li>Commercial building projects</li>
              <li>Industrial buildings</li>
              <li>Internal and external masonry walls</li>
              <li>Partition walls</li>
              <li>Other approved masonry applications</li>
            </ul>
            <p>
              The selection of bricks should always be based on structural design requirements, product specifications and applicable construction standards.
            </p>
          </section>

          <section id="comparison">
            <h2>Fly Ash Bricks vs Traditional Clay Bricks</h2>
            <p>
              Both fly ash bricks and traditional clay bricks are used in the construction industry. However, they differ in their raw materials and manufacturing processes.
            </p>
            <div className="blog-table-scroll">
              <table className="blog-comparison-table">
                <thead>
                  <tr>
                    <th>Comparison</th>
                    <th>Fly Ash Bricks</th>
                    <th>Traditional Clay Bricks</th>
                  </tr>
                </thead>
                <tbody>
                  {post.comparisonRows.map((row) => (
                    <tr key={row.feature}>
                      <td><strong>{row.feature}</strong></td>
                      <td>{row.flyAsh}</td>
                      <td>{row.clay}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Neither type should automatically be considered better in every situation. The right choice depends on product quality, tested properties, project requirements and availability.
            </p>
          </section>

          <section id="quality-standards">
            <h2>Quality Standards and Testing for Fly Ash Bricks</h2>
            <p>
              Quality control in fly ash brick manufacturing is important for maintaining product consistency and meeting construction requirements. In India, different standards apply to different types of fly ash-based bricks.
            </p>
            <div className="blog-standards-box">
              <h3>Two Relevant Indian Standards</h3>
              <ul>
                <li><strong>IS 12894:</strong> Pulverized Fuel Ash-Lime Bricks.</li>
                <li><strong>IS 16720:</strong> Pulverized Fuel Ash-Cement Bricks.</li>
              </ul>
              <p>The applicable standard depends on the composition and type of brick being manufactured.</p>
            </div>
            <p>Some important fly ash brick quality testing parameters include:</p>
            <ul className="blog-bullet-list">
              <li><strong>Compressive Strength:</strong> Measures the ability of a brick to withstand compressive loads.</li>
              <li><strong>Water Absorption:</strong> Indicates the amount of water absorbed by a brick under the prescribed test conditions.</li>
              <li><strong>Dimensional Tolerance:</strong> Checks whether the brick dimensions fall within the permitted limits.</li>
              <li><strong>Efflorescence:</strong> Evaluates the presence of visible salt deposits on the brick surface.</li>
            </ul>
            <p>
              Regular inspection and testing help manufacturers monitor product quality and maintain consistency.
            </p>
          </section>

          <section id="tamil-nadu-industry">
            <h2>Role of Fly Ash Brick Manufacturers in the Construction Industry</h2>
            <p>
              <Link to="/members">Fly ash brick manufacturers</Link> play an important role in the development of the alternative construction materials sector. Their work involves more than producing bricks—they also focus on raw material selection, machinery maintenance, production efficiency, quality management and compliance with relevant product requirements.
            </p>
            <p>
              Responsible brick manufacturing practices help strengthen the overall fly ash brick industry and improve awareness of fly ash-based construction materials. Collaboration among manufacturers, construction professionals, suppliers and other industry stakeholders is also important for addressing common challenges and supporting industry development.
            </p>

            <h2>Fly Ash Brick Manufacturing Industry in Tamil Nadu</h2>
            <p>
              Tamil Nadu has a growing construction and infrastructure sector, creating demand for different building materials. The fly ash brick manufacturing industry in Tamil Nadu forms part of this wider construction materials sector, with manufacturers across the state contributing to the production and supply of fly ash-based masonry products.
            </p>
            <p>
              The continued development of this industry depends on quality production, technical awareness, responsible resource utilisation and cooperation among manufacturers. Industry associations support this development by bringing manufacturers together, encouraging communication and providing a common platform for industry-related information.
            </p>
          </section>

          <section id="conclusion">
            <h2>Conclusion</h2>
            <p>
              Fly ash bricks are an important part of the evolving construction materials industry. Their manufacturing process makes use of fly ash, an industrial by-product, along with other suitable materials to produce masonry units for different construction applications.
            </p>
            <p>
              From selecting raw materials to mixing, moulding, curing and quality testing, every stage of fly ash brick manufacturing plays a role in the quality of the finished product.
            </p>
            <p>
              The <Link to="/">Tamil Nadu Fly Ash Product Manufacturer Association (TNFAPMFRA)</Link> provides a platform for manufacturers to connect and contribute to the development of the fly ash manufacturing community across Tamil Nadu.
            </p>
            <div className="blog-cta-panel">
              <h3>Connect with TNFAPMFRA</h3>
              <p>
                Are you a fly ash product manufacturer or a stakeholder in the construction industry? Connect with TNFAPMFRA to learn more about the association, explore our{' '}
                <Link to="/members">member manufacturers</Link>, view our <Link to="/gallery">gallery</Link>, or enquire about membership.
              </p>
              <div className="blog-cta-actions">
                <Link to="/members" className="btn-primary">
                  Browse Members Directory
                </Link>
                <Link to="/contact-us" className="blog-outline-btn">
                  Contact Association
                </Link>
              </div>
            </div>
          </section>

          <section id="faqs">
            <h2>Frequently Asked Questions (FAQs)</h2>
            <div className="blog-faq-list">
              {post.faqs.map((faq, index) => (
                <div key={faq.question} className="blog-faq-item">
                  <h3>{index + 1}. {faq.question}</h3>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
};
