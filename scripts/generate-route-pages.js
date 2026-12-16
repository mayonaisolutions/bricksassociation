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

const routes = [
  {
    path: '/aboutus',
    title: 'About Us | TamilNadu Flyash Product Manufacturer Association',
    description:
      "Discover TNFAPMFRA, Tamil Nadu's fly ash brick manufacturers association, promoting eco-friendly brick manufacturing and sustainable construction practices."
  },
  {
    path: '/members',
    title: 'Members Directory | TamilNadu Flyash Product Manufacturer Association',
    description:
      'Find TNFAPMFRA association members and fly ash brick manufacturers across Tamil Nadu, including Mettur, Chennai, Neyveli and Tuticorin zones.'
  },
  {
    path: '/members/mettur',
    title: 'Fly Ash Brick Manufacturers in Mettur | TNFAPMFRA Members',
    description:
      'Find fly ash brick manufacturers in Mettur. Explore TNFAPMFRA members, company details, contact numbers and addresses.'
  },
  {
    path: '/members/tuticorin',
    title: 'Fly Ash Brick Manufacturers in Tuticorin Zone | TNFAPMFRA',
    description:
      'Explore 68 fly ash brick manufacturers in Tuticorin Zone, including Thoothukudi, Madurai, Virudhunagar and Tenkasi, with contact numbers.'
  },
  {
    path: '/members/neyveli',
    title: 'Fly Ash Brick Manufacturers in Neyveli Zone | TNFAPMFRA',
    description:
      'Find 35 fly ash brick manufacturers in Neyveli Zone, including Trichy, Perambalur and Pudukkottai, with member contact details.'
  },
  {
    path: '/members/chennai',
    title: 'Fly Ash Brick Manufacturers in Chennai Zone | TNFAPMFRA',
    description:
      'Find 38 fly ash brick manufacturers in Chennai Zone, covering Kanchipuram, Thiruvallur and Chengalpattu, with member contact details.'
  },
  {
    path: '/gallery',
    title: 'Fly Ash Brick Manufacturers Association Gallery | TNFAPMFRA',
    description:
      'Explore the TNFAPMFRA gallery featuring fly ash brick manufacturers, association members and member photographs from across Tamil Nadu.'
  },
  {
    path: '/contact-us',
    title: 'Contact Us | TamilNadu Flyash Product Manufacturer Association',
    description:
      'Contact TNFAPMFRA for fly ash brick manufacturer enquiries, association membership information and connections with manufacturers across Tamil Nadu.'
  }
];

const escapeHtml = (str) =>
  str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const renderRouteHtml = (route) => {
  const canonicalUrl = `${baseUrl}${route.path}`;
  const safeTitle = escapeHtml(route.title);
  const safeDesc = escapeHtml(route.description);

  return baseHtml
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${canonicalUrl}"/>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${safeDesc}"/>`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${safeTitle}"/>`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${safeDesc}"/>`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${canonicalUrl}"/>`)
    .replace(/<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`);
};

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

console.log(`Generated static route HTML files for ${routes.length} routes.`);
