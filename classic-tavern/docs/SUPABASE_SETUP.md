# Supabase Setup & Configuration Guide — Your Company Name

This beginner-friendly, step-by-step guide walks the business owner or developer through setting up **Supabase** (Database, Authentication, Row-Level Security, and Image Storage) for **Your Company Name — Classic Tavern & Event Room (123 Main Street, St. Louis, MO 63101)**.

---

## Important Security Concept: Public Key vs. Secret Service Role Key

Before starting, understand the two API keys Supabase provides:

1. **Anon / Publishable Key (`VITE_SUPABASE_ANON_KEY`):**
   - **Safe for the browser.** This key is designed to be used in frontend React code.
   - It respects **Row Level Security (RLS)** rules, meaning public visitors can *only* view published menu items, active specials, published events, and public gallery photos. They can never modify or delete anything.
2. **Service Role Secret Key (`SUPABASE_SERVICE_ROLE_KEY`):**
   - **NEVER place this key in browser-accessible code or any `VITE_` variable!**
   - The `service_role` key bypasses all security policies and grants full database control. Keep it strictly secret. This website's frontend does **not** use or need the `service_role` key.

---

## Step-by-Step Setup Instructions (Steps 1–18)

### Step 1: Create a Supabase Account
1. Visit [https://supabase.com](https://supabase.com) and click **Start your project**.
2. Sign up using your business email or GitHub account.

### Step 2: Create a New Project
1. Inside the Supabase Dashboard, click **New Project** and select your organization.

### Step 3: Choose a Project Name and Database Password
1. **Name:** `classic-tavern-blueprint`
2. **Database Password:** Click **Generate a password** and save it in your password manager.

### Step 4: Select the Appropriate Region
1. Select **US East (Ohio — `us-east-2`)** or **US East (N. Virginia — `us-east-1`)** for the lowest latency to St. Louis, Missouri.
2. Click **Create new project** and wait ~60 seconds for provisioning to finish.

### Step 5: Locate the Project URL and Anon/Publishable Key
1. In the left sidebar, click **Project Settings** (the gear icon) &rarr; **API**.
2. Copy two values:
   - **Project URL** (e.g., `https://abcdefghijklm.supabase.co`)
   - **Project API Keys &rarr; `anon` `public` key**

### Step 6: Configure the Environment Variables
1. In the project root directory, copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Open `.env.local` and paste your Project URL and Anon Key:
   ```env
   VITE_SUPABASE_URL="https://YOUR_PROJECT_ID.supabase.co"
   VITE_SUPABASE_ANON_KEY="YOUR_SUPABASE_ANON_PUBLISHABLE_KEY"
   VITE_FORMSPREE_ENDPOINT="https://formspree.io/f/YOUR_FORMSPREE_ID"
   VITE_SQUARE_ORDERING_URL="#order-demo"
   ```
3. Also add these same `VITE_*` environment variables in your **Cloudflare Pages &rarr; Settings &rarr; Environment Variables** panel before deploying.

### Step 7: Run the Provided SQL Migration Scripts
1. In your Supabase Dashboard sidebar, click **SQL Editor** &rarr; **New query**.
2. Open [`supabase/migrations/001_initial_schema.sql`](../supabase/migrations/001_initial_schema.sql) from this repository, copy its entire contents, paste it into the Supabase SQL Editor, and click **Run**.
   - This creates `admin_users`, `menu_categories`, `menu_items`, `specials`, `events`, `gallery_images`, `business_settings`, all indexes, and all Row-Level Security (RLS) policies.
3. Next, click **New query**, copy the contents of [`supabase/seed.sql`](../supabase/seed.sql), paste it into the SQL Editor, and click **Run**.
   - This populates the 9 standard menu categories, business settings, and unpublished sample templates.

### Step 8: Create the Image Storage Bucket
The SQL migration (`001_initial_schema.sql`) automatically creates the public bucket named `tavern-media`. To verify or create it manually:
1. Go to **Storage** in the Supabase sidebar.
2. Confirm that the **`tavern-media`** bucket exists and is marked **Public**.
3. If creating manually, click **New bucket**, name it `tavern-media`, toggle **Public bucket** ON, set file size limit to `5MB`, and allow `image/jpeg, image/png, image/webp, image/avif, image/svg+xml`.

### Step 9: Configure Storage Security Policies
`001_initial_schema.sql` automatically installs four policies on `storage.objects`:
- **Public SELECT:** Visitors can view images in `tavern-media`.
- **Admin INSERT / UPDATE / DELETE:** Only authenticated users who pass `public.is_admin()` can upload, modify, or delete files in `tavern-media`.

### Step 10: Create the First Administrator Account
Public registration is disabled so strangers cannot sign up for admin accounts. Create the owner account directly inside Supabase:
1. In the Supabase Dashboard sidebar, click **Authentication** &rarr; **Users**.
2. Click **Add user** &rarr; **Create new user**.
3. Enter the owner's email address (e.g., `info@yourcompanyname.com`) and a strong password.
4. Check **Auto Confirm User** and click **Create user**.
5. Copy the newly created user's **User UID** (a UUID like `a1b2c3d4-...`).
6. *(Recommended)* Go to **Authentication &rarr; Providers &rarr; Email** and toggle **Allow new users to sign up** to **OFF** so only accounts you add in the dashboard can ever exist.

### Step 11: Assign Administrator Access Securely
1. Open the Supabase **SQL Editor** and run this single statement (replacing the UUID and email with the user created in Step 10):
   ```sql
   INSERT INTO public.admin_users (user_id, email, role)
   VALUES ('PASTE_USER_UUID_HERE', 'info@yourcompanyname.com', 'owner');
   ```
2. Your account is now authorized by `public.is_admin()` to manage all website data and upload photos!

### Step 12: Log into the Website Admin Dashboard
1. Visit `https://your-domain.com/admin` (or `http://localhost:5173/admin` locally).
2. Enter your Administrator Email and Password from Step 10 and click **Sign In to Admin Dashboard**.

### Step 13: Add Menu Items
1. In `/admin`, click the **Menu Management** tab.
2. Select a category (e.g., `Appetizers`, `Burgers`, `Sandwiches`, or `Rotating Draft Beer`).
3. Enter the verified item name, price (e.g., `$8.95`), description, and optional photo.
4. Check **Publish immediately on public Menu & PDF** and click **Save Menu Item**.
5. To publish one of the pre-loaded sample templates, click **Edit** on the item, remove `[SAMPLE PLACEHOLDER]` from its title, enter the real price, and click **Update Item**.

### Step 14: Add and Update Specials
1. Click the **Specials Management** tab in `/admin`.
2. Fill in the Special Title, Price, Description, Start Date, and Expiration Date.
3. Upload an optional photo, check **Feature** if you want it highlighted at the top of `/specials`, check **Publish**, and click **Save Special**.
4. Any special whose **Expiration Date** has passed is automatically hidden from the public `/specials` page.

### Step 15: Create Events
1. Click the **Events Management** tab in `/admin`.
2. Enter the Event Title (e.g., *Sunday Football Watch Party*), Event Date, Start/End Time, Description, and upload an optional flyer.
3. Check **Publish** and click **Save Event**. Upcoming events automatically sort chronologically, and past events automatically move to the Past Events archive (or hide completely if you check *Hide past events completely*).

### Step 16: Upload Gallery Images
1. Click the **Gallery Management** tab in `/admin`.
2. Choose one of the 6 categories (`Food`, `Drinks`, `Bar Interior`, `Outdoor Patio`, `Pool & Games`, `Events`).
3. Click **Upload Photo to Storage** to upload a `.webp`, `.jpg`, or `.png` directly to Supabase Storage, add a caption, and click **Add to Gallery**.

### Step 17: Update Business Hours and Settings
1. Click the **Business Settings** tab in `/admin`.
2. Edit any day's hours (`Monday`–`Sunday`), the **Configurable Kitchen Hours Note**, the **Rotating Draft Beer Description**, or your **Square Online Ordering URL**, then click **Save All Settings**.

### Step 18: Troubleshoot Common Errors
- **"This account is authenticated but is not registered in public.admin_users":**
  You completed Step 10 but skipped Step 11. Run the `INSERT INTO public.admin_users` SQL query in Step 11 using your User UID from **Authentication &rarr; Users**.
- **"Supabase Storage upload failed: new row violates row-level security policy":**
  Ensure you ran all of `001_initial_schema.sql` and that your logged-in user's UID is in `public.admin_users`.
- **Changes made in `/admin` only appear in my browser ("LOCAL PREVIEW STORAGE" badge):**
  Your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` environment variables are still set to the `.env.example` placeholders. Update `.env.local` (and Cloudflare Pages environment variables) and rebuild.

---

## Connecting Formspree & Square Online Ordering

- **Formspree (Party Room Inquiry Form):**
  1. Create a form at [https://formspree.io](https://formspree.io) routing notifications to the bar's email address.
  2. Copy your Formspree endpoint URL (e.g., `https://formspree.io/f/xxxxxxx`).
  3. Update `VITE_FORMSPREE_ENDPOINT` in `.env.local` **or** paste it into `/admin` &rarr; **Business Settings**.
- **Square Online Ordering:**
  1. Copy your live Square Online checkout link.
  2. Update `VITE_SQUARE_ORDERING_URL` in `.env.local` **or** paste it into `/admin` &rarr; **Business Settings &rarr; Square Online Ordering URL** and click **Save All Settings**. All **ORDER NOW** buttons across the site will immediately open your live Square store in a new tab.
