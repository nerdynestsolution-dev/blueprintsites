# Photography & Image Replacement Guide — Your Company Name

This guide explains how placeholder images are organized and how to replace them with authentic photographs for **Your Company Name — Classic Tavern & Event Room (123 Main Street, St. Louis, MO 63101)**.

---

## 1. Ethical & Transparent Placeholder Policy

- Per project standards, **generic or representative photographs are never presented as verified photographs**.
- Every placeholder image in the initial seed data carries `is_placeholder: true` and displays a visible `Placeholder` badge and caption notice until replaced with an authentic photo.

---

## 2. Local Directory Structure (`/public/images/tavern/`)

All local image folders are pre-created in the repository:

```text
/public/images/tavern/
├── README.md
├── logo/
│   ├── favicon.svg
│   └── logo-placeholder.svg
├── food/
│   └── kitchen-feature-placeholder.svg
├── drinks/
│   └── rotating-drafts-placeholder.svg
├── interior/
│   └── hero-bar-interior.svg
├── patio/
│   └── heated-patio-placeholder.svg
├── games/
│   └── bar-games-placeholder.svg
└── events/
    └── watch-party-placeholder.svg
```

---

## 3. Priority Shot List for Authentic Photography

When photographing the tavern (or pulling high-resolution originals from your media library / Instagram `@yourcompany`), prioritize these 7 shots:

1. **Main Bar Interior (`interior/`):** Wide-angle shot showing the warm classic tavern atmosphere, bar stools, and multiple TVs tuned to live sports.
2. **TV Wall on Game Day (`interior/`):** Angle showcasing part of the 40+ TV setup during live games.
3. **Heated, Covered Outdoor Patio (`patio/`):** Wide shot showing the overhead cover, heaters, and outdoor tables/TVs.
4. **Games Area (`games/`):** Photos of the two pool tables, the full-size shuffleboard table, soft-tip dart boards, and the Golden Tee cabinet.
5. **Signature Kitchen Dishes (`food/`):** Close-up, well-lit shots of burgers, wings, toasted ravioli, steak sandwiches on French bread, and sides.
6. **Rotating Draft Beer Handles (`drinks/`):** Close-up of the tap handles and an ice-cold pint or domestic bucket on the bar top.
7. **Private Event Room (`events/`):** Wide view of the 60-guest private event room setup.

---

## 4. Two Ways to Replace Images

### Method 1: Upload via the Admin Dashboard (No Code or Redeploy Needed)
1. Sign in at `/admin`.
2. Go to **Gallery Management**, **Menu Management**, **Specials Management**, or **Events Management**.
3. Click **Upload Photo to Storage** and select your `.webp`, `.jpg`, or `.png` file (max 5 MB).
4. The photo is stored in the `tavern-media` Supabase Storage bucket and immediately goes live on the site without the `Placeholder` badge.

### Method 2: Replace Static Files & Logo in Code
- **Replacing the Logo:**
  - Option A (Admin): Upload your logo to `/public/images/tavern/logo/company-logo.svg` (or Supabase Storage) and set `logo_url` in `src/data/initialData.ts` or in Supabase `business_settings`.
  - Option B (Component): Edit [`src/components/Logo.tsx`](../src/components/Logo.tsx) directly. Because `<Logo />` is a dedicated, isolated component used by both `<Navbar />` and `<Footer />`, updating it once updates the entire website.
