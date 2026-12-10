# External Integrations Guide — Your Company Name

This document details all external services integrated into the **Your Company Name — Classic Tavern & Event Room** website and how the owner can configure or update each one.

---

## 1. Online Ordering Integration

- **Current Placeholder URL:** `#order-demo`
- **Behavior:** Every **ORDER NOW** button in the desktop navigation bar, mobile navigation drawer, mobile sticky bottom bar, Homepage hero, Menu page, Specials page, Location page, and Footer opens the configured Online Ordering URL.
- **How to Replace the Placeholder with Your Live Ordering Link:**
  1. **Via Admin Dashboard (Instant):** Log into `/admin` &rarr; **Business Settings** &rarr; paste your real ordering URL into **Online Ordering URL** &rarr; click **SAVE ALL SETTINGS**.
  2. **Via Environment Variable:** Set `VITE_SQUARE_ORDERING_URL="https://your-ordering-url.example.com"` in `.env.local` and in Cloudflare Pages Environment Variables.

---

## 2. Live NFL Schedule & Game Day Scoreboard (`functions/api/nfl-scoreboard.ts`)

- **Where Used:** Prominently displayed at the top of `/events` (**NFL GAME DAY AT YOUR COMPANY NAME**).
- **Architecture:**
  - Served through the Cloudflare Pages Function at `/api/nfl-scoreboard` (`functions/api/nfl-scoreboard.ts`) with edge caching (`Cache-Control: public, s-maxage=25` during live games; `s-maxage=120` otherwise).
  - Uses **ESPN's real-time NFL Scoreboard API** (`https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard`) by default, providing live scores, quarters (`Q1`, `Q2`, `HALFTIME`, `Q3`, `Q4`, `OT`, `FINAL`), game clock, down & distance, broadcast networks (`CBS`, `FOX`, `NBC`, `ESPN`, `ABC`, `Prime Video`, `NFL Network`), team logos, records, and Preseason / Regular Season / Postseason week navigation with zero paid subscription required.
  - All kickoff dates and times are automatically converted to **St. Louis Central Time (`America/Chicago`)**.
  - **Optional Commercial API Key Support:** If you ever choose to attach a commercial SLA key (such as SportsDataIO or Sportradar), add `NFL_API_PROVIDER` and `NFL_API_KEY` as **server-side** variables in Cloudflare Pages (`Settings -> Variables and Secrets`). Never prefix `NFL_API_KEY` with `VITE_` so it is never exposed in browser JavaScript.

---

## 3. Formspree Integration (Private Event Room Inquiries)

- **Current Placeholder Endpoint:** `https://formspree.io/f/YOUR_FORMSPREE_ID`
- **Where Used:** Exclusively on `/reservations` for the **FREE ~60-guest Private Event Room Inquiry Form**.
- **Submitted Fields:**
  - `full_name` (Required, validated)
  - `email` (Required, regex-validated)
  - `phone` (Required, 10+ digit validation)
  - `requested_date` (Required date picker)
  - `preferred_start_time` (Required text/time)
  - `guest_count` (Required number, 1–85 validation with ~60 capacity notice)
  - `comments` (Optional occasion notes)
  - `_gotcha` (Hidden honeypot field for bot/spam protection)
- **Important Notice Regarding Supabase & Formspree:**
  Formspree delivers event room inquiries directly to the owner's email inbox and Formspree dashboard. Formspree submissions do **not** automatically write into the Supabase database unless you configure a Formspree Webhook pointing to a custom Supabase Edge Function.

---

## 4. Google Maps Integration

- **Share Link:** `https://maps.google.com/?q=St+Louis+MO`
- **Address Targeted:** `123 Main Street, St. Louis, MO 63101`
- **Where Used:**
  - Interactive Google Maps `<iframe>` embed on `/location` (`Hours & Location`).
  - **Get Directions** buttons on the Homepage, Mobile Action Bar, Footer, and Hours & Location page.

---

## 5. Official Instagram Integration

- **Profile URL:** `https://instagram.com/yourcompany`
- **Handle:** `@yourcompany`
- **Where Used:**
  - Homepage Instagram preview section.
  - Events page announcement banner.
  - Photo Gallery header.
  - Hours & Location contact card and sitewide Footer.

---

## 6. Printable Menu PDF Generator (`jspdf`)

- **Where Used:** `/menu` (`DOWNLOAD MENU PDF` button).
- **How It Works:**
  - Dynamically generates `Your-Company-Name-Menu.pdf` in the browser from the live published menu data.
  - Strictly excludes any unpublished item or any item with an unverified/placeholder price (`TBD`, `[SAMPLE PLACEHOLDER]`) so fabricated prices are never printed.
