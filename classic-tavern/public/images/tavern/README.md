# Your Company Name — Local Image Asset Directory

This folder (`/public/images/tavern/`) stores all static photography and brand graphics for **Your Company Name — Classic Tavern & Event Room (123 Main Street, St. Louis, MO 63101)**.

> **Important Note on Placeholders:** Any image currently labeled as a `placeholder` in the Gallery, Homepage, or Admin Dashboard is a temporary representative visual and is **not** presented as a verified photograph. Replace placeholders using either the **Admin Dashboard -> Gallery Management** (Supabase Storage upload, no code deploy required) or by dropping files into the folders below and redeploying.

---

## 1. Folder Structure & Purpose

| Folder | What Goes Here |
| :--- | :--- |
| `/public/images/tavern/logo/` | Official vector (`.svg`) or transparent `.png`/`.webp` logos and favicons. |
| `/public/images/tavern/food/` | Kitchen dishes: burgers, wings, toasted ravioli, steak sandwiches, pizza, appetizers, and sides. |
| `/public/images/tavern/drinks/` | Rotating draft beer taps, pint pours, buckets, cocktail specials, and behind-the-bar bottle shots. |
| `/public/images/tavern/interior/` | Main bar room, the 40+ TV walls on game day, bar seating, tables, and the private 60-guest event room. |
| `/public/images/tavern/patio/` | The heated, covered outdoor patio in day/night settings, patio TVs, and outdoor seating. |
| `/public/images/tavern/games/` | The two pool tables, full-size shuffleboard table, soft-tip dart boards, Golden Tee, and bar games. |
| `/public/images/tavern/events/` | Watch party flyers, game-day crowds, holiday parties, and costume contests. |

---

## 2. Recommended Image Formats

1. **Primary Format (Photos):** `.webp` or `.avif` (best compression-to-quality ratio for fast mobile loading).
2. **Fallback Format (Photos):** `.jpg` / `.jpeg` (progressive encoding, 80–85% quality).
3. **Logos & Icons:** `.svg` (preferred) or transparent `.png` / `.webp`.

---

## 3. Recommended Dimensions & File Sizes

| Placement | Aspect Ratio | Recommended Resolution | Max File Size |
| :--- | :--- | :--- | :--- |
| **Hero Backgrounds** | 16:9 | `1920 x 1080 px` | `< 350 KB` |
| **Section Feature Photos (Patio, Event Room)** | 16:10 or 4:3 | `1400 x 900 px` | `< 250 KB` |
| **Gallery & Menu Item Photos** | 4:3 or 1:1 | `1200 x 900 px` | `< 200 KB` |
| **Event Flyers / Posters** | 4:5 or 1:1 | `1080 x 1350 px` | `< 250 KB` |
| **Brand Logo** | Horizontal | `600 x 180 px` (or SVG) | `< 50 KB` |

---

## 4. Recommended File Naming Conventions

Use **lowercase letters, numbers, and hyphens only** (no spaces or special characters):

- Good: `tavern-heated-patio-night.webp`
- Good: `charbroiled-burger-basket.webp`
- Good: `rotating-draft-handles-stl.webp`
- Avoid: `IMG_4921 (1).JPG` or `Tavern Patio Photo Final.png`

---

## 5. How to Replace Placeholder Photos

### Option A: Zero-Code Upload via Admin Dashboard (Recommended for Daily Updates)
1. Log into `/admin` with your administrator account.
2. Open **Gallery Management**, **Menu Management**, **Specials Management**, or **Events Management**.
3. Click **Upload Image** to upload directly to the `tavern-media` Supabase Storage bucket, or paste a direct image URL.
4. Uncheck any "Placeholder" notice once uploading a real photo.

### Option B: Replace Static Files in Repository
1. Place your new image inside the appropriate subfolder (for example, `/public/images/tavern/patio/patio-main.webp`).
2. Update the image path in `src/data/initialData.ts` (or in the Admin Dashboard).
3. Commit and push to trigger an automatic Cloudflare deployment.
