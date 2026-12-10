export type GalleryCategory =
  | 'Food'
  | 'Drinks'
  | 'Bar Interior'
  | 'Outdoor Patio'
  | 'Pool & Games'
  | 'Events';

export interface MenuCategory {
  id: string;
  name: string;
  slug: string;
  display_order: number;
  is_active: boolean;
}

export interface MenuItem {
  id: string;
  category_id: string;
  name: string;
  description: string;
  price: string;
  image_url: string | null;
  is_featured: boolean;
  is_published: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
  is_sample_placeholder?: boolean;
}

export interface Special {
  id: string;
  title: string;
  description: string;
  price: string;
  image_url: string | null;
  start_date: string | null; // YYYY-MM-DD
  end_date: string | null;   // YYYY-MM-DD
  is_featured: boolean;
  is_published: boolean;
  created_at: string;
}

export interface BarEvent {
  id: string;
  title: string;
  description: string;
  event_date: string; // YYYY-MM-DD
  start_time: string;
  end_time: string;
  image_url: string | null;
  optional_details?: string;
  is_published: boolean;
  created_at: string;
}

export interface GalleryImage {
  id: string;
  image_url: string;
  category: GalleryCategory;
  caption: string;
  display_order: number;
  is_published: boolean;
  created_at: string;
  is_placeholder?: boolean;
}

export interface BusinessSetting {
  id: string;
  setting_key: string;
  setting_value: string;
  updated_at: string;
}

export interface BusinessSettingsMap {
  business_name: string;
  street_address: string;
  city_state_zip: string;
  phone_display: string;
  phone_link: string;
  google_maps_url: string;
  instagram_url: string;
  square_ordering_url: string;
  formspree_endpoint: string;
  hours_monday: string;
  hours_tuesday: string;
  hours_wednesday: string;
  hours_thursday: string;
  hours_friday: string;
  hours_saturday: string;
  hours_sunday: string;
  kitchen_hours_note: string;
  cash_only_notice: string;
  rotating_draft_note: string;
  hide_past_events: string;
  logo_url?: string;
}

export interface PartyRoomInquiry {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  requested_date: string;
  preferred_start_time: string;
  guest_count: number;
  comments: string;
  submitted_at: string;
  delivery_method: 'formspree';
}
