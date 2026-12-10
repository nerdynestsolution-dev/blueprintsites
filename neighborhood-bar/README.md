# 🍺 Your Company Name

> **Neighborhood Bar & Fusion Kitchen**  
> 123 Main Street, St. Louis, MO 63101 • (314) 555-0100 • Cash Bar (ATM On-Site)

A lightning-fast, production-ready website built with **Astro (v7)** and **Tailwind CSS**, designed with an authentic, gritty dive bar aesthetic and configured for zero-latency deployment on **Cloudflare Pages**.

👉 **Need to edit menus, photos, events, or hours?** Read the [Maintenance Guide (INSTRUCTIONS.md)](./INSTRUCTIONS.md).

---

## 🛠️ Tech Stack & Architecture

- **Framework**: [Astro](https://astro.build/) (Static Site Generation / Content Layer)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with customized dive bar color palette (`dive-dark`, `neon-amber`, `neon-red`, `neon-blue`)
- **Typography**: Display typography via *Bebas Neue*, clean monospace accents via *JetBrains Mono*, and body text via *Space Grotesk*
- **Content Management**: Flat-file decoupled content using Astro Content Collections (`src/content/menu/` and `src/content/events/`)
- **Image Optimization**: Astro `<Image />` component with automatic WebP conversion and responsive `srcset`
- **Hosting Target**: [Cloudflare Pages](https://pages.cloudflare.com/) (Edge CDN, 0ms TTFB, immutable static asset caching)
- **SEO & Local Schema**: Valid `BarOrPub` and `Restaurant` Schema.org JSON-LD, OpenGraph tags, sitemap, and robots.txt

---

## 📂 Project Structure

```text
neighborhood-bar-template/
├── INSTRUCTIONS.md                  # 📖 Complete guide for editing menu, drinks, events, photos & hours
├── public/
│   ├── _headers                     # Cloudflare Pages edge caching & security headers
│   ├── favicon.svg                  # Custom neon dive logo favicon
│   ├── robots.txt                   # Crawler rules pointing to sitemap-index.xml
│   └── images/
│       └── gallery/                 # Public fallbacks / direct image assets
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── gallery/             # 📸 Drop photo files here for automatic Astro optimization
│   │       │   ├── dive-bar-interior.jpg
│   │       │   ├── korean-fried-wings.jpg
│   │       │   └── pool-table-game-room.jpg
│   │       └── hero/
│   │           └── hero-bar.jpg     # Front hero bar photo
│   ├── components/
│   │   ├── Navigation.astro         # Sticky header, brand logo, mobile drawer
│   │   ├── Footer.astro             # Hours summary, cash badge, Instagram link, address
│   │   ├── MobileQuickBar.astro     # Sticky 1-tap mobile bottom bar (Menu, Map, Call, Events)
│   │   ├── MenuCard.astro           # Food/drink cards with spice meter & tags
│   │   ├── EventCard.astro          # Weekly & special event cards with drink specials
│   │   ├── PhotoGallery.astro       # Filterable photo grid with zero-dependency Lightbox
│   │   ├── LiveHoursStatus.astro    # Real-time open/closed status for St. Louis timezone
│   │   └── ContactModal.astro       # Patio booking & inquiries modal
│   ├── content/
│   │   ├── menu/                    # 🍔 Flat-file markdown items for food, beer, cocktails, combos
│   │   │   ├── korean-cheese-dog.md
│   │   │   ├── grilled-cheese-burger.md
│   │   │   ├── ogx-wings.md
│   │   │   ├── bulgogi-quesadilla.md
│   │   │   └── neighborhood-special.md
│   │   └── events/                  # 🗓️ Flat-file markdown items for weekly events
│   │       ├── tuesday-free-pool.md
│   │       ├── wednesday-trivia.md
│   │       ├── friday-karaoke.md
│   │       └── sunday-patio-sessions.md
│   ├── data/
│   │   └── barInfo.ts               # Centralized bar hours, geo coordinates, phone, happy hour
│   ├── layouts/
│   │   └── Layout.astro             # Root layout with SEO, OpenGraph, JSON-LD Schema
│   ├── pages/
│   │   ├── index.astro              # Home: Hero, amenities, top picks, hours, interactive map
│   │   ├── menu.astro               # Menu: Category tabs, Happy Hour card, late night notice
│   │   ├── events.astro             # Events: Weekly recurring & special tournaments
│   │   ├── gallery.astro            # Gallery: Full-screen interactive lightbox & filter tabs
│   │   └── 404.astro                # Dive-themed "Last Call!" error page
│   ├── styles/
│   │   └── global.css               # Dive bar theme, neon text/box glow, grain overlay
│   └── content.config.ts            # Astro Content Layer collection definitions
├── astro.config.mjs                 # Astro config with Tailwind and Sitemap integrations
├── tailwind.config.mjs              # Custom dive palette & font configurations
└── package.json
```

---

## 📝 How to Edit Content (No HTML Required)

### 1. Adding or Editing Menu Items
Create or edit any `.md` file in `src/content/menu/`:

```yaml
---
title: "Bulgogi Ribeye Cheesesteak"
koreanTitle: "불고기 치즈스테이크"
category: "korean-fusion" # 'korean-fusion' | 'beer' | 'cocktails' | 'combos'
price: "$14.00"
spicyLevel: 1             # 0: None, 1: Mild, 2: Spicy, 3: Hot
isPopular: true           # Displays "★ House Favorite" badge
isLateNight: true         # Displays "🌙 Late Night" badge
tags: ["Chef Special", "Must Try"]
dietary: []               # e.g. ["Vegetarian Friendly"]
order: 2                  # Sort position
---
Thinly shaved ribeye marinated for 24 hours in pear-soy-garlic nectar, griddled hot with caramelized house kimchi and sweet onions...
```

### 2. Adding or Editing Events
Create or edit any `.md` file in `src/content/events/`:

```yaml
---
title: "Free Pool & Industry Night"
dayOfWeek: "Every Tuesday"
time: "7:00 PM - 1:30 AM"
category: "weekly"        # 'weekly' | 'special'
specials: "$2.50 Stag Cans • $3 Well Drinks • Free Pool Tables All Night"
isFeatured: true
badge: "Every Tuesday"
order: 1
---
No quarters, no timers. Free table play all night on our regulation bar table. Challenge the table or play with friends.
```

### 3. Swapping or Adding Photos
Drop any `.jpg`, `.jpeg`, `.png`, or `.webp` file into `src/assets/images/gallery/`.  
Astro automatically detects the file, optimizes it into responsive WebP formats, generates blur placeholders, and renders it in the interactive lightbox grid on `/gallery`!

---

## 🚀 Local Development

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Build for production (outputs to ./dist)
npm run build

# 4. Preview the production build locally
npm run preview
```

---

## ☁️ Cloudflare Pages Deployment

### Option A: Git Integration (Recommended)
1. Push this repository to GitHub or GitLab.
2. In the **Cloudflare Dashboard**, navigate to **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
3. Select the repository and configure build settings:
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Environment variables**: Node version `NODE_VERSION = 22.12.0` (or higher)
4. Click **Save and Deploy**. Cloudflare builds and serves your site instantly across 300+ edge data centers.

### Option B: Direct CLI Deployment via Wrangler
```bash
# 1. Build static output
npm run build

# 2. Deploy directly using Wrangler
npx wrangler pages deploy dist --project-name=your-company-name
```
