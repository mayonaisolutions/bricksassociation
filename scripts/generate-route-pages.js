const fs = require('fs');
const path = require('path');

const buildDir = path.resolve(__dirname, '..', 'build');
const indexHtmlPath = path.join(buildDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('build/index.html not found. Run react-scripts build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');
const baseUrl = 'https://www.tnfapmfra.com';

const homeRoute = {
  path: '/',
  title: 'Fly Ash Brick Manufacturers Association in Tamil Nadu | TNFAPMFRA',
  description:
    'TNFAPMFRA connects fly ash brick manufacturers across Tamil Nadu, promoting eco-friendly fly ash bricks and sustainable construction practices.',
  h1: 'Fly Ash Brick Manufacturers in Tamil Nadu',
  intro:
    'TamilNadu Flyash Product Manufacturer Association (TNFAPMFRA) connects builders, contractors and homeowners with 200+ fly ash brick manufacturers across Tamil Nadu. Explore our member network, find manufacturers in your district and connect with them directly for your construction requirements.'
};

const routes = [
  {
    path: '/aboutus',
    title: 'About Us | TamilNadu Flyash Product Manufacturer Association',
    description:
      "Discover TNFAPMFRA, Tamil Nadu's fly ash brick manufacturers association, promoting eco-friendly brick manufacturing and sustainable construction practices.",
    h1: 'About Tamil Nadu Fly Ash Product Manufacturer Association (TNFAPMFRA)',
    intro:
      'Welcome to the TamilNadu Flyash Product Manufacturer Association – your gateway to sustainable construction practices and a greener future for Tamil Nadu.'
  },
  {
    path: '/members',
    title: 'Members Directory | TamilNadu Flyash Product Manufacturer Association',
    description:
      'Find TNFAPMFRA association members and fly ash brick manufacturers across Tamil Nadu, including Mettur, Chennai, Neyveli and Tuticorin zones.',
    h1: 'Fly Ash Brick Manufacturers Association Members Directory',
    intro:
      'Connecting you with certified high-quality Fly Ash Bricks manufacturers across Tamil Nadu. Filter by zone (Mettur, Neyveli, Chennai, Tuticorin) or search for specific members below.'
  },
  {
    path: '/members/mettur',
    title: 'Fly Ash Brick Manufacturers in Mettur | TNFAPMFRA Members',
    description:
      'Find fly ash brick manufacturers in Mettur. Explore TNFAPMFRA members, company details, contact numbers and addresses.',
    h1: 'Fly Ash Brick Manufacturers Directory in Mettur',
    intro:
      'Find fly ash brick manufacturers in Coimbatore, Erode, Tiruppur, Salem, Namakkal, Karur and other districts under the Mettur Zone of TNFAPMFRA. Explore our member directory and connect with manufacturers directly.'
  },
  {
    path: '/members/tuticorin',
    title: 'Fly Ash Brick Manufacturers in Tuticorin Zone | TNFAPMFRA',
    description:
      'Explore 68 fly ash brick manufacturers in Tuticorin Zone, including Thoothukudi, Madurai, Virudhunagar and Tenkasi, with contact numbers.',
    h1: 'Fly Ash Brick Manufacturers in Tuticorin Zone',
    intro:
      'Find fly ash brick manufacturers across Thoothukudi, Madurai, Virudhunagar, Tenkasi, Tirunelveli and other districts under the Tuticorin Zone of TNFAPMFRA. Explore our member directory and connect with manufacturers directly.'
  },
  {
    path: '/members/neyveli',
    title: 'Fly Ash Brick Manufacturers in Neyveli Zone | TNFAPMFRA',
    description:
      'Find 35 fly ash brick manufacturers in Neyveli Zone, including Trichy, Perambalur and Pudukkottai, with member contact details.',
    h1: 'Fly Ash Brick Manufacturers in Neyveli Zone',
    intro:
      'Find fly ash brick manufacturers across Trichy, Perambalur, Pudukkottai, Cuddalore, Thanjavur and Ariyalur under the Neyveli Zone of TNFAPMFRA. Explore our member directory and connect with manufacturers directly.'
  },
  {
    path: '/members/chennai',
    title: 'Fly Ash Brick Manufacturers in Chennai Zone | TNFAPMFRA',
    description:
      'Find 38 fly ash brick manufacturers in Chennai Zone, covering Kanchipuram, Thiruvallur and Chengalpattu, with member contact details.',
    h1: 'Fly Ash Brick Manufacturers in Chennai Zone',
    intro:
      'Find fly ash brick manufacturers across Chennai, Kanchipuram, Thiruvallur and Chengalpattu under the Chennai Zone of TNFAPMFRA. Explore our member directory and connect with manufacturers directly for your construction requirements.'
  },
  {
    path: '/gallery',
    title: 'Fly Ash Brick Manufacturers Association Gallery | TNFAPMFRA',
    description:
      'Explore the TNFAPMFRA gallery featuring fly ash brick manufacturers, association members and member photographs from across Tamil Nadu.',
    h1: 'Our Gallery',
    intro:
      'Explore our gallery of fly ash brick manufacturers who are members of TNFAPMFRA, representing different districts and zones across Tamil Nadu.'
  },
  {
    path: '/blogs',
    title: 'Fly Ash Bricks Blog & Guides | TNFAPMFRA',
    description:
      'Explore expert guides from TNFAPMFRA on fly ash bricks, raw materials, 7-step manufacturing, IS 12894 & IS 16720 standards, and Tamil Nadu construction.',
    h1: 'Fly Ash Bricks Knowledge Hub & Blogs',
    intro:
      'Technical guides, manufacturing insights, Indian Standards, and sustainable construction resources curated by the Tamil Nadu Fly Ash Product Manufacturer Association (TNFAPMFRA).'
  },
  {
    path: '/blogs/top-10-benefits-of-using-fly-ash-bricks-in-construction',
    title: 'Top 10 Benefits of Using Fly Ash Bricks in Construction | TNFAPMFRA',
    description:
      'Discover the top 10 benefits of using fly ash bricks in construction, eco-friendly advantages, IS 12894 & IS 16720 standards, and key buying factors from TNFAPMFRA.',
    h1: 'Top 10 Benefits of Using Fly Ash Bricks in Construction',
    intro:
      'In this blog, the Tamil Nadu Fly Ash Product Manufacturer Association (TNFAPMFRA) explains the top 10 advantages of fly ash bricks, their applications and the factors to consider before choosing them.'
  },
  {
    path: '/blogs/what-are-fly-ash-bricks-and-how-are-they-made',
    title: 'What Are Fly Ash Bricks and How Are They Made? | TNFAPMFRA',
    description:
      'Learn what fly ash bricks are, the raw materials used, the 7-step manufacturing process, IS 12894 & IS 16720 quality standards, and how they compare with traditional clay bricks.',
    h1: 'What Are Fly Ash Bricks and How Are They Made?',
    intro:
      'In this article, the Tamil Nadu Fly Ash Product Manufacturer Association (TNFAPMFRA) explains the fly ash brick manufacturing process, the raw materials involved, the characteristics of these bricks and their role in the construction industry.'
  },
  {
    path: '/contact-us',
    title: 'Contact Us | TamilNadu Flyash Product Manufacturer Association',
    description:
      'Contact TNFAPMFRA for fly ash brick manufacturer enquiries, association membership information and connections with manufacturers across Tamil Nadu.',
    h1: 'Contact Tamil Nadu Fly Ash Product Manufacturer Association',
    intro:
      'Looking to connect with fly ash brick manufacturers across Tamil Nadu? Contact TNFAPMFRA with your project location, brick requirements and quantity. Our team will help you connect with suitable member manufacturers.'
  }
];

const escapeHtml = (str) =>
  str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const navHtml = [
  '<nav aria-label="Primary">',
  '<a href="/">Home</a> | ',
  '<a href="/aboutus">About Us</a> | ',
  '<a href="/members">Members</a> | ',
  '<a href="/members/mettur">Mettur Zone</a> | ',
  '<a href="/members/tuticorin">Tuticorin Zone</a> | ',
  '<a href="/members/neyveli">Neyveli Zone</a> | ',
  '<a href="/members/chennai">Chennai Zone</a> | ',
  '<a href="/gallery">Gallery</a> | ',
  '<a href="/blogs">Blogs</a> | ',
  '<a href="/contact-us">Contact Us</a>',
  '</nav>'
].join('');

const renderRouteHtml = (route) => {
  const canonicalUrl = `${baseUrl}${route.path}`;
  const safeTitle = escapeHtml(route.title);
  const safeDesc = escapeHtml(route.description);
  const safeH1 = escapeHtml(route.h1);
  const safeIntro = escapeHtml(route.intro);
  const rootContent = `<div id="root"><main style="font-family:'Plus Jakarta Sans',sans-serif;max-width:1200px;margin:40px auto;padding:0 20px;color:#0f172a"><h1>${safeH1}</h1><p>${safeIntro}</p>${navHtml}</main></div>`;

  return baseHtml
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${canonicalUrl}"/>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${safeDesc}"/>`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${safeTitle}"/>`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${safeDesc}"/>`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${canonicalUrl}"/>`)
    .replace(/<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`)
    .replace(/<div id="root"><\/div>/, rootContent);
};

// Update root index.html with semantic fallback content too
fs.writeFileSync(indexHtmlPath, renderRouteHtml(homeRoute), 'utf8');

routes.forEach((route) => {
  const html = renderRouteHtml(route);
  const cleanRel = route.path.replace(/^\/+/, '');

  // Write <route>.html (serves 200 OK without trailing slash on GitHub Pages)
  const htmlFile = path.join(buildDir, `${cleanRel}.html`);
  fs.mkdirSync(path.dirname(htmlFile), { recursive: true });
  fs.writeFileSync(htmlFile, html, 'utf8');

  // Write <route>/index.html (serves 200 OK with trailing slash on GitHub Pages)
  const dirIndexFile = path.join(buildDir, cleanRel, 'index.html');
  fs.mkdirSync(path.dirname(dirIndexFile), { recursive: true });
  fs.writeFileSync(dirIndexFile, html, 'utf8');
});

console.log(`Generated static route HTML files for ${routes.length + 1} routes.`);
