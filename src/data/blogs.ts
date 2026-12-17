export interface BlogFaq {
  question: string;
  answer: string;
}

export interface ComparisonRow {
  feature: string;
  flyAsh: string;
  clay: string;
}

export interface PublishedBlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  publishedDate: string;
  coverImage: string;
  bannerKicker: string;
  bannerHeadline: string;
  excerpt: string;
  faqs: BlogFaq[];
  comparisonRows: ComparisonRow[];
}

export const PUBLISHED_POSTS: PublishedBlogPost[] = [
  {
    slug: 'what-are-fly-ash-bricks-and-how-are-they-made',
    title: 'What Are Fly Ash Bricks and How Are They Made?',
    metaTitle: 'What Are Fly Ash Bricks and How Are They Made? | TNFAPMFRA',
    metaDescription:
      'Learn what fly ash bricks are, the raw materials used, the 7-step manufacturing process, IS 12894 & IS 16720 quality standards, and how they compare with traditional clay bricks.',
    publishedDate: '2026-12-16',
    coverImage: '/blog-fly-ash-bricks-guide.png',
    bannerKicker: 'WHAT ARE FLY ASH BRICKS?',
    bannerHeadline: 'A COMPLETE GUIDE TO THEIR USES, PROPERTIES & BENEFITS',
    excerpt:
      'Discover how fly ash bricks are manufactured from thermal power plant by-products, the 4 key raw materials, the 7-stage production process, Indian Standards (IS 12894 & IS 16720), and their role in Tamil Nadu construction.',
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
