# Your Company Name — Sports Bar & Watch Party Venue

High-performance, multi-page static website (SSG) built with **Astro**, **Tailwind CSS**, and **Lucide Icons** for **Your Company Name** (`123 Main Street, St. Louis, MO 63101`), engineered for ultra-fast edge delivery on **Cloudflare Pages**.

## Quick Start

```bash
# Install dependencies
npm install

# Start local development server (http://localhost:4321)
npm run dev

# Build static production bundle into ./dist
npm run build

# Preview production build locally
npm run preview
```

## Updating Menu, Events, Specials & Hours (No Code Required)

All dynamic bar content lives in clean, modular JSON files inside `src/data/`:

- **`src/data/menu.json`**: Update food & drink categories (`Shareables`, `Salads, Wraps, Sandwiches & Pizza`, `Specialty Cocktails`, `Craft Mocktails & Beverages`, `Drafts, Bottles & Cans`, `Wines & Energy Bombs`), wing flavors, prices, descriptions, and the online ordering URL (`#order-demo`).
- **`src/data/events.json`**: Update watch party schedules (College Football Saturdays, NFL Sunday Ticket & RedZone, UFC PPVs, F1 Grand Prix, Soccer, Baseball/Hockey, and Weekly Bar Events).
- **`src/data/specials.json`**: Update Monday–Friday Happy Hour (`3:00 PM – 6:00 PM`), discounted bar bites, Game Day specials, weekly operating hours, address, phone number, and Google Maps URLs.
- **`src/data/gallery.json`**: Add or update masonry photo gallery cards and tags.

## Cloudflare Pages Deployment Settings

- **Framework Preset**: `Astro`
- **Build Command**: `npm run build`
- **Build Output Directory**: `dist`
- **Node.js Version**: `20` or `22`
