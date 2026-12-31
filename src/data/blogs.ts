export interface BlogFaq {
  question: string;
  answer: string;
}

export interface ComparisonRow {
  feature: string;
  flyAsh: string;
  clay: string;
}

export interface BlogTocItem {
  id: string;
  label: string;
}

export interface PublishedBlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  publishedDate: string;
  coverImage: string;
  coverAlt: string;
  bannerKicker: string;
  bannerHeadline: string;
  excerpt: string;
  toc: BlogTocItem[];
  faqs: BlogFaq[];
  comparisonRows?: ComparisonRow[];
}

export const PUBLISHED_POSTS: PublishedBlogPost[] = [
  {
    slug: 'top-10-benefits-of-using-fly-ash-bricks-in-construction',
    title: 'Top 10 Benefits of Using Fly Ash Bricks in Construction',
    metaTitle: 'Top 10 Benefits of Using Fly Ash Bricks in Construction | TNFAPMFRA',
    metaDescription:
      'Discover the top 10 benefits of using fly ash bricks in construction, eco-friendly advantages, IS 12894 & IS 16720 standards, and key buying factors from TNFAPMFRA.',
    publishedDate: '2026-12-31',
    coverImage: '/blog-top-10-benefits-fly-ash-bricks.png',
    coverAlt: 'Stacked fly ash bricks ready for construction',
    bannerKicker: 'CONSTRUCTION GUIDE',
    bannerHeadline: 'TOP 10 BENEFITS OF USING FLYASH BRICKS IN CONSTRUCTION',
    excerpt:
      'Explore the top 10 advantages of fly ash bricks, how they differ from conventional clay bricks, key quality factors including IS 12894 and IS 16720, and their role in Tamil Nadu construction.',
    toc: [
      { id: 'introduction', label: 'Introduction' },
      { id: 'what-makes-different', label: 'What Makes Them Different?' },
      { id: 'top-10-benefits', label: 'Top 10 Benefits' },
      { id: 'eco-friendly', label: 'Are They Eco-Friendly?' },
      { id: 'factors-to-consider', label: 'Factors Before Choosing' },
      { id: 'promoting-quality', label: 'Promoting Quality' },
      { id: 'tamil-nadu-industry', label: 'TNFAPMFRA & Tamil Nadu' },
      { id: 'conclusion', label: 'Conclusion' },
      { id: 'faqs', label: 'Frequently Asked Questions' }
    ],
    faqs: [
      {
        question: 'What are the main benefits of fly ash bricks?',
        answer:
          'The main benefits of fly ash bricks include the utilisation of industrial by-products, reduced dependence on natural clay, potential for consistent dimensions, suitable strength for specified masonry applications and compatibility with different construction projects.'
      },
      {
        question: 'Are fly ash bricks eco-friendly?',
        answer:
          'Fly ash bricks can support resource utilisation because they incorporate fly ash, an industrial by-product, into construction materials. Their overall environmental impact depends on manufacturing methods, raw material sourcing, energy consumption and transportation.'
      },
      {
        question: 'Are fly ash bricks suitable for all types of construction?',
        answer:
          'Fly ash bricks can be used in various residential, commercial and industrial masonry applications. However, their suitability depends on their tested properties, applicable standards and the technical requirements of the construction project.'
      }
    ]
  },
  {
    slug: 'what-are-fly-ash-bricks-and-how-are-they-made',
    title: 'What Are Fly Ash Bricks and How Are They Made?',
    metaTitle: 'What Are Fly Ash Bricks and How Are They Made? | TNFAPMFRA',
    metaDescription:
      'Learn what fly ash bricks are, the raw materials used, the 7-step manufacturing process, IS 12894 & IS 16720 quality standards, and how they compare with traditional clay bricks.',
    publishedDate: '2026-12-16',
    coverImage: '/blog-fly-ash-bricks-guide.png',
    coverAlt: 'Masonry worker laying fly ash bricks',
    bannerKicker: 'WHAT ARE FLY ASH BRICKS?',
    bannerHeadline: 'A COMPLETE GUIDE TO THEIR USES, PROPERTIES & BENEFITS',
    excerpt:
      'Discover how fly ash bricks are manufactured from thermal power plant by-products, the 4 key raw materials, the 7-stage production process, Indian Standards (IS 12894 & IS 16720), and their role in Tamil Nadu construction.',
    toc: [
      { id: 'introduction', label: 'Introduction' },
      { id: 'what-are-fly-ash-bricks', label: 'What Are Fly Ash Bricks?' },
      { id: 'raw-materials', label: 'Raw Materials Used' },
      { id: 'manufacturing-steps', label: 'How Are They Made? (7 Steps)' },
      { id: 'characteristics', label: 'Important Characteristics' },
      { id: 'benefits', label: 'Benefits of Fly Ash Bricks' },
      { id: 'applications', label: 'Where Are They Used?' },
      { id: 'comparison', label: 'Fly Ash vs Clay Bricks' },
      { id: 'quality-standards', label: 'Quality Standards & Testing' },
      { id: 'tamil-nadu-industry', label: 'Industry in Tamil Nadu' },
      { id: 'faqs', label: 'Frequently Asked Questions' }
    ],
    comparisonRows: [
      {
        feature: 'Main raw material',
        flyAsh: 'Fly ash with other suitable materials',
        clay: 'Natural clay'
      },
      {
        feature: 'Manufacturing process',
        flyAsh: 'Mixing, moulding, compaction and curing',
        clay: 'Moulding, drying and kiln firing'
      },
      {
        feature: 'Industrial by-product utilisation',
        flyAsh: 'Uses fly ash',
        clay: 'Generally does not use fly ash'
      },
      {
        feature: 'Production method',
        flyAsh: 'Generally uses mechanical compaction',
        clay: 'Generally uses moulding and firing'
      },
      {
        feature: 'Quality considerations',
        flyAsh: 'Depends on formulation and production control',
        clay: 'Depends on clay quality and firing conditions'
      }
    ],
    faqs: [
      {
        question: 'What are fly ash bricks made of?',
        answer:
          'Fly ash bricks are mainly made using fly ash along with other suitable materials such as sand or stone dust, lime or cement and, in certain formulations, gypsum. The exact composition depends on the manufacturing method.'
      },
      {
        question: 'How are fly ash bricks manufactured?',
        answer:
          'Fly ash bricks are generally manufactured through raw material selection, proportioning, mixing, moulding, compaction and curing. The finished bricks are then inspected and tested according to the applicable product requirements.'
      },
      {
        question: 'Where are fly ash bricks commonly used?',
        answer:
          'Fly ash bricks are used in residential, commercial and industrial construction, including masonry walls and partition walls. Their suitability depends on their specifications and the requirements of the construction project.'
      }
    ]
  }
];
