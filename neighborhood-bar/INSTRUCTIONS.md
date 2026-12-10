# 📋 Your Company Name — Content & Maintenance Guide

This guide explains how to update pictures, menus, events, and operating/happy hour times on the Your Company Name website. All content is decoupled from code, meaning **you never need to edit complex HTML to keep the site up to date.**

---

## Table of Contents
1. [Adding, Deleting & Replacing Pictures](#1-adding-deleting--replacing-pictures)
   - [Photo Gallery (General)](#a-photo-gallery-images)
   - [Event & Party Photo Categories / Folders](#b-creating-categories--folders-for-events--parties-eg-halloween-2026)
   - [Manually Changing Photo Titles & Descriptions](#c-manually-changing-photo-titles-descriptions--badges)
   - [Hero Background Picture](#d-hero-background-picture)
2. [Editing the Food Menu Items](#2-editing-the-food-menu-items)
3. [Editing the Drinks Menu Items](#3-editing-the-drinks-menu-items)
4. [Editing the Events Page & Event Cards](#4-editing-the-events-page--event-cards)
5. [Editing Daily Specials & Happy Hour](#5-editing-daily-specials--happy-hour)
6. [Editing Operating Hours](#6-editing-operating-hours)
7. [Previewing Changes & Deploying](#7-previewing-changes--deploying)

---

## 1. Adding, Deleting & Replacing Pictures

### A. Photo Gallery Images
Gallery photos are stored in:
📁 `src/assets/images/gallery/`

#### ➕ How to Add Standard Bar & Kitchen Photos:
1. Copy your photo directly into `src/assets/images/gallery/`.
2. Name the file using lowercase words separated by dashes (`-`).
3. **That's it!** Astro automatically detects the image, converts it into an optimized `.webp` file, and adds it to the interactive gallery and full-screen lightbox.

#### 🏷️ Smart Automatic Titles & Filter Tabs for General Photos:
The gallery uses keywords in your file name to assign titles and categories:

| If your filename contains... | Filter Tab | Example Filename | Displays on Site as |
| :--- | :--- | :--- | :--- |
| `wing`, `burger`, `fries`, `quesadilla`, `potsticker`, `nugg`, `sandwich`, `bulgogi`, `food`, `korean`, `kitchen` | **Korean Fusion Kitchen** | `korean-cheese-dog.jpg` | **"Korean Cheese Dog"** |
| `patio`, `outdoor`, `backyard` | **Patio & Game Room** | `back-patio-sunset.jpg` | **"Back Patio Sunset"** |
| `pool`, `table`, `game`, `billiards` | **Patio & Game Room** | `pool-table-action.jpg` | **"Pool Table Action"** |
| `bar`, `neon`, `sign`, `interior`, or general names | **The Bar & Atmosphere** | `vintage-beer-signs.jpg` | **"Vintage Beer Signs"** |

---

### B. Creating Categories / Folders for Events & Parties (e.g. Halloween 2026)

Event and party photos are organized into subfolders under:
📁 `src/assets/images/gallery/events/<event-folder-name>/`

> 🎃 **Created Example**: `src/assets/images/gallery/events/halloween-2026/` is now live with Halloween bar decor and patio bonfire photos!

#### ➕ How to Create a New Category / Folder for Future Events:
1. Open the folder:
   📁 `src/assets/images/gallery/events/`
2. Create a new subfolder using lowercase words separated by dashes (`-`):
   - Example: `new-years-eve-2026`
   - Example: `st-patricks-2027`
   - Example: `super-bowl-sunday`
   - Example: `trivia-championship`
3. Drop your event photos into this new folder (e.g., `champagne-toast.jpg`, `costume-winners.jpg`).
4. **Automatic Magic**:
   - The website **automatically detects the new folder name** and creates a dedicated category filter tab on `/gallery` (e.g., `🎃 Halloween 2026 (2)`, `🍾 New Years Eve 2026`, `🍀 St Patricks 2027`).
   - Photos inside that folder automatically receive custom event badges, lightbox captions, and image count indicators.
   - If an event folder exists before photos are added, the gallery displays a friendly *"Photos Coming Soon"* empty state until you drop pictures in.

#### 🗑️ How to Delete or Archive an Event:
- Delete or move the event folder out of `src/assets/images/gallery/events/`. The category tab and its photos will immediately vanish from the site on the next build.

#### 🔄 How to Add or Replace Event Photos:
- Drop additional pictures into that event's folder, or overwrite an existing file with the same filename.

---

### C. Manually Changing Photo Titles, Descriptions & Badges

All custom titles, captions, and badges can be customized in one centralized file:
📁 `src/data/galleryMetadata.ts`

#### ✏️ How to Customize Any Photo's Title & Description:
1. Open `src/data/galleryMetadata.ts`.
2. Find or add an entry using the photo's filename (without the extension, e.g. `'trivia-tuesday'`):

```typescript
export const GALLERY_METADATA: Record<string, GalleryPhotoMeta> = {
  // Example: Tuesday Trivia photo
  'trivia-tuesday': {
    title: 'Tuesday Pub Trivia',
    caption: 'Teams battling it out for Your Company Name bar tabs every Tuesday from 7:00 – 9:00 PM.',
    badge: '🧠 Tuesday Trivia',
  },

  // Example: Add a new custom photo
  'your-photo-filename': {
    title: 'Your Custom Title Here',
    caption: 'Your descriptive caption explaining what is happening in the photo.',
    badge: 'Optional Badge',
  },
};
```

- **`title`**: Large text displayed on the gallery card and in the lightbox popup.
- **`caption`**: The description paragraph displayed on hover and inside the lightbox.
- **`badge`**: (Optional) The pill tag displayed above the title (e.g. `'🧠 Tuesday Trivia'`).

> 💡 **Quick Filename Shortcut**: If you don't add a photo to `galleryMetadata.ts`, the title is automatically generated from the filename (e.g., `spooky-costume-contest.jpg` automatically becomes `"Spooky Costume Contest"`).

---

### D. Hero Background Picture
The large photo at the top of the homepage is stored in:
📁 `src/assets/images/hero/hero-bar.jpg`

#### 🔄 How to Replace the Hero Photo:
1. Optimize your new photo for widescreen (landscape ratio, at least `1920x1080px`).
2. Replace `src/assets/images/hero/hero-bar.jpg` with your new image.
3. If using a different file name (e.g., `new-hero.jpg`), open `src/pages/index.astro` and change line 14:
   ```astro
   import BarImg from "../assets/images/hero/new-hero.jpg";
   ```

---

## 2. Editing the Food Menu Items

Food items are individual Markdown files located in:
📁 `src/content/menu/`

### ✏️ Editing an Existing Food Item
Open any food file (for example, `src/content/menu/ogx-wings.md`):

```markdown
---
title: "OGX WINGS"
koreanTitle: "날개 튀김"
category: "korean-fusion"
price: "$12"
spicyLevel: 2
isPopular: true
isLateNight: true
tags: ["House Specialty", "Crispy"]
dietary: []
order: 3
---
KOREAN BBQ OR K-SPICE WITH LIME
```

- **`title`**: Dish name displayed on the card.
- **`koreanTitle`**: (Optional) Hangul script for authentic styling.
- **`price`**: Display price (e.g., `"$12"` or `"$10 / $12 with egg"`).
- **`spicyLevel`**: Number from `0` (not spicy) to `3` (extra spicy). Renders red chili icons `🌶️` automatically.
- **`isPopular`**: Set to `true` to highlight the item with a gold border and feature it on the homepage.
- **`isLateNight`**: Set to `true` to display the purple "Late Night" badge.
- **`tags`**: Badges displayed on the card (e.g., `["Top Seller", "Crispy"]`).
- **`order`**: Number (`1`, `2`, `3`...) determining the display sequence.
- **Body text** (below the second `---`): Description of ingredients and sauces.

### ➕ Adding a New Food Dish
1. Create a new `.md` file in `src/content/menu/` (e.g., `src/content/menu/dumplings.md`).
2. Copy the template above, make sure `category: "korean-fusion"`, and fill in your details.
3. Save the file. It will instantly appear under the **Korean Fusion Kitchen** tab on `/menu`.

### 🗑️ Removing a Food Dish
- Delete the corresponding `.md` file from `src/content/menu/`.

---

## 3. Editing the Drinks Menu Items

Drink items are also stored in:
📁 `src/content/menu/`

Drinks use the exact same format as food, categorized into 5 brochure sections:
- **`"house-drinks"`**: House Drinks (All $9 — Lychee Martini, Apple Pie Old Fashioned, Kimchi Bloody)
- **`"sip-specials"`**: Sip Specials (Call Your Spritz, Neighborhood Special, Bucket & A Bottle, Somaek, Dirty Soda NA)
- **`"shots"`**: Shots (Surprise! Jello Shot, Tequila Espresso, Apple Pie, Gummy Bear, Yoju)
- **`"essentials"`**: Essentials & Beer (Domestic Bottles, Stag/PBR Bottles, Well Drinks/Shots)
- **`"wine"`**: Wine & Cooler Specials (Sparkling, White, Red, Rosé, and craft cooler items)

> 💡 **Note**: Drinks do not use `spicyLevel`. Spice ratings (`spicyLevel: 1-3`) are reserved exclusively for Korean Fusion kitchen food items.

### Example: House Drink (`category: "house-drinks"`)
File: `src/content/menu/lychee-martini.md`
```markdown
---
title: "Lychee Martini"
category: "house-drinks"
price: "$9"
isPopular: true
isLateNight: true
tags: ["House Signature", "Sake Infused"]
dietary: []
order: 1
---
Sake infused house signature cocktail with sweet lychee and crisp citrus notes.
```

### Example: Sip Special (`category: "sip-specials"`)
File: `src/content/menu/neighborhood-special.md`
```markdown
---
title: "Neighborhood Special"
category: "sip-specials"
price: "$7"
isPopular: true
isLateNight: true
tags: ["Neighborhood Favorite", "Beer + Shot"]
dietary: []
order: 2
---
Domestic beer + well shot combo. The classic neighborhood go-to.
```

### Example: Shots (`category: "shots"`)
File: `src/content/menu/yoju.md`
```markdown
---
title: "Yoju"
category: "shots"
price: "$4 (5 for $15)"
isPopular: true
isLateNight: true
tags: ["Korean Favorite", "Party Starter"]
dietary: []
order: 5
---
Sweet, smooth yogurt and soju shot. Order individually or grab a round of 5 for $15!
```

### Example: Essentials & Beer (`category: "essentials"`)
File: `src/content/menu/stag-pbr-bottles.md`
```markdown
---
title: "Stag & PBR Bottles"
category: "essentials"
price: "$3 (Bucket $18)"
isPopular: false
isLateNight: true
tags: ["Dive Essential", "Bucket Available"]
dietary: []
order: 2
---
Ice-cold classic dive staples. $3 single bottles or grab an ice bucket of 6 for $18.
```

### Example: Wine & Cooler (`category: "wine"`)
File: `src/content/menu/house-wines.md`
```markdown
---
title: "Wine"
category: "wine"
price: "$8"
isPopular: false
isLateNight: false
tags: ["By The Glass"]
dietary: []
order: 1
---
Selection of Sparkling, White, Red, and Rosé. Ask your bartender for today's pours!
```

---

## 4. Editing the Events Page & Event Cards

Events are standalone cards displayed together on the `/events` page. They are stored as individual Markdown files in:
📁 `src/content/events/`

### ✏️ Editing an Existing Event Card
Open any event file (e.g., `src/content/events/tuesday-free-pool.md` or `src/content/events/halloween-party.md`):

```markdown
---
title: "Free Pool & Industry Night"
dayOfWeek: "Tuesday"
time: "7:00 PM - 1:30 AM"
category: "special"
specials: "$2.50 Stag Cans • $3 Well Drinks • Free Pool Tables All Night"
isFeatured: true
badge: "Tuesday"
order: 1
---
No quarters, no timers. Free table play all night on our pool table. Challenge the table or play with friends. Local service industry workers receive an additional 15% off their tab.
```

- **`title`**: Name of the event (e.g., `"Free Pool & Industry Night"`, `"Halloween Party"`).
- **`dayOfWeek`**: (Optional) Day name (e.g., `"Tuesday"`, `"Friday"`).
- **`date`**: (Optional) Specific calendar date (e.g., `"October 31, 2026"`).
- **`time`**: Event start and end time (e.g., `"7:00 PM - 1:30 AM"` or `"All NIGHT LONG"`).
- **`badge`**: Tag displayed in the top corner of the card (e.g., `"Tuesday"`, `"Halloween Bash"`).
- **`specials`**: Bullet-separated drink and food discounts offered during the event (leave as `""` if none).
- **`isFeatured`**: Set to `true` to highlight the event with a glowing gold border.
- **`order`**: Display sequence number (`1`, `2`, `3`...).
- **Body text** (below the second `---`): Paragraph describing the event, rules, vibe, or costume contest details.

### ➕ Adding a New Event Card
1. Create a new `.md` file in `src/content/events/` (e.g. `src/content/events/st-patricks-party.md`).
2. Copy the template above and fill in the details.
3. Save the file. It will immediately appear in the **Events** grid on `/events`.

### 🗑️ Removing an Event Card
- Simply delete the corresponding `.md` file from `src/content/events/`.

---

## 5. Editing Daily Specials & Happy Hour

Daily food/drink specials and Happy Hour are configured in **one centralized file**:
📁 `src/data/barInfo.ts`

### 🗓️ A. Editing Daily Specials (Monday – Sunday)
In `src/data/barInfo.ts`, locate the `dailySpecials` array:

```typescript
dailySpecials: [
  {
    day: 'Monday',
    dayShort: 'Mon',
    title: 'Industry Night',
    highlightPrice: '15% Off Tab',
    tag: 'Service Industry',
    icon: '🍻',
    hours: '3:00 PM – 1:30 AM',
    note: 'Dedicated night for our fellow neighborhood bar, restaurant, and hospitality workers. Show proof of service industry employment for 15% off your entire tab.',
  },
  {
    day: 'Tuesday',
    dayShort: 'Tue',
    title: '$6 Flavored Margaritas',
    highlightPrice: '$6',
    tag: 'Tequila Tuesday',
    icon: '🍹',
    hours: '3:00 PM – 1:30 AM',
    note: 'Crisp tequila shaken on the rocks with your choice of flavor (classic lime, mango, strawberry, or spicy chili rim). Free pool table all night!',
  },
  // ... Wednesday through Sunday
]
```

- **`title`**: Name of the special (e.g., `"$6 Flavored Margaritas"`, `"$6 Somaek"`, `"B.Y.O.B. Build Your Own Bucket"`, `"Bartender's Choice"`, `"Bloody Sunday"`).
- **`highlightPrice`**: Badge callout shown at the bottom of the card (e.g., `"$6"`, `"15% Off Tab"`, `"Mix & Match"`).
- **`tag`**: Pill badge shown near the title (e.g., `"Tequila Tuesday"`, `"Korean Fusion Favorite"`).
- **`icon`**: Emoji displayed next to the day name.
- **`hours`**: Display hours for that day's special.
- **`note`**: The descriptive explanation of what's included. **You can freely edit, rewrite, or shorten these notes at any time!**

> 🌟 **Automatic "Today's Special" Glow**: The website detects the visitor's current day of the week and automatically highlights today's active special on `/specials` with a gold border and a **"🌟 Today's Special"** banner!

---

### 🍻 B. Editing Happy Hour Times & Deals
In `src/data/barInfo.ts`, locate the `happyHour` object:

```typescript
happyHour: {
  title: 'Neighborhood Happy Hour',
  schedule: 'Monday – Friday • 3:00 PM – 6:00 PM',
  deals: [
    { item: '$1 off Draft & Wells', note: 'Local craft & domestic drafts, honest house well pours' },
    { item: '$3 Fireball', note: 'Ice-cold cinnamon whiskey shot' },
    { item: '$4.00 Jameson and Espolon', note: 'Jameson Irish Whiskey & Espolòn 100% Blue Agave Tequila' },
  ],
},
```

- **`schedule`**: Time displayed across the header banner (e.g., `Monday – Friday • 3:00 PM – 6:00 PM`).
- **`deals`**: List of discount items and notes displayed in the Happy Hour highlight section.

---

## 6. Editing Operating Hours

All operating hours are centralized in:
📁 `src/data/barInfo.ts`

In `src/data/barInfo.ts`, locate the `hours` array (around line 43):

```typescript
hours: [
  { day: 'Monday', dayShort: 'Mon', bar: '3:00 PM – 1:30 AM', kitchen: '4:00 PM – 12:00 AM', openHour24: 15, closeHour24: 25.5 },
  { day: 'Tuesday', dayShort: 'Tue', bar: '3:00 PM – 1:30 AM', kitchen: '4:00 PM – 12:00 AM', openHour24: 15, closeHour24: 25.5 },
  { day: 'Wednesday', dayShort: 'Wed', bar: '3:00 PM – 1:30 AM', kitchen: '4:00 PM – 12:00 AM', openHour24: 15, closeHour24: 25.5 },
  { day: 'Thursday', dayShort: 'Thu', bar: '3:00 PM – 1:30 AM', kitchen: '4:00 PM – 12:00 AM', openHour24: 15, closeHour24: 25.5 },
  { day: 'Friday', dayShort: 'Fri', bar: '12:00 PM – 1:30 AM', kitchen: '12:00 PM – 01:00 AM', openHour24: 12, closeHour24: 25.5 },
  { day: 'Saturday', dayShort: 'Sat', bar: '12:00 PM – 1:30 AM', kitchen: '12:00 PM – 01:00 AM', openHour24: 12, closeHour24: 25.5 },
  { day: 'Sunday', dayShort: 'Sun', bar: '12:00 PM – 12:00 AM', kitchen: '2:00 PM – 12:00 AM', openHour24: 12, closeHour24: 24.0 },
]
```

- **`bar`**: Text string displayed across the footer and hours table.
- **`kitchen`**: Text string displayed for kitchen hours.
- **`openHour24`**: Opening hour in 24h format (e.g. `12` for 12:00 PM, `15` for 3:00 PM). Used by the live status badge.
- **`closeHour24`**: Closing hour in 24h format. Past-midnight hours use `24 + hour` (e.g., 1:30 AM is `25.5`).

> **Live Status Badge**: Updating these numbers automatically keeps the live *"OPEN NOW"* / *"CLOSED"* badge on the homepage accurate in real-time according to St. Louis (US Central) time.

---

## 7. Previewing Changes & Deploying

### Test Locally
To preview your edits on your computer:
```bash
npm run dev
```
Open [http://localhost:4321](http://localhost:4321) in your browser. Changes update in real-time as you save files.

### Verify Production Build
To make sure there are no typos or broken links before publishing:
```bash
npm run build
```
If you see `Complete!` with exit code 0, the site is ready to deploy to Cloudflare Pages.

### Deploying to Cloudflare Pages
- If linked to **GitHub**: Push your commit to your repository (`git push origin main`). Cloudflare Pages will automatically detect the commit, run `astro build`, and publish the changes live worldwide in ~60 seconds.
