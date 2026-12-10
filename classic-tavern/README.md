# Your Company Name — Classic Tavern & Event Room

Complete, production-ready, mobile-first website and owner Admin Dashboard template for **Your Company Name** (**Classic Tavern & Event Room**) at **123 Main Street, St. Louis, MO 63101** (`(314) 555-0100`).

---

## Key Features

- **7 Public Pages + Password-Protected Owner Admin Dashboard (`/admin`):**
  1. **Home (`/`)** — Hero, 5 business highlights, 40+ TVs & major sports packages, full kitchen showcase, heated covered outdoor patio section, pool/shuffleboard/darts/Golden Tee grid, FREE ~60-guest event room callout, Instagram preview, and final CTA.
  2. **Menu & Drinks (`/menu`)** — Sticky category jump bar, Rotating Draft Beer spotlight, dynamic Printable Menu PDF download (`jspdf`), and strict safeguard against displaying unverified placeholder prices.
  3. **Specials (`/specials`)** — Featured specials, active status indicators, automatic expiration hiding, and an attractive chalkboard empty state when no specials are active online.
  4. **Events (`/events`)** — Live NFL scoreboard widget, chronologically sorted upcoming events, automatic Past Events archive (with admin hide toggle), and official Instagram link.
  5. **Photo Gallery (`/gallery`)** — Filterable across 6 categories (`Food`, `Drinks`, `Bar Interior`, `Outdoor Patio`, `Pool & Games`, `Events`), responsive grid, keyboard-accessible full-screen lightbox, and transparent placeholder badging.
  6. **Reservations (`/reservations`)** — Dedicated exclusively to the **FREE ~60-guest Private Event Room** with full client-side validation, honeypot spam protection, and Formspree submission.
  7. **Hours & Location (`/location`)** — Live St. Louis Central Time open/closed indicator (handling the `11:00 AM – 1:30 AM` after-midnight close), configurable kitchen hours note, prominent **CASH ONLY (ATM On-Site)** banner, and embedded Google Map for `123 Main Street, St. Louis, MO 63101`.
  8. **Owner Admin Portal (`/admin`)** — Manage menu categories & items, specials, events, gallery uploads, and business hours/settings without touching source code.

---

## Quick Start (Local Development)

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Copy environment variable template
cp .env.example .env.local

# 3. Start local development server
npm run dev

# 4. Build production bundle + pre-rendered SEO route HTML
npm run build
```

---

## Documentation Index

- **[Supabase Setup Guide (`docs/SUPABASE_SETUP.md`)](./docs/SUPABASE_SETUP.md)** — 18-step beginner-friendly setup guide for Supabase Database, Auth, RLS, and Storage.
- **[Owner Admin User Guide (`docs/ADMIN_USER_GUIDE.md`)](./docs/ADMIN_USER_GUIDE.md)** — Non-technical guide for logging in and updating menu items, specials, events, photos, and hours.
- **[Cloudflare Deployment Guide (`docs/DEPLOYMENT.md`)](./docs/DEPLOYMENT.md)** — Exact steps to deploy on Cloudflare Pages.
- **[Local SEO Checklist (`docs/SEO_CHECKLIST.md`)](./docs/SEO_CHECKLIST.md)** — St. Louis local SEO implementation & launch checklist.
- **[Image & Photography Guide (`docs/IMAGE_GUIDE.md`)](./docs/IMAGE_GUIDE.md)** — Folder structure (`/public/images/tavern/`) and instructions for replacing placeholder photos and logo.
- **[External Integrations Guide (`docs/INTEGRATIONS.md`)](./docs/INTEGRATIONS.md)** — Online ordering, Formspree, Google Maps, and Instagram configuration.
- **[Project Overview (`docs/PROJECT_OVERVIEW.md`)](./docs/PROJECT_OVERVIEW.md)** — Architecture and repository map.
