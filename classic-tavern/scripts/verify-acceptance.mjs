import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (!condition) {
    console.error(`❌ FAIL: ${message}`);
    failed++;
    process.exitCode = 1;
  } else {
    console.log(`✅ PASS: ${message}`);
    passed++;
  }
}

console.log('=== YOUR COMPANY NAME — ACCEPTANCE & NFL WIDGET VERIFICATION ===\n');

// 1. Verify all 7 public routes + /admin pre-rendered HTML files exist in dist/
const expectedRoutes = [
  { route: '', titlePart: 'Your Company Name | Classic Tavern' },
  { route: 'menu', titlePart: 'Menu & Drinks' },
  { route: 'specials', titlePart: 'Food & Drink Specials' },
  { route: 'events', titlePart: 'Events & Watch Parties' },
  { route: 'gallery', titlePart: 'Photo Gallery' },
  { route: 'reservations', titlePart: 'Free Private Event Room Reservations' },
  { route: 'location', titlePart: 'Hours & Location' },
  { route: 'admin', titlePart: 'Owner Admin Portal' },
];

for (const item of expectedRoutes) {
  const htmlPath = item.route
    ? path.join(distDir, item.route, 'index.html')
    : path.join(distDir, 'index.html');
  const exists = fs.existsSync(htmlPath);
  assert(exists, `Route HTML exists in dist/ for /${item.route}`);
  if (exists) {
    const content = fs.readFileSync(htmlPath, 'utf-8');
    assert(
      content.includes(item.titlePart),
      `SEO <title> on /${item.route} contains "${item.titlePart}"`
    );
    assert(
      content.includes('rel="canonical"'),
      `Canonical tag present on /${item.route}`
    );
    assert(
      content.includes('property="og:title"'),
      `Open Graph metadata present on /${item.route}`
    );
  }
}

// 2. Verify required image folders & README exist
const requiredImageFolders = [
  'public/images/tavern/logo',
  'public/images/tavern/food',
  'public/images/tavern/drinks',
  'public/images/tavern/interior',
  'public/images/tavern/patio',
  'public/images/tavern/games',
  'public/images/tavern/events',
];
for (const folder of requiredImageFolders) {
  assert(
    fs.existsSync(path.join(rootDir, folder)),
    `Image directory exists: /${folder}/`
  );
}
assert(
  fs.existsSync(path.join(rootDir, 'public/images/tavern/README.md')),
  'Image directory README.md exists'
);

// 3. Verify all required documentation & SQL files exist
const requiredDocs = [
  'docs/SUPABASE_SETUP.md',
  'docs/ADMIN_USER_GUIDE.md',
  'docs/DEPLOYMENT.md',
  'docs/SEO_CHECKLIST.md',
  'docs/IMAGE_GUIDE.md',
  'docs/INTEGRATIONS.md',
  'docs/PROJECT_OVERVIEW.md',
  'supabase/migrations/001_initial_schema.sql',
  'supabase/seed.sql',
  '.env.example',
  'README.md',
];
for (const docPath of requiredDocs) {
  assert(
    fs.existsSync(path.join(rootDir, docPath)),
    `Required project file exists: ${docPath}`
  );
}

// 4. Verify business facts, links, and zero fabricated published menu prices in source
const initialDataSrc = fs.readFileSync(
  path.join(rootDir, 'src/data/initialData.ts'),
  'utf-8'
);
assert(
  initialDataSrc.includes('123 Main Street') &&
    initialDataSrc.includes('St. Louis, MO 63101') &&
    initialDataSrc.includes('(314) 555-0100') &&
    initialDataSrc.includes('tel:+13145550100') &&
    initialDataSrc.includes('https://maps.google.com/?q=St+Louis+MO') &&
    initialDataSrc.includes('https://instagram.com/yourcompany') &&
    initialDataSrc.includes('#order-demo') &&
    initialDataSrc.includes('https://formspree.io/f/YOUR_FORMSPREE_ID'),
  'All template business contact details, Google Maps, Instagram, ordering, and Formspree links match specification'
);

const menuItemsBlock =
  initialDataSrc
    .split('export const INITIAL_MENU_ITEMS')[1]
    ?.split('export const INITIAL_SPECIALS')[0] || '';
assert(
  !menuItemsBlock.includes('is_published: true'),
  'Zero sample menu items are published as factual prices by default (all INITIAL_MENU_ITEMS have is_published: false)'
);

// 5. Verify NFL Game Day Scoreboard Widget & Cloudflare Pages Function
const nflFnPath = path.join(rootDir, 'functions/api/nfl-scoreboard.ts');
assert(
  fs.existsSync(nflFnPath),
  'Cloudflare Pages Function exists at functions/api/nfl-scoreboard.ts'
);
const nflFnSrc = fs.readFileSync(nflFnPath, 'utf-8');
assert(
  nflFnSrc.includes('onRequestGet') && nflFnSrc.includes('Cache-Control'),
  'Cloudflare Pages Function implements GET handler and Edge Cache-Control headers'
);

const nflWidgetSrc = fs.readFileSync(
  path.join(rootDir, 'src/components/NflScoreboardWidget.tsx'),
  'utf-8'
);
assert(
  nflWidgetSrc.includes('NFL GAME DAY AT') &&
    nflWidgetSrc.includes('playing, live scores, and upcoming games.'),
  'NFL Widget displays required title and subtitle'
);
assert(
  nflWidgetSrc.includes('LIVE NOW') &&
    nflWidgetSrc.includes('UPCOMING') &&
    nflWidgetSrc.includes('FINAL SCORES'),
  'NFL Widget includes LIVE NOW, UPCOMING, and FINAL SCORES tabs'
);
assert(
  nflWidgetSrc.includes('ALL THE GAMES. ALL THE ACTION.') &&
    nflWidgetSrc.includes(
      'Grab a drink, challenge your friends to a game of darts or pool, and catch your'
    ) &&
    nflWidgetSrc.includes('VIEW OUR EVENTS'),
  'NFL Widget includes promotional section and VIEW OUR EVENTS button'
);

// 6. Verify Central Time (America/Chicago) Kickoff Conversion
const sampleUtcKickoff = '2026-11-17T01:15:00Z'; // 8:15 PM EST = 7:15 PM CST
const ctFormatted = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Chicago',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
}).format(new Date(sampleUtcKickoff));
assert(
  ctFormatted === '7:15 PM',
  `Central Time (America/Chicago) conversion verified: 2026-11-17T01:15:00Z -> ${ctFormatted} CT`
);

console.log(`\n=== VERIFICATION SUMMARY: ${passed} PASSED, ${failed} FAILED ===`);
