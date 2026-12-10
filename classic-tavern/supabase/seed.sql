-- ============================================================================
-- YOUR COMPANY NAME — CLASSIC TAVERN & EVENT ROOM — INITIAL SEED SCRIPT
-- Populates business settings, standard menu categories,
-- unpublished admin sample placeholders (never shown as factual menu prices
-- on the public website until verified & published by the owner), and
-- clearly marked representative gallery placeholders.
-- ============================================================================

-- 1. MENU CATEGORIES
INSERT INTO public.menu_categories (id, name, slug, display_order, is_active)
VALUES
  ('11111111-1111-1111-1111-111111111101', 'Appetizers', 'appetizers', 1, TRUE),
  ('11111111-1111-1111-1111-111111111102', 'Burgers', 'burgers', 2, TRUE),
  ('11111111-1111-1111-1111-111111111103', 'Sandwiches', 'sandwiches', 3, TRUE),
  ('11111111-1111-1111-1111-111111111104', 'Entrees', 'entrees', 4, TRUE),
  ('11111111-1111-1111-1111-111111111105', 'Sides', 'sides', 5, TRUE),
  ('11111111-1111-1111-1111-111111111106', 'Desserts', 'desserts', 6, TRUE),
  ('11111111-1111-1111-1111-111111111107', 'Drinks', 'drinks', 7, TRUE),
  ('11111111-1111-1111-1111-111111111108', 'Beer', 'beer', 8, TRUE),
  ('11111111-1111-1111-1111-111111111109', 'Rotating Draft Beer', 'rotating-draft-beer', 9, TRUE)
ON CONFLICT (slug) DO NOTHING;

-- 2. UNPUBLISHED ADMIN SAMPLE MENU ITEMS
-- IMPORTANT: All sample menu items default to is_published = FALSE so that
-- unverified items or prices are NEVER published on the public site or PDF menu.
INSERT INTO public.menu_items (
  category_id, name, description, price, image_url, is_featured, is_published, display_order
)
VALUES
  (
    '11111111-1111-1111-1111-111111111101',
    '[SAMPLE PLACEHOLDER] House Wings',
    'Unpublished admin template — replace with verified wing count, sauces, and current kitchen price before publishing.',
    'TBD',
    '/images/tavern/food/kitchen-feature-placeholder.svg',
    TRUE,
    FALSE,
    1
  ),
  (
    '11111111-1111-1111-1111-111111111101',
    '[SAMPLE PLACEHOLDER] St. Louis Toasted Ravioli',
    'Unpublished admin template — verify portion size, marinara accompaniment, and current price before publishing.',
    'TBD',
    '/images/tavern/food/kitchen-feature-placeholder.svg',
    FALSE,
    FALSE,
    2
  ),
  (
    '11111111-1111-1111-1111-111111111102',
    '[SAMPLE PLACEHOLDER] Charbroiled House Burger',
    'Unpublished admin template — enter verified toppings, side options, and current kitchen price before publishing.',
    'TBD',
    '/images/tavern/food/kitchen-feature-placeholder.svg',
    TRUE,
    FALSE,
    1
  ),
  (
    '11111111-1111-1111-1111-111111111103',
    '[SAMPLE PLACEHOLDER] French Bread Steak Sandwich',
    'Unpublished admin template — verify cut weight, bread type, and current kitchen price before publishing.',
    'TBD',
    '/images/tavern/food/kitchen-feature-placeholder.svg',
    TRUE,
    FALSE,
    1
  ),
  (
    '11111111-1111-1111-1111-111111111109',
    '[SAMPLE PLACEHOLDER] Rotating Tap Handle #1',
    'Unpublished admin template — update with what is currently pouring on tap and publish when ready.',
    'Ask Server',
    '/images/tavern/drinks/rotating-drafts-placeholder.svg',
    TRUE,
    FALSE,
    1
  );

-- 3. BUSINESS SETTINGS
INSERT INTO public.business_settings (setting_key, setting_value)
VALUES
  ('business_name', 'Your Company Name'),
  ('street_address', '123 Main Street'),
  ('city_state_zip', 'St. Louis, MO 63101'),
  ('phone_display', '(314) 555-0100'),
  ('phone_link', 'tel:+13145550100'),
  ('google_maps_url', 'https://maps.google.com/?q=St+Louis+MO'),
  ('instagram_url', 'https://instagram.com/yourcompany'),
  ('square_ordering_url', '#order-demo'),
  ('formspree_endpoint', 'https://formspree.io/f/YOUR_FORMSPREE_ID'),
  ('hours_monday', '11:00 AM – 1:30 AM'),
  ('hours_tuesday', '11:00 AM – 1:30 AM'),
  ('hours_wednesday', '11:00 AM – 1:30 AM'),
  ('hours_thursday', '11:00 AM – 1:30 AM'),
  ('hours_friday', '11:00 AM – 1:30 AM'),
  ('hours_saturday', '11:00 AM – 1:30 AM'),
  ('hours_sunday', '11:00 AM – 1:30 AM'),
  ('kitchen_hours_note', 'Kitchen hours: Please call to confirm.'),
  ('cash_only_notice', 'We are a cash-only establishment. An ATM is available on-site for your convenience.'),
  ('rotating_draft_note', 'Our tap beers rotate regularly, so there''s always something new to try. Stop in and see what''s pouring!'),
  ('hide_past_events', 'false')
ON CONFLICT (setting_key) DO UPDATE
SET setting_value = EXCLUDED.setting_value,
    updated_at = NOW();
