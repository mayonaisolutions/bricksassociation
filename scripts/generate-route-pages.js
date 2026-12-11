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
      'Learn about the TamilNadu Flyash Product Manufacturer Association, our mission for sustainable building practices, and our commitment to eco-friendly fly ash brick manufacturing.'
  },
  {
    path: '/members',
    title: 'Members Directory | TamilNadu Flyash Product Manufacturer Association',
    description:
      'Browse verified fly ash bricks manufacturers and association members across Tamil Nadu zone-wise: Mettur, Neyveli, Chennai, and Tuticorin.'
  },
  {
    path: '/members/mettur',
    title: 'Mettur Zone Members | TamilNadu Flyash Product Manufacturer Association',
    description:
      'Browse verified fly ash bricks manufacturers and association members in Mettur Zone, Tamil Nadu.'
  },
  {
    path: '/members/tuticorin',
    title: 'Tuticorin Zone Members | TamilNadu Flyash Product Manufacturer Association',
    description:
      'Browse verified fly ash bricks manufacturers and association members in Tuticorin Zone, Tamil Nadu.'
  },
  {
    path: '/members/neyveli',
    title: 'Neyveli Zone Members | TamilNadu Flyash Product Manufacturer Association',
    description:
      'Browse verified fly ash bricks manufacturers and association members in Neyveli Zone, Tamil Nadu.'
  },
  {
    path: '/members/chennai',
    title: 'Chennai Zone Members | TamilNadu Flyash Product Manufacturer Association',
    description:
      'Browse verified fly ash bricks manufacturers and association members in Chennai Zone, Tamil Nadu.'
  },
  {
    path: '/gallery',
    title: 'Gallery | TamilNadu Flyash Product Manufacturer Association',
    description:
      'Explore our full gallery of fly ash brick products and regional manufacturing unit images.'
  },
  {
    path: '/contact-us',
    title: 'Contact Us | TamilNadu Flyash Product Manufacturer Association',
    description:
      'Contact the TamilNadu Flyash Product Manufacturer Association to coordinate fly ash brick supply, grades, and enquiries across Tamil Nadu.'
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
