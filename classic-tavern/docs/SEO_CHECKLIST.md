# Local SEO & Technical SEO Checklist — Your Company Name

**Business Name:** Your Company Name  
**Subtitle:** Classic Tavern & Event Room  
**Address:** 123 Main Street, St. Louis, MO 63101  
**Phone:** (314) 555-0100  
**Email:** info@yourcompanyname.com  

---

## 1. Implemented On-Site & Technical SEO

- [x] **Unique Page Titles & Meta Descriptions** on all 7 public routes (`/`, `/menu`, `/specials`, `/events`, `/gallery`, `/reservations`, `/location`) via both client-side `SEOHead` and build-time static HTML pre-rendering (`scripts/prerender-seo.mjs`).
- [x] **Admin Route Protection:** `/admin` is excluded in `public/robots.txt` (`Disallow: /admin`), carries `<meta name="robots" content="noindex, nofollow" />`, and sends `X-Robots-Tag: noindex, nofollow` in `public/_headers`.
- [x] **Schema.org JSON-LD Structured Data (`index.html`):**
  - `@type`: `["BarOrPub", "Restaurant", "LocalBusiness"]`
  - Street address (`123 Main Street, St. Louis, MO 63101`), telephone (`+1-314-555-0100`), geo coordinates, `paymentAccepted: "Cash"`, `OpeningHoursSpecification` (`11:00` to `01:30` Monday–Sunday), `hasMenu`, `hasMap`, and `sameAs` social links.
  - Zero fabricated ratings, reviews, or unverified menu prices.
- [x] **Target Local Keywords Integrated Naturally:**
  - *Classic tavern St. Louis*
  - *St. Louis sports bar*
  - *Bar and grill St. Louis*
  - *Event room St. Louis*
  - *Bar with outdoor patio St. Louis*
  - *St. Louis bar with pool tables*
  - *St. Louis tavern with NFL games*
- [x] **XML Sitemap & Robots.txt:** Generated at `/sitemap.xml` and `/robots.txt`.
- [x] **Semantic HTML & Heading Hierarchy:** Every page has a single, descriptive `<h1>` followed by logical `<h2>` and `<h3>` sections.

---

## 2. Pre-Launch & Post-Launch Local SEO Action Items for Owner

- [ ] **Google Search Console Verification:**
  1. Go to [Google Search Console](https://search.google.com/search-console).
  2. Add your production domain property.
  3. Replace `REPLACE_WITH_GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE` in `index.html` (or verify via Cloudflare DNS TXT record).
  4. Submit `https://yourcompanyname.com/sitemap.xml`.
- [ ] **Google Business Profile (GBP) Alignment:**
  1. Log into the Google Business Profile for **Your Company Name (123 Main Street, St. Louis, MO 63101)**.
  2. Update the **Website URL** to your production domain (`https://yourcompanyname.com/`).
  3. Add the **Menu URL** (`https://yourcompanyname.com/menu`) and **Order Online URL** (`#order-demo` or your live ordering link).
  4. Ensure **NAP (Name, Address, Phone)** and **Hours (11:00 AM – 1:30 AM Daily)** match the website verbatim.
  5. Upload authentic photos of the bar interior, 40+ TVs, heated covered patio, pool tables, shuffleboard, and food to both Google Business Profile and the website Gallery.
- [ ] **Local Directory Citations (NAP Consistency):**
  Verify that Yelp, Facebook, Instagram (`@yourcompany`), Apple Maps, and Bing Places all list:
  - **Address:** `123 Main Street, St. Louis, MO 63101`
  - **Phone:** `(314) 555-0100`
  - **Email:** `info@yourcompanyname.com`
  - **Payment note:** Cash Only (ATM on-site)
