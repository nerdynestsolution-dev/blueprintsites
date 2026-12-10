import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  BarEvent,
  BusinessSettingsMap,
  GalleryImage,
  MenuCategory,
  MenuItem,
  PartyRoomInquiry,
  Special,
} from '../types/database';
import {
  DEFAULT_BUSINESS_SETTINGS,
  INITIAL_EVENTS,
  INITIAL_GALLERY_IMAGES,
  INITIAL_MENU_CATEGORIES,
  INITIAL_MENU_ITEMS,
  INITIAL_SPECIALS,
} from '../data/initialData';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

const STORAGE_KEYS = {
  CATEGORIES: 'tavern_categories_v1',
  MENU_ITEMS: 'tavern_menu_items_v1',
  SPECIALS: 'tavern_specials_v1',
  EVENTS: 'tavern_events_v1',
  GALLERY: 'tavern_gallery_v1',
  SETTINGS: 'tavern_settings_v1',
  INQUIRIES: 'tavern_inquiries_v1',
  LOCAL_ADMIN_SESSION: 'tavern_admin_session_v1',
};

interface SiteDataContextValue {
  categories: MenuCategory[];
  menuItems: MenuItem[];
  specials: Special[];
  events: BarEvent[];
  galleryImages: GalleryImage[];
  settings: BusinessSettingsMap;
  inquiries: PartyRoomInquiry[];
  isLoading: boolean;
  isSupabaseConnected: boolean;

  // Admin Auth
  isAdminAuthenticated: boolean;
  adminEmail: string | null;
  loginAdmin: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logoutAdmin: () => Promise<void>;

  // Menu Categories CRUD
  saveCategory: (category: Partial<MenuCategory> & { name: string; slug: string }) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;

  // Menu Items CRUD
  saveMenuItem: (item: Partial<MenuItem> & { category_id: string; name: string }) => Promise<void>;
  deleteMenuItem: (id: string) => Promise<void>;

  // Specials CRUD
  saveSpecial: (special: Partial<Special> & { title: string }) => Promise<void>;
  deleteSpecial: (id: string) => Promise<void>;

  // Events CRUD
  saveEvent: (event: Partial<BarEvent> & { title: string; event_date: string }) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;

  // Gallery CRUD
  saveGalleryImage: (
    image: Partial<GalleryImage> & { image_url: string; category: GalleryImage['category'] }
  ) => Promise<void>;
  deleteGalleryImage: (id: string) => Promise<void>;

  // Business Settings
  updateSettings: (newSettings: Partial<BusinessSettingsMap>) => Promise<void>;

  // Inquiry log
  recordLocalInquiry: (inquiry: Omit<PartyRoomInquiry, 'id' | 'submitted_at' | 'delivery_method'>) => void;

  // Reset local preview data
  resetToDefaults: () => void;
}

const SiteDataContext = createContext<SiteDataContextValue | undefined>(undefined);

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors
  }
}

export const SiteDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [categories, setCategories] = useState<MenuCategory[]>(() =>
    loadFromStorage(STORAGE_KEYS.CATEGORIES, INITIAL_MENU_CATEGORIES)
  );
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() =>
    loadFromStorage(STORAGE_KEYS.MENU_ITEMS, INITIAL_MENU_ITEMS)
  );
  const [specials, setSpecials] = useState<Special[]>(() =>
    loadFromStorage(STORAGE_KEYS.SPECIALS, INITIAL_SPECIALS)
  );
  const [events, setEvents] = useState<BarEvent[]>(() =>
    loadFromStorage(STORAGE_KEYS.EVENTS, INITIAL_EVENTS)
  );
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>(() =>
    loadFromStorage(STORAGE_KEYS.GALLERY, INITIAL_GALLERY_IMAGES)
  );
  const [settings, setSettings] = useState<BusinessSettingsMap>(() => ({
    ...DEFAULT_BUSINESS_SETTINGS,
    ...loadFromStorage<Partial<BusinessSettingsMap>>(STORAGE_KEYS.SETTINGS, {}),
  }));
  const [inquiries, setInquiries] = useState<PartyRoomInquiry[]>(() =>
    loadFromStorage(STORAGE_KEYS.INQUIRIES, [])
  );

  const [isLoading, setIsLoading] = useState<boolean>(isSupabaseConfigured);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);

  // Sync local storage whenever state changes
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.CATEGORIES, categories);
  }, [categories]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.MENU_ITEMS, menuItems);
  }, [menuItems]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SPECIALS, specials);
  }, [specials]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.EVENTS, events);
  }, [events]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.GALLERY, galleryImages);
  }, [galleryImages]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SETTINGS, settings);
  }, [settings]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.INQUIRIES, inquiries);
  }, [inquiries]);

  // Restore Admin Auth & Fetch Supabase data if configured
  useEffect(() => {
    let mounted = true;

    async function initialize() {
      if (supabase && isSupabaseConfigured) {
        setIsLoading(true);
        try {
          const {
            data: { session },
          } = await supabase.auth.getSession();

          if (session?.user && mounted) {
            setIsAdminAuthenticated(true);
            setAdminEmail(session.user.email || 'info@yourcompanyname.com');
          }

          const [catRes, itemRes, specRes, evtRes, galRes, setRes] = await Promise.all([
            supabase.from('menu_categories').select('*').order('display_order', { ascending: true }),
            supabase.from('menu_items').select('*').order('display_order', { ascending: true }),
            supabase.from('specials').select('*').order('created_at', { ascending: false }),
            supabase.from('events').select('*').order('event_date', { ascending: true }),
            supabase.from('gallery_images').select('*').order('display_order', { ascending: true }),
            supabase.from('business_settings').select('*'),
          ]);

          if (mounted) {
            if (catRes.data && catRes.data.length > 0) setCategories(catRes.data);
            if (itemRes.data) setMenuItems(itemRes.data);
            if (specRes.data) setSpecials(specRes.data);
            if (evtRes.data) setEvents(evtRes.data);
            if (galRes.data && galRes.data.length > 0) setGalleryImages(galRes.data);
            if (setRes.data && setRes.data.length > 0) {
              const map: Partial<BusinessSettingsMap> = {};
              setRes.data.forEach((row: { setting_key: string; setting_value: string }) => {
                (map as Record<string, string>)[row.setting_key] = row.setting_value;
              });
              setSettings((prev) => ({ ...prev, ...map }));
            }
          }
        } catch {
          // Keep local fallback data if offline
        } finally {
          if (mounted) setIsLoading(false);
        }
      } else {
        // Check local preview admin session
        const savedAdmin = loadFromStorage<{ email: string } | null>(
          STORAGE_KEYS.LOCAL_ADMIN_SESSION,
          null
        );
        if (savedAdmin?.email && mounted) {
          setIsAdminAuthenticated(true);
          setAdminEmail(savedAdmin.email);
        }
        if (mounted) setIsLoading(false);
      }
    }

    initialize();
    return () => {
      mounted = false;
    };
  }, []);

  const loginAdmin = async (
    email: string,
    password: string
  ): Promise<{ ok: boolean; error?: string }> => {
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !password) {
      return { ok: false, error: 'Please enter both administrator email and password.' };
    }

    if (supabase && isSupabaseConfigured) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });
      if (error || !data.user) {
        return {
          ok: false,
          error: error?.message || 'Invalid Supabase administrator credentials.',
        };
      }
      // Verify admin authorization
      const { data: isAdminData } = await supabase.rpc('is_admin');
      if (isAdminData === false) {
        await supabase.auth.signOut();
        return {
          ok: false,
          error:
            'This account is authenticated but is not registered in public.admin_users. Follow /docs/SUPABASE_SETUP.md Step 11 to grant admin access.',
        };
      }
      setIsAdminAuthenticated(true);
      setAdminEmail(data.user.email || trimmedEmail);
      return { ok: true };
    }

    // Local preview mode (when Supabase env vars are not configured yet):
    // Requires non-empty email + password >= 8 chars to simulate protected admin login
    if (password.length < 8) {
      return {
        ok: false,
        error: 'Invalid credentials. Administrator password must be at least 8 characters.',
      };
    }

    setIsAdminAuthenticated(true);
    setAdminEmail(trimmedEmail);
    saveToStorage(STORAGE_KEYS.LOCAL_ADMIN_SESSION, { email: trimmedEmail });
    return { ok: true };
  };

  const logoutAdmin = async () => {
    if (supabase && isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem(STORAGE_KEYS.LOCAL_ADMIN_SESSION);
    setIsAdminAuthenticated(false);
    setAdminEmail(null);
  };

  // Category CRUD
  const saveCategory = async (
    category: Partial<MenuCategory> & { name: string; slug: string }
  ) => {
    const id = category.id || crypto.randomUUID();
    const record: MenuCategory = {
      id,
      name: category.name.trim(),
      slug: category.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-'),
      display_order: category.display_order ?? categories.length + 1,
      is_active: category.is_active ?? true,
    };

    if (supabase && isSupabaseConfigured) {
      await supabase.from('menu_categories').upsert(record);
    }

    setCategories((prev) => {
      const exists = prev.some((c) => c.id === id);
      const next = exists ? prev.map((c) => (c.id === id ? record : c)) : [...prev, record];
      return next.sort((a, b) => a.display_order - b.display_order);
    });
  };

  const deleteCategory = async (id: string) => {
    if (supabase && isSupabaseConfigured) {
      await supabase.from('menu_categories').delete().eq('id', id);
    }
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  // Menu Item CRUD
  const saveMenuItem = async (
    item: Partial<MenuItem> & { category_id: string; name: string }
  ) => {
    const now = new Date().toISOString();
    const id = item.id || crypto.randomUUID();
    const cleanName = item.name.trim();
    const cleanPrice = (item.price || '').trim();
    const isStillSample =
      cleanName.toUpperCase().includes('[SAMPLE PLACEHOLDER]') ||
      cleanPrice.toUpperCase() === 'TBD';

    const record: MenuItem = {
      id,
      category_id: item.category_id,
      name: cleanName,
      description: (item.description || '').trim(),
      price: cleanPrice,
      image_url: item.image_url || null,
      is_featured: Boolean(item.is_featured),
      is_published: Boolean(item.is_published),
      is_sample_placeholder: isStillSample,
      display_order: item.display_order ?? menuItems.length + 1,
      created_at: item.created_at || now,
      updated_at: now,
    };

    if (supabase && isSupabaseConfigured) {
      const { is_sample_placeholder: _, ...dbRecord } = record;
      await supabase.from('menu_items').upsert(dbRecord);
    }

    setMenuItems((prev) => {
      const exists = prev.some((m) => m.id === id);
      const next = exists ? prev.map((m) => (m.id === id ? record : m)) : [...prev, record];
      return next.sort((a, b) => a.display_order - b.display_order);
    });
  };

  const deleteMenuItem = async (id: string) => {
    if (supabase && isSupabaseConfigured) {
      await supabase.from('menu_items').delete().eq('id', id);
    }
    setMenuItems((prev) => prev.filter((m) => m.id !== id));
  };

  // Specials CRUD
  const saveSpecial = async (special: Partial<Special> & { title: string }) => {
    const now = new Date().toISOString();
    const id = special.id || crypto.randomUUID();
    const record: Special = {
      id,
      title: special.title.trim(),
      description: (special.description || '').trim(),
      price: (special.price || '').trim(),
      image_url: special.image_url || null,
      start_date: special.start_date || null,
      end_date: special.end_date || null,
      is_featured: Boolean(special.is_featured),
      is_published: Boolean(special.is_published),
      created_at: special.created_at || now,
    };

    if (supabase && isSupabaseConfigured) {
      await supabase.from('specials').upsert(record);
    }

    setSpecials((prev) => {
      const exists = prev.some((s) => s.id === id);
      return exists ? prev.map((s) => (s.id === id ? record : s)) : [record, ...prev];
    });
  };

  const deleteSpecial = async (id: string) => {
    if (supabase && isSupabaseConfigured) {
      await supabase.from('specials').delete().eq('id', id);
    }
    setSpecials((prev) => prev.filter((s) => s.id !== id));
  };

  // Events CRUD
  const saveEvent = async (
    event: Partial<BarEvent> & { title: string; event_date: string }
  ) => {
    const now = new Date().toISOString();
    const id = event.id || crypto.randomUUID();
    const record: BarEvent = {
      id,
      title: event.title.trim(),
      description: (event.description || '').trim(),
      event_date: event.event_date,
      start_time: (event.start_time || '').trim(),
      end_time: (event.end_time || '').trim(),
      image_url: event.image_url || null,
      optional_details: (event.optional_details || '').trim(),
      is_published: Boolean(event.is_published),
      created_at: event.created_at || now,
    };

    if (supabase && isSupabaseConfigured) {
      const { optional_details: _, ...dbRecord } = record;
      await supabase.from('events').upsert(dbRecord);
    }

    setEvents((prev) => {
      const exists = prev.some((e) => e.id === id);
      const next = exists ? prev.map((e) => (e.id === id ? record : e)) : [...prev, record];
      return next.sort((a, b) => a.event_date.localeCompare(b.event_date));
    });
  };

  const deleteEvent = async (id: string) => {
    if (supabase && isSupabaseConfigured) {
      await supabase.from('events').delete().eq('id', id);
    }
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  // Gallery CRUD
  const saveGalleryImage = async (
    image: Partial<GalleryImage> & {
      image_url: string;
      category: GalleryImage['category'];
    }
  ) => {
    const now = new Date().toISOString();
    const id = image.id || crypto.randomUUID();
    const record: GalleryImage = {
      id,
      image_url: image.image_url.trim(),
      category: image.category,
      caption: (image.caption || '').trim(),
      display_order: image.display_order ?? galleryImages.length + 1,
      is_published: image.is_published ?? true,
      is_placeholder: Boolean(image.is_placeholder),
      created_at: image.created_at || now,
    };

    if (supabase && isSupabaseConfigured) {
      const { is_placeholder: _, ...dbRecord } = record;
      await supabase.from('gallery_images').upsert(dbRecord);
    }

    setGalleryImages((prev) => {
      const exists = prev.some((g) => g.id === id);
      const next = exists ? prev.map((g) => (g.id === id ? record : g)) : [...prev, record];
      return next.sort((a, b) => a.display_order - b.display_order);
    });
  };

  const deleteGalleryImage = async (id: string) => {
    if (supabase && isSupabaseConfigured) {
      await supabase.from('gallery_images').delete().eq('id', id);
    }
    setGalleryImages((prev) => prev.filter((g) => g.id !== id));
  };

  // Business Settings Update
  const updateSettings = async (newSettings: Partial<BusinessSettingsMap>) => {
    if (supabase && isSupabaseConfigured) {
      const upserts = Object.entries(newSettings).map(([setting_key, setting_value]) => ({
        setting_key,
        setting_value: String(setting_value ?? ''),
      }));
      await supabase.from('business_settings').upsert(upserts, {
        onConflict: 'setting_key',
      });
    }
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const recordLocalInquiry = (
    inquiry: Omit<PartyRoomInquiry, 'id' | 'submitted_at' | 'delivery_method'>
  ) => {
    const newInquiry: PartyRoomInquiry = {
      ...inquiry,
      id: crypto.randomUUID(),
      submitted_at: new Date().toISOString(),
      delivery_method: 'formspree',
    };
    setInquiries((prev) => [newInquiry, ...prev]);
  };

  const resetToDefaults = () => {
    setCategories(INITIAL_MENU_CATEGORIES);
    setMenuItems(INITIAL_MENU_ITEMS);
    setSpecials(INITIAL_SPECIALS);
    setEvents(INITIAL_EVENTS);
    setGalleryImages(INITIAL_GALLERY_IMAGES);
    setSettings(DEFAULT_BUSINESS_SETTINGS);
  };

  return (
    <SiteDataContext.Provider
      value={{
        categories,
        menuItems,
        specials,
        events,
        galleryImages,
        settings,
        inquiries,
        isLoading,
        isSupabaseConnected: isSupabaseConfigured,
        isAdminAuthenticated,
        adminEmail,
        loginAdmin,
        logoutAdmin,
        saveCategory,
        deleteCategory,
        saveMenuItem,
        deleteMenuItem,
        saveSpecial,
        deleteSpecial,
        saveEvent,
        deleteEvent,
        saveGalleryImage,
        deleteGalleryImage,
        updateSettings,
        recordLocalInquiry,
        resetToDefaults,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
};

export function useSiteData(): SiteDataContextValue {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used within a SiteDataProvider');
  }
  return ctx;
}
