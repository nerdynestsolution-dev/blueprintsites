# How to Update This Website

This website is built with **Astro** and **Tailwind CSS** for static hosting on **Cloudflare Pages**. All editable firm content is decoupled from the page layouts so you can add new hires, update services, swap photos, or change contact information without touching UI code.

---

## 1. Updating Firm Details, Contact Info & Formspree (`src/data/siteConfig.json`)

Open `src/data/siteConfig.json` to update global settings used across the navbar, footer, Contact page, SEO metadata, and JSON-LD schema:

- **`firmName` / `legalName` / `tagline`**: Firm branding and headline copy.
- **`siteUrl`**: Your live production domain (also update the `site` URL in `astro.config.mjs` and `public/robots.txt` when you connect your custom domain).
- **`address`**: St. Louis street address, suite, zip code, and map coordinates (`lat`, `lng`).
- **`contact`**: Phone number, email, RFP email, and office hours.
- **`social.instagram`**: Your company social profile URL.
- **`formspreeId`**: Replace `"YOUR_FORMSPREE_ID"` with your real Formspree form ID (e.g., `"xjkab123"`). Your contact form automatically posts to `https://formspree.io/f/<formspreeId>`.

---

## 2. Adding or Editing Team Members (`src/content/people/`)

Each team member has **one Markdown file** inside `src/content/people/`. Adding a new hire takes two quick steps:

### Step A — Drop their photo (optional)
Place a `.jpg`, `.png`, or `.webp` headshot into:
```text
src/assets/people/jane-doe.jpg
```
*(If you don't have a photo yet, simply omit the `headshot` line in Step B—the site automatically displays a clean architectural monogram placeholder.)*

### Step B — Create a Markdown file
Create `src/content/people/jane-doe.md` using this template:

```markdown
---
name: "Jane Doe"
credentials: "P.E., LEED AP"
role: "Senior Mechanical Engineer"
department: "Mechanical"        # Must be: Leadership | Mechanical | BIM & Design
education: "B.S. Mechanical Engineering, University of Missouri"
registration: "MO P.E. #20240001"
order: 5                        # Controls card sort order (lowest appears first)
headshot: "../../assets/people/jane-doe.jpg"   # Optional — remove if no photo yet
badge: "SENIOR MECHANICAL"      # Optional top-left tag
dossierId: "YC-ME-009 · HVAC"   # Optional bottom bar label
yearsExperience: "10+ YRS PRACTICE"
shortBio: "One-to-two sentence summary shown on the team card."
specializations:
  - "Chilled Water & Hydronics"
  - "ASHRAE 90.1 Energy Modeling"
---

Write Jane's full biography here in standard Markdown. This content appears inside
the expandable modal when a visitor clicks **View Complete Bio**.

### Representative Focus Areas
- Bullet point 1
- Bullet point 2
```

The **People** page filter counts (`All`, `Leadership`, `Mechanical`, `BIM & Design`) and bio modal update automatically on the next build.

---

## 3. Adding or Editing Engineering Services (`src/content/services/`)

Each service is a Markdown file in `src/content/services/`. To edit an existing service, open its `.md` file; to add a new capability, create a new `.md` file:

```markdown
---
title: "Commissioning & Retro-Commissioning"
shortSummary: "Short overview shown on the Home page card."
icon: "fact_check"              # Any Google Material Symbols Outlined icon name
order: 6
disciplineCode: "DISCIPLINE // 06"
disciplineTag: "FUNCTIONAL VERIFICATION"
specBadge: "ASHRAE GUIDELINE 0"
highlights:
  - "Functional Testing"
  - "BAS Verification"
tags:
  - "ACG CERTIFIED CXA"
  - "RETRO-CX"
imageCaption: "Optional caption shown beneath the schematic card"
deliverables:
  - "Owner's Project Requirements (OPR) & Commissioning Plan"
  - "Pre-functional checklists & functional performance test scripts"
  - "Final Commissioning Report & Systems Manual"
---

Detailed service description paragraphs displayed on the **Services** page.
```

Both the **Home** page services grid, the **Footer** capabilities list, and the **Services** page update automatically.

---

## 4. Adding or Editing Market Sectors (`src/content/markets/`)

Each market sector is a Markdown file in `src/content/markets/`.

### Swapping a sector image
1. Drop your project photo (`.jpg`, `.png`, `.webp`) into `src/assets/markets/` (e.g., `src/assets/markets/healthcare-tower.jpg`).
2. Update the `image` line in the market's `.md` file:
   ```yaml
   image: "../../assets/markets/healthcare-tower.jpg"
   ```
   Astro's `<Image />` component automatically optimizes and resizes it at build time. If `image` is omitted, a clean architectural fallback renders automatically.

### Frontmatter structure
```markdown
---
title: "Civic & Municipal Facilities"
summary: "Short overview shown on Home page cards."
image: "../../assets/markets/civic.jpg"   # Optional
order: 6
sectorCode: "SECTOR // 06"
sectorTag: "CIVIC & MUNICIPAL"
icon: "account_balance"
complianceBadge: "RESILIENT MEP"
standards:
  - "ASHRAE 90.1"
  - "IECC"
typicalProjects:
  - "City halls, libraries, and community recreation centers"
  - "Emergency operations centers & fire stations"
benchmark:
  ach: "4 – 8 ACH"
  redundancy: "N+1 Backup"
  acoustics: "NC-30"
  euiRange: "45 – 65 kBTU/SF/yr"
  primaryStandard: "ASHRAE 90.1"
---

Detailed sector overview shown on the **Markets** page.
```

Adding or renaming a market automatically updates:
- The **Home** page Market Sectors grid
- The **Markets** page cards and Technical Benchmark Matrix
- The **Contact Us** page "Market Sector" dropdown

---

## 5. Local Preview & Deployment to Cloudflare Pages

### Run locally
```bash
npm install
npm run dev
```
Open `http://localhost:4321` in your browser.

### Verify production build locally
```bash
npm run build
```
This runs TypeScript/Astro type checks (`astro check`) and builds the static site into `dist/`.

### Deploy on Cloudflare Pages (via GitHub)
1. Push changes to `main` on GitHub (note: `/stitch-reference/` is excluded in `.gitignore`).
2. In **Cloudflare Pages**, connect your GitHub repository with:
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node version**: `22` (automatically read from `.nvmrc`)
3. Every push to `main` automatically rebuilds and publishes globally with zero server runtime.
