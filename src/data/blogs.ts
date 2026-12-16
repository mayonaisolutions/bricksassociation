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
  clusterCode: string;
  pillar: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  lsiKeywords: string[];
  publishedDate: string;
  readTime: string;
  coverImage: string;
  bannerKicker: string;
  bannerHeadline: string;
  excerpt: string;
  faqs: BlogFaq[];
  comparisonRows: ComparisonRow[];
}

export interface BlogRoadmapItem {
  code: string;
  group: string;
  title: string;
  primaryKeyword: string;
  lsiKeywords: string;
  slug?: string;
}

export const PUBLISHED_POSTS: PublishedBlogPost[] = [
  {
    slug: 'what-are-fly-ash-bricks-and-how-are-they-made',
    clusterCode: '1.1',
    pillar: 'Pillar 1: Complete Guide to Fly Ash Bricks',
    title: 'What Are Fly Ash Bricks and How Are They Made?',
    metaTitle: 'What Are Fly Ash Bricks and How Are They Made? | TNFAPMFRA',
    metaDescription:
      'Learn what fly ash bricks are, the raw materials used, the 7-step manufacturing process, IS 12894 & IS 16720 quality standards, and how they compare with traditional clay bricks.',
    primaryKeyword: 'fly ash bricks',
    lsiKeywords: ['fly ash brick composition', 'brick manufacturing', 'IS 12894', 'IS 16720'],
    publishedDate: '2026-12-16',
    readTime: '8 min read',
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

export const BLOG_ROADMAP_GROUPS = [
  'All Topics',
  'Foundational Blogs',
  'Pillar 1: Complete Guide',
  'Pillar 2: Manufacturing & Tech',
  'Pillar 3: Products & Applications',
  'Pillar 4: Sustainability',
  'Pillar 5: Tamil Nadu Industry',
  'Supporting Authority'
] as const;

export const BLOG_ROADMAP: BlogRoadmapItem[] = [
  // Foundational blogs
  {
    code: 'F1',
    group: 'Foundational Blogs',
    title: 'What Are Fly Ash Bricks? A Complete Guide to Their Uses, Properties and Benefits',
    primaryKeyword: 'What are fly ash bricks',
    lsiKeywords: 'fly ash brick properties, uses of fly ash bricks, fly ash brick benefits, fly ash construction materials'
  },
  {
    code: 'F2',
    group: 'Foundational Blogs',
    title: 'Fly Ash Bricks vs Clay Bricks: Key Differences, Benefits and Applications',
    primaryKeyword: 'Fly ash bricks vs clay bricks',
    lsiKeywords: 'traditional clay bricks, comparison of bricks, eco-friendly bricks, brick strength'
  },
  {
    code: 'F3',
    group: 'Foundational Blogs',
    title: 'How Are Fly Ash Bricks Manufactured? Step-by-Step Manufacturing Process',
    primaryKeyword: 'fly ash brick manufacturing process',
    lsiKeywords: 'fly ash brick production, raw materials for fly ash bricks, brick manufacturing process'
  },
  {
    code: 'F4',
    group: 'Foundational Blogs',
    title: 'Understanding Fly Ash: Its Sources, Properties and Role in Construction',
    primaryKeyword: 'fly ash in construction',
    lsiKeywords: 'fly ash utilization, coal ash, industrial waste utilization, fly ash applications'
  },
  {
    code: 'F5',
    group: 'Foundational Blogs',
    title: 'Why Are Fly Ash Bricks Important for Sustainable Construction?',
    primaryKeyword: 'sustainable construction materials',
    lsiKeywords: 'green building materials, eco-friendly bricks, waste recycling in construction'
  },
  {
    code: 'F6',
    group: 'Foundational Blogs',
    title: "Role of Fly Ash Brick Manufacturers in Tamil Nadu's Construction Industry",
    primaryKeyword: 'fly ash brick manufacturers in Tamil Nadu',
    lsiKeywords: 'Tamil Nadu fly ash industry, brick manufacturing units, fly ash manufacturers association'
  },

  // Pillar 1
  {
    code: '1.1',
    group: 'Pillar 1: Complete Guide',
    title: 'What Are Fly Ash Bricks and How Are They Made?',
    primaryKeyword: 'fly ash bricks',
    lsiKeywords: 'fly ash brick composition, brick manufacturing',
    slug: 'what-are-fly-ash-bricks-and-how-are-they-made'
  },
  {
    code: '1.2',
    group: 'Pillar 1: Complete Guide',
    title: 'Top 10 Benefits of Using Fly Ash Bricks in Construction',
    primaryKeyword: 'benefits of fly ash bricks',
    lsiKeywords: 'advantages of fly ash bricks, eco-friendly bricks'
  },
  {
    code: '1.3',
    group: 'Pillar 1: Complete Guide',
    title: 'Fly Ash Bricks vs Red Bricks: Which Is Better for Construction?',
    primaryKeyword: 'fly ash bricks vs red bricks',
    lsiKeywords: 'red clay bricks, brick comparison'
  },
  {
    code: '1.4',
    group: 'Pillar 1: Complete Guide',
    title: 'Common Applications of Fly Ash Bricks in Residential and Commercial Buildings',
    primaryKeyword: 'uses of fly ash bricks',
    lsiKeywords: 'building materials, commercial construction'
  },
  {
    code: '1.5',
    group: 'Pillar 1: Complete Guide',
    title: 'Quality Parameters to Check Before Choosing Fly Ash Bricks',
    primaryKeyword: 'fly ash brick quality',
    lsiKeywords: 'compressive strength, water absorption, dimensional accuracy'
  },
  {
    code: '1.6',
    group: 'Pillar 1: Complete Guide',
    title: 'Fly Ash Brick Sizes, Dimensions and Specifications: A Complete Guide',
    primaryKeyword: 'fly ash brick size',
    lsiKeywords: 'standard brick dimensions, brick specifications'
  },
  {
    code: '1.7',
    group: 'Pillar 1: Complete Guide',
    title: 'How to Identify Good Quality Fly Ash Bricks',
    primaryKeyword: 'quality fly ash bricks',
    lsiKeywords: 'brick quality testing, construction material quality'
  },

  // Pillar 2
  {
    code: '2.1',
    group: 'Pillar 2: Manufacturing & Tech',
    title: 'Raw Materials Used in Fly Ash Brick Manufacturing',
    primaryKeyword: 'raw materials for fly ash bricks',
    lsiKeywords: 'fly ash, cement, sand, lime, gypsum'
  },
  {
    code: '2.2',
    group: 'Pillar 2: Manufacturing & Tech',
    title: 'Step-by-Step Fly Ash Brick Production Process',
    primaryKeyword: 'fly ash brick production process',
    lsiKeywords: 'mixing, moulding, pressing, curing'
  },
  {
    code: '2.3',
    group: 'Pillar 2: Manufacturing & Tech',
    title: 'Importance of Curing in Fly Ash Brick Manufacturing',
    primaryKeyword: 'fly ash brick curing',
    lsiKeywords: 'brick strength development, curing process'
  },
  {
    code: '2.4',
    group: 'Pillar 2: Manufacturing & Tech',
    title: 'Machines and Equipment Used in Fly Ash Brick Manufacturing',
    primaryKeyword: 'fly ash brick making machine',
    lsiKeywords: 'hydraulic brick machine, automatic brick machine'
  },
  {
    code: '2.5',
    group: 'Pillar 2: Manufacturing & Tech',
    title: 'Quality Testing Methods for Fly Ash Bricks',
    primaryKeyword: 'fly ash brick testing',
    lsiKeywords: 'compressive strength test, water absorption test'
  },
  {
    code: '2.6',
    group: 'Pillar 2: Manufacturing & Tech',
    title: 'Common Manufacturing Defects in Fly Ash Bricks and How to Prevent Them',
    primaryKeyword: 'fly ash brick manufacturing defects',
    lsiKeywords: 'brick cracks, dimensional defects, production quality'
  },

  // Pillar 3
  {
    code: '3.1',
    group: 'Pillar 3: Products & Applications',
    title: 'Different Types of Fly Ash-Based Building Materials Used in Construction',
    primaryKeyword: 'fly ash-based building materials',
    lsiKeywords: 'fly ash bricks, blocks, tiles, paving products'
  },
  {
    code: '3.2',
    group: 'Pillar 3: Products & Applications',
    title: 'Applications of Fly Ash Blocks in Modern Construction',
    primaryKeyword: 'fly ash blocks',
    lsiKeywords: 'lightweight blocks, wall construction'
  },
  {
    code: '3.3',
    group: 'Pillar 3: Products & Applications',
    title: 'Role of Fly Ash in Paver Blocks and Paving Tiles',
    primaryKeyword: 'fly ash paver blocks',
    lsiKeywords: 'paving tiles, concrete pavers, fly ash utilization'
  },
  {
    code: '3.4',
    group: 'Pillar 3: Products & Applications',
    title: 'Fly Ash-Based Products for Residential and Industrial Construction',
    primaryKeyword: 'fly ash construction products',
    lsiKeywords: 'industrial buildings, residential construction'
  },
  {
    code: '3.5',
    group: 'Pillar 3: Products & Applications',
    title: 'How Fly Ash Helps Reduce Industrial Waste Through Construction Products',
    primaryKeyword: 'fly ash waste utilization',
    lsiKeywords: 'industrial by-products, waste recycling'
  },
  {
    code: '3.6',
    group: 'Pillar 3: Products & Applications',
    title: 'Fly Ash Bricks, Blocks and Tiles: Understanding Their Differences',
    primaryKeyword: 'fly ash bricks and blocks',
    lsiKeywords: 'fly ash tiles, construction materials comparison'
  },

  // Pillar 4
  {
    code: '4.1',
    group: 'Pillar 4: Sustainability',
    title: 'How Fly Ash Helps Promote Sustainable Construction',
    primaryKeyword: 'fly ash sustainable construction',
    lsiKeywords: 'eco-friendly construction, waste utilization'
  },
  {
    code: '4.2',
    group: 'Pillar 4: Sustainability',
    title: 'Importance of Recycling Industrial Waste in the Construction Industry',
    primaryKeyword: 'industrial waste recycling',
    lsiKeywords: 'construction waste management, waste utilization'
  },
  {
    code: '4.3',
    group: 'Pillar 4: Sustainability',
    title: 'Fly Ash Bricks and Their Role in Reducing the Use of Natural Clay',
    primaryKeyword: 'fly ash bricks environmental benefits',
    lsiKeywords: 'clay conservation, sustainable bricks'
  },
  {
    code: '4.4',
    group: 'Pillar 4: Sustainability',
    title: 'Green Building Materials: Why the Construction Industry Needs Sustainable Alternatives',
    primaryKeyword: 'green building materials',
    lsiKeywords: 'eco-friendly materials, sustainable infrastructure'
  },
  {
    code: '4.5',
    group: 'Pillar 4: Sustainability',
    title: 'How Industrial By-Products Can Be Used in Construction Materials',
    primaryKeyword: 'industrial by-products in construction',
    lsiKeywords: 'fly ash applications, recycled construction materials'
  },
  {
    code: '4.6',
    group: 'Pillar 4: Sustainability',
    title: 'The Future of Sustainable Building Materials in India',
    primaryKeyword: 'sustainable building materials in India',
    lsiKeywords: 'green construction industry, eco-friendly building products'
  },

  // Pillar 5
  {
    code: '5.1',
    group: 'Pillar 5: Tamil Nadu Industry',
    title: 'Overview of the Fly Ash Brick Manufacturing Industry in Tamil Nadu',
    primaryKeyword: 'fly ash brick industry in Tamil Nadu',
    lsiKeywords: 'Tamil Nadu brick manufacturers, fly ash manufacturing units'
  },
  {
    code: '5.2',
    group: 'Pillar 5: Tamil Nadu Industry',
    title: 'Role of Manufacturers Associations in Supporting the Fly Ash Industry',
    primaryKeyword: 'fly ash manufacturers association',
    lsiKeywords: 'manufacturer association, industry development'
  },
  {
    code: '5.3',
    group: 'Pillar 5: Tamil Nadu Industry',
    title: 'Challenges Faced by Fly Ash Brick Manufacturers in India',
    primaryKeyword: 'fly ash brick manufacturers challenges',
    lsiKeywords: 'raw material availability, manufacturing costs, industry challenges'
  },
  {
    code: '5.4',
    group: 'Pillar 5: Tamil Nadu Industry',
    title: 'How to Find Fly Ash Brick Manufacturers in Tamil Nadu',
    primaryKeyword: 'fly ash brick manufacturers Tamil Nadu',
    lsiKeywords: 'fly ash brick suppliers, brick manufacturers directory'
  },
  {
    code: '5.5',
    group: 'Pillar 5: Tamil Nadu Industry',
    title: 'Opportunities for Fly Ash-Based Product Manufacturers in India',
    primaryKeyword: 'fly ash product manufacturers',
    lsiKeywords: 'construction industry opportunities, fly ash business'
  },
  {
    code: '5.6',
    group: 'Pillar 5: Tamil Nadu Industry',
    title: 'Importance of Industry Collaboration Among Fly Ash Manufacturers',
    primaryKeyword: 'fly ash manufacturers association',
    lsiKeywords: 'industry networking, manufacturer collaboration'
  },
  {
    code: '5.7',
    group: 'Pillar 5: Tamil Nadu Industry',
    title: 'Government Policies and Fly Ash Utilization in Construction',
    primaryKeyword: 'fly ash utilization policy',
    lsiKeywords: 'fly ash notification, environmental regulations, construction guidelines'
  },

  // Supporting Authority
  {
    code: '6.1',
    group: 'Supporting Authority',
    title: 'Fly Ash Utilization Guidelines in India: What Manufacturers Should Know',
    primaryKeyword: 'fly ash utilization guidelines',
    lsiKeywords: 'fly ash regulations, environmental guidelines'
  },
  {
    code: '6.2',
    group: 'Supporting Authority',
    title: 'Importance of Quality Standards in Fly Ash Brick Manufacturing',
    primaryKeyword: 'fly ash brick quality standards',
    lsiKeywords: 'IS standards for fly ash bricks, quality assurance'
  },
  {
    code: '6.3',
    group: 'Supporting Authority',
    title: 'Understanding Environmental Regulations for Fly Ash-Based Products',
    primaryKeyword: 'fly ash environmental regulations',
    lsiKeywords: 'pollution control guidelines, fly ash compliance'
  },
  {
    code: '6.4',
    group: 'Supporting Authority',
    title: 'How Thermal Power Plants Support Fly Ash-Based Industries',
    primaryKeyword: 'fly ash supply for brick manufacturers',
    lsiKeywords: 'thermal power plants, fly ash availability'
  },
  {
    code: '6.5',
    group: 'Supporting Authority',
    title: 'Future Opportunities for Fly Ash Brick Manufacturers in Tamil Nadu',
    primaryKeyword: 'fly ash brick manufacturing business',
    lsiKeywords: 'construction industry growth, manufacturing opportunities'
  }
];
