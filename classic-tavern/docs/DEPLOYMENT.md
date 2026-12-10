# Cloudflare Deployment Guide — Your Company Name

This application uses a **Vite + React 19 + TypeScript + Pre-Rendered Route HTML** architecture specifically engineered for zero-friction, edge-cached deployment on **Cloudflare Pages** (or Cloudflare Workers Static Assets).

---

## Why This Architecture Excels on Cloudflare

1. **Static Edge Pre-Rendering (`scripts/prerender-seo.mjs`):**
   During `npm run build`, the build pipeline compiles TypeScript, bundles assets with code-splitting (`vendor`, `supabase`, `pdf`), and generates route-specific HTML files (`dist/index.html`, `dist/menu/index.html`, `dist/specials/index.html`, `dist/events/index.html`, `dist/gallery/index.html`, `dist/reservations/index.html`, `dist/location/index.html`, `dist/admin/index.html`) with each page's exact `<title>`, `<meta name="description">`, `<link rel="canonical">`, and Open Graph metadata baked into static HTML.
2. **Native Cloudflare Routing (`public/_redirects` & `public/_headers`):**
   Cloudflare Pages automatically reads `dist/_redirects` and `dist/_headers` to enforce security headers (`X-Frame-Options`, `X-Content-Type-Options`, `X-Robots-Tag: noindex` on `/admin`), long-term immutable caching for `/images/*`, and SPA fallback routing.
3. **Dynamic Live Data via Supabase:**
   Once loaded in the browser, the app fetches live published menu items, specials, events, gallery photos, and business settings directly from Supabase over HTTPS.

---

## Option A: Deploy via Cloudflare Dashboard (Git Integration — Recommended)

1. Push this repository to **GitHub** or **GitLab**.
2. Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and select **Workers & Pages** &rarr; **Create application** &rarr; **Pages** &rarr; **Connect to Git**.
3. Select your repository and configure the build settings:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node.js version:** `20` or `22` (set `NODE_VERSION = 22` in Environment Variables if needed)
4. Expand **Environment variables (advanced)** and add:
   - `VITE_SUPABASE_URL` = `https://YOUR_PROJECT_ID.supabase.co`
   - `VITE_SUPABASE_ANON_KEY` = `YOUR_SUPABASE_ANON_PUBLISHABLE_KEY`
   - `VITE_FORMSPREE_ENDPOINT` = `https://formspree.io/f/YOUR_FORMSPREE_ID` *(or your live Formspree form ID)*
   - `VITE_SQUARE_ORDERING_URL` = `#order-demo` *(or your live online ordering link)*
   - `VITE_SITE_URL` = `https://yourcompanyname.com`
5. Click **Save and Deploy**.
6. Once deployed, go to **Custom domains** in your Cloudflare Pages project to attach your production domain (e.g., `yourcompanyname.com`).

---

## Option B: Deploy via Wrangler CLI

You can also deploy directly from your terminal using Cloudflare's `wrangler` CLI:

```bash
# 1. Build the production bundle & pre-rendered SEO routes
npm run build

# 2. Deploy the dist/ directory to Cloudflare Pages
npx wrangler pages deploy dist --project-name=classic-tavern-blueprint
```

---

## Post-Deployment Verification Checklist

1. Open your live Cloudflare URL and verify all 7 navigation links (`/`, `/menu`, `/specials`, `/events`, `/gallery`, `/reservations`, `/location`).
2. Click **ORDER NOW** in the header and confirm it opens your Square ordering URL in a new tab.
3. Visit `/admin`, sign in with your administrator account, and verify that creating or updating a special or menu item reflects immediately on the public site.
4. Check `https://your-domain.com/sitemap.xml` and `https://your-domain.com/robots.txt`.
