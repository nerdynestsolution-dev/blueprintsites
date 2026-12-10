# Project Overview & Architecture — Your Company Name

**Business Name:** Your Company Name  
**Subtitle:** Classic Tavern & Event Room  
**Location:** 123 Main Street, St. Louis, MO 63101  
**Phone:** (314) 555-0100 (`tel:+13145550100`)  
**Email:** info@yourcompanyname.com  

---

## 1. Executive Summary

This project delivers a complete, production-ready, mobile-first website and owner content management portal for **Your Company Name** (**Classic Tavern & Event Room**). It combines neighborhood tavern character with modern performance, local SEO, dynamic PDF menu generation, and a non-technical owner Admin Dashboard backed by **Supabase**.

---

## 2. Technical Stack

- **Frontend Framework:** React 19 + TypeScript + Vite 6
- **Routing:** React Router v7 (`BrowserRouter`) + build-time static route HTML pre-rendering (`scripts/prerender-seo.mjs`)
- **Styling:** Tailwind CSS 3 (`charcoal`, `barRed`, `amberGold`, `warmWhite`, `warmGray` custom palette + `Oswald`, `Inter`, and `JetBrains Mono` typography)
- **Backend / Database / Auth / Storage:** Supabase (`@supabase/supabase-js`) with PostgreSQL Row-Level Security (RLS) and `tavern-media` public image bucket
- **Printable PDF Generation:** `jspdf` (`src/utils/menuPdfGenerator.ts`)
- **Icons:** `lucide-react`
- **Event Room Inquiry Form:** Formspree (`https://formspree.io/f/YOUR_FORMSPREE_ID`)
- **Online Ordering:** Configurable Online Ordering Link (`#order-demo`)
- **Target Hosting:** Cloudflare Pages / Cloudflare Workers Static Assets

---

## 3. Repository Structure

```text
TavernBlueprint/
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
├── README.md
├── docs/
│   ├── ADMIN_USER_GUIDE.md
│   ├── DEPLOYMENT.md
│   ├── IMAGE_GUIDE.md
│   ├── INTEGRATIONS.md
│   ├── PROJECT_OVERVIEW.md
│   ├── SEO_CHECKLIST.md
│   └── SUPABASE_SETUP.md
├── public/
│   ├── _headers
│   ├── _redirects
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/
│       └── tavern/
│           ├── README.md
│           ├── logo/
│           ├── food/
│           ├── drinks/
│           ├── interior/
│           ├── patio/
│           ├── games/
│           └── events/
├── scripts/
│   └── prerender-seo.mjs
├── supabase/
│   ├── migrations/
│   │   └── 001_initial_schema.sql
│   └── seed.sql
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── vite-env.d.ts
    ├── components/
    │   ├── Footer.tsx
    │   ├── Logo.tsx
    │   ├── MobileActionBar.tsx
    │   ├── Navbar.tsx
    │   ├── NflScoreboardWidget.tsx
    │   └── SEOHead.tsx
    ├── context/
    │   └── SiteDataContext.tsx
    ├── data/
    │   └── initialData.ts
    ├── lib/
    │   └── supabase.ts
    ├── pages/
    │   ├── AdminPage.tsx
    │   ├── EventsPage.tsx
    │   ├── GalleryPage.tsx
    │   ├── HomePage.tsx
    │   ├── LocationPage.tsx
    │   ├── MenuPage.tsx
    │   ├── ReservationsPage.tsx
    │   └── SpecialsPage.tsx
    ├── types/
    │   └── database.ts
    └── utils/
        ├── hoursStatus.ts
        └── menuPdfGenerator.ts
```

---

## 4. Data Integrity & Accuracy Guarantees

1. **Zero Fabricated Menu Prices or Items:** All pre-loaded sample menu items in `src/data/initialData.ts` and `supabase/seed.sql` are strictly marked `is_published: false` and labeled `[SAMPLE PLACEHOLDER]` in the Admin interface. The public Menu page and downloadable PDF generator strictly exclude unpublished and placeholder items.
2. **Configurable Kitchen Hours:** Displays `"Kitchen hours: Please call to confirm."` rather than assuming the kitchen operates until 1:30 AM, and allows instant editing in `/admin`.
3. **After-Midnight Hours Calculation:** `src/utils/hoursStatus.ts` evaluates St. Louis Central Time (`America/Chicago`) and properly handles the `11:00 AM – 1:30 AM` after-midnight close.
4. **Template Standardization:** Configured with `123 Main Street, St. Louis, MO 63101` and `(314) 555-0100` for easy customization.
