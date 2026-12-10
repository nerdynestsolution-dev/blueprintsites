import fs from 'node:fs';
import path from 'node:path';

/**
 * Post-build SEO pre-render script for Cloudflare Pages / static edge hosting.
 * Generates route-specific index.html files for each public page with unique
 * <title>, <meta name="description">, <link rel="canonical">, and Open Graph tags
 * so search crawlers receive page-specific SEO metadata even without executing JS.
 */
const distDir = path.resolve(process.cwd(), 'dist');
const baseHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(baseHtmlPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(baseHtmlPath, 'utf-8');
const baseUrl = 'https://yourcompanyname.com';

const routes = [
  {
    route: 'menu',
    title: 'Menu & Drinks | Your Company Name — Classic Tavern & Event Room (St. Louis, MO)',
    description:
      'Explore the full kitchen menu and rotating draft beer selection at Your Company Name — Classic Tavern & Event Room (123 Main Street, St. Louis, MO 63101). Download our printable PDF menu or order online.',
    robots: 'index, follow',
  },
  {
    route: 'specials',
    title: 'Food & Drink Specials | Your Company Name — Classic Tavern & Event Room',
    description:
      'Check out current food and drink specials, game-day bucket deals, and rotating draft offers at Your Company Name — Classic Tavern & Event Room (123 Main Street, St. Louis, MO 63101).',
    robots: 'index, follow',
  },
  {
    route: 'events',
    title: 'Events & Watch Parties | Your Company Name — Classic Tavern & Event Room',
    description:
      'Upcoming sports watch parties, football events, holiday parties, costume contests, and community gatherings at Your Company Name — Classic Tavern & Event Room (123 Main Street, St. Louis, MO 63101).',
    robots: 'index, follow',
  },
  {
    route: 'gallery',
    title: 'Photo Gallery | Your Company Name — Classic Tavern & Event Room',
    description:
      'Browse photos of our classic tavern interior, 40+ TVs, heated covered outdoor patio, pool tables, shuffleboard, darts, food, and cold drinks at 123 Main Street, St. Louis, MO 63101.',
    robots: 'index, follow',
  },
  {
    route: 'reservations',
    title: 'Free Private Event Room Reservations | Your Company Name',
    description:
      'Reserve the FREE private event room (accommodates ~60 guests) at Your Company Name — Classic Tavern & Event Room (123 Main Street, St. Louis, MO 63101). Call (314) 555-0100 or submit an online inquiry.',
    robots: 'index, follow',
  },
  {
    route: 'location',
    title: 'Hours & Location | Your Company Name (123 Main Street, St. Louis, MO)',
    description:
      'Visit Your Company Name — Classic Tavern & Event Room at 123 Main Street, St. Louis, MO 63101. Open daily 11:00 AM – 1:30 AM. Cash only with ATM on-site. Call (314) 555-0100 or get directions.',
    robots: 'index, follow',
  },
  {
    route: 'admin',
    title: 'Owner Admin Portal | Your Company Name',
    description:
      'Password-protected administrator portal for Your Company Name — Classic Tavern & Event Room.',
    robots: 'noindex, nofollow',
  },
];

for (const page of routes) {
  const canonicalUrl = `${baseUrl}/${page.route}`;
  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${page.title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${page.description}" />`
    )
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
      `<meta name="robots" content="${page.robots}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s+id="canonical-link"\s*\/>/,
      `<link rel="canonical" href="${canonicalUrl}" id="canonical-link" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${page.title}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${page.description}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    );

  const routeDir = path.join(distDir, page.route);
  fs.mkdirSync(routeDir, { recursive: true });
  fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf-8');
}

console.log(`Pre-rendered static SEO HTML for ${routes.length} routes in dist/`);
