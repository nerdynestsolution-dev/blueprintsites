import {
  BarEvent,
  BusinessSettingsMap,
  GalleryImage,
  MenuCategory,
  MenuItem,
  Special,
} from '../types/database';

export const DEFAULT_BUSINESS_SETTINGS: BusinessSettingsMap = {
  business_name: 'Your Company Name',
  street_address: '123 Main Street',
  city_state_zip: 'St. Louis, MO 63101',
  phone_display: '(314) 555-0100',
  phone_link: 'tel:+13145550100',
  google_maps_url: 'https://maps.google.com/?q=St+Louis+MO',
  instagram_url: 'https://instagram.com/yourcompany',
  square_ordering_url: import.meta.env.VITE_SQUARE_ORDERING_URL || '#order-demo',
  formspree_endpoint:
    import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/YOUR_FORMSPREE_ID',
  hours_monday: '11:00 AM – 1:30 AM',
  hours_tuesday: '11:00 AM – 1:30 AM',
  hours_wednesday: '11:00 AM – 1:30 AM',
  hours_thursday: '11:00 AM – 1:30 AM',
  hours_friday: '11:00 AM – 1:30 AM',
  hours_saturday: '11:00 AM – 1:30 AM',
  hours_sunday: '11:00 AM – 1:30 AM',
  kitchen_hours_note: 'Kitchen hours: Please call to confirm.',
  cash_only_notice:
    'We are a cash-only establishment. An ATM is available on-site for your convenience.',
  rotating_draft_note:
    "Our tap beers rotate regularly, so there's always something new to try. Stop in and see what's pouring!",
  hide_past_events: 'false',
  logo_url: '',
};

export const INITIAL_MENU_CATEGORIES: MenuCategory[] = [
  {
    id: '11111111-1111-1111-1111-111111111101',
    name: 'Appetizers',
    slug: 'appetizers',
    display_order: 1,
    is_active: true,
  },
  {
    id: '11111111-1111-1111-1111-111111111102',
    name: 'Burgers',
    slug: 'burgers',
    display_order: 2,
    is_active: true,
  },
  {
    id: '11111111-1111-1111-1111-111111111103',
    name: 'Sandwiches',
    slug: 'sandwiches',
    display_order: 3,
    is_active: true,
  },
  {
    id: '11111111-1111-1111-1111-111111111104',
    name: 'Entrees',
    slug: 'entrees',
    display_order: 4,
    is_active: true,
  },
  {
    id: '11111111-1111-1111-1111-111111111105',
    name: 'Sides',
    slug: 'sides',
    display_order: 5,
    is_active: true,
  },
  {
    id: '11111111-1111-1111-1111-111111111106',
    name: 'Desserts',
    slug: 'desserts',
    display_order: 6,
    is_active: true,
  },
  {
    id: '11111111-1111-1111-1111-111111111107',
    name: 'Drinks',
    slug: 'drinks',
    display_order: 7,
    is_active: true,
  },
  {
    id: '11111111-1111-1111-1111-111111111108',
    name: 'Beer',
    slug: 'beer',
    display_order: 8,
    is_active: true,
  },
  {
    id: '11111111-1111-1111-1111-111111111109',
    name: 'Rotating Draft Beer',
    slug: 'rotating-draft-beer',
    display_order: 9,
    is_active: true,
  },
];

/**
 * IMPORTANT DATA INTEGRITY NOTE:
 * All sample menu items below are strictly UNPUBLISHED (`is_published: false`)
 * and clearly labeled `[SAMPLE PLACEHOLDER]` in the Admin interface.
 * No unverified food items, ingredients, or prices are published as factual
 * content on the public website or downloadable PDF until verified and published
 * by the business owner in `/admin`.
 */
export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: '22222222-2222-2222-2222-222222222201',
    category_id: '11111111-1111-1111-1111-111111111101',
    name: '[SAMPLE PLACEHOLDER] House Wings',
    description:
      'Admin sample placeholder — enter verified wing count, house sauces, and current kitchen price before publishing.',
    price: 'TBD',
    image_url: '/images/tavern/food/kitchen-feature-placeholder.svg',
    is_featured: true,
    is_published: false,
    is_sample_placeholder: true,
    display_order: 1,
    created_at: '2026-01-01T12:00:00Z',
    updated_at: '2026-01-01T12:00:00Z',
  },
  {
    id: '22222222-2222-2222-2222-222222222202',
    category_id: '11111111-1111-1111-1111-111111111101',
    name: '[SAMPLE PLACEHOLDER] St. Louis Toasted Ravioli',
    description:
      'Admin sample placeholder — verify portion details and current kitchen price before publishing.',
    price: 'TBD',
    image_url: '/images/tavern/food/kitchen-feature-placeholder.svg',
    is_featured: false,
    is_published: false,
    is_sample_placeholder: true,
    display_order: 2,
    created_at: '2026-01-01T12:00:00Z',
    updated_at: '2026-01-01T12:00:00Z',
  },
  {
    id: '22222222-2222-2222-2222-222222222203',
    category_id: '11111111-1111-1111-1111-111111111102',
    name: '[SAMPLE PLACEHOLDER] Tavern Charbroiled Burger',
    description:
      'Admin sample placeholder — enter verified burger build, cheese options, sides, and current kitchen price before publishing.',
    price: 'TBD',
    image_url: '/images/tavern/food/kitchen-feature-placeholder.svg',
    is_featured: true,
    is_published: false,
    is_sample_placeholder: true,
    display_order: 1,
    created_at: '2026-01-01T12:00:00Z',
    updated_at: '2026-01-01T12:00:00Z',
  },
  {
    id: '22222222-2222-2222-2222-222222222204',
    category_id: '11111111-1111-1111-1111-111111111103',
    name: '[SAMPLE PLACEHOLDER] Steak Sandwich on French Bread',
    description:
      'Admin sample placeholder — verify preparation, side options, and current kitchen price before publishing.',
    price: 'TBD',
    image_url: '/images/tavern/food/kitchen-feature-placeholder.svg',
    is_featured: true,
    is_published: false,
    is_sample_placeholder: true,
    display_order: 1,
    created_at: '2026-01-01T12:00:00Z',
    updated_at: '2026-01-01T12:00:00Z',
  },
  {
    id: '22222222-2222-2222-2222-222222222205',
    category_id: '11111111-1111-1111-1111-111111111109',
    name: '[SAMPLE PLACEHOLDER] Featured Rotating Tap Selection',
    description:
      'Admin sample placeholder — enter current brewery, style, ABV, and pint/pitcher price before publishing.',
    price: 'TBD',
    image_url: '/images/tavern/drinks/rotating-drafts-placeholder.svg',
    is_featured: true,
    is_published: false,
    is_sample_placeholder: true,
    display_order: 1,
    created_at: '2026-01-01T12:00:00Z',
    updated_at: '2026-01-01T12:00:00Z',
  },
];

/**
 * Specials:
 * - Includes an unpublished sample draft for the owner to customize in `/admin`.
 * - Includes a past expired record (`end_date: '2025-01-15'`) to verify automatic
 *   expiration hiding on the public page while remaining manageable in `/admin`.
 */
export const INITIAL_SPECIALS: Special[] = [
  {
    id: '33333333-3333-3333-3333-333333333301',
    title: '[SAMPLE DRAFT] Game-Day Bucket & Wing Special',
    description:
      'Unpublished admin template — edit title, verified price, and valid dates in Admin -> Specials Management, then toggle Published to display on the public Specials page.',
    price: 'TBD',
    image_url: '/images/tavern/drinks/rotating-drafts-placeholder.svg',
    start_date: '2026-01-01',
    end_date: '2027-12-31',
    is_featured: true,
    is_published: false,
    created_at: '2026-01-01T12:00:00Z',
  },
  {
    id: '33333333-3333-3333-3333-333333333302',
    title: '[EXPIRED SAMPLE] Past Season Special (Auto-Hidden on Public Site)',
    description:
      'This record has a past end_date (2025-01-15) to verify that expired specials are automatically hidden from public visitors.',
    price: '$12.00',
    image_url: '/images/tavern/food/kitchen-feature-placeholder.svg',
    start_date: '2025-01-01',
    end_date: '2025-01-15',
    is_featured: false,
    is_published: true,
    created_at: '2025-01-01T12:00:00Z',
  },
];

/**
 * Events:
 * - No fabricated upcoming events are published by default (`is_published: false`).
 * - Admin can publish or create verified watch parties, holiday events, and promotions in `/admin`.
 */
export const INITIAL_EVENTS: BarEvent[] = [
  {
    id: '44444444-4444-4444-4444-444444444401',
    title: '[SAMPLE DRAFT] Weekend Watch Party Template',
    description:
      'Unpublished admin event template — customize with your confirmed event date, times, and details in Admin -> Events Management before publishing.',
    event_date: '2026-12-15',
    start_time: '12:00 PM',
    end_time: '11:00 PM',
    image_url: '/images/tavern/events/watch-party-placeholder.svg',
    optional_details: 'Over 40 TVs • Full Kitchen • Heated Covered Patio • Cash Only (ATM On-Site)',
    is_published: false,
    created_at: '2026-01-01T12:00:00Z',
  },
];

/**
 * Gallery Images:
 * Every placeholder asset is explicitly flagged (`is_placeholder: true`) and captioned
 * so that representative stock/placeholder visuals are NEVER presented as verified
 * photographs of Your Company Name.
 */
export const INITIAL_GALLERY_IMAGES: GalleryImage[] = [
  {
    id: '55555555-5555-5555-5555-555555555501',
    image_url:
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80',
    category: 'Bar Interior',
    caption:
      '[Placeholder Visual — Replace with authentic photo] Classic tavern seating, warm wood tones, and game-day screens.',
    display_order: 1,
    is_published: true,
    is_placeholder: true,
    created_at: '2026-01-01T12:00:00Z',
  },
  {
    id: '55555555-5555-5555-5555-555555555502',
    image_url:
      'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1200&q=80',
    category: 'Drinks',
    caption:
      '[Placeholder Visual — Replace with authentic photo] Rotating draft beer taps pouring cold selections daily.',
    display_order: 2,
    is_published: true,
    is_placeholder: true,
    created_at: '2026-01-01T12:00:00Z',
  },
  {
    id: '55555555-5555-5555-5555-555555555503',
    image_url:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80',
    category: 'Food',
    caption:
      '[Placeholder Visual — Replace with authentic photo] Full kitchen serving burgers, sandwiches, wings, and St. Louis favorites.',
    display_order: 3,
    is_published: true,
    is_placeholder: true,
    created_at: '2026-01-01T12:00:00Z',
  },
  {
    id: '55555555-5555-5555-5555-555555555504',
    image_url:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    category: 'Outdoor Patio',
    caption:
      '[Placeholder Visual — Replace with authentic photo] Year-round heated, covered outdoor patio seating.',
    display_order: 4,
    is_published: true,
    is_placeholder: true,
    created_at: '2026-01-01T12:00:00Z',
  },
  {
    id: '55555555-5555-5555-5555-555555555505',
    image_url:
      'https://images.unsplash.com/photo-1611251135345-18c56206b863?auto=format&fit=crop&w=1200&q=80',
    category: 'Pool & Games',
    caption:
      '[Placeholder Visual — Replace with authentic photo] Two pool tables, full-size shuffleboard, soft-tip darts, and Golden Tee.',
    display_order: 5,
    is_published: true,
    is_placeholder: true,
    created_at: '2026-01-01T12:00:00Z',
  },
  {
    id: '55555555-5555-5555-5555-555555555506',
    image_url:
      'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1200&q=80',
    category: 'Events',
    caption:
      '[Placeholder Visual — Replace with authentic photo] Free 60-person private event room & neighborhood game-day gatherings.',
    display_order: 6,
    is_published: true,
    is_placeholder: true,
    created_at: '2026-01-01T12:00:00Z',
  },
];
