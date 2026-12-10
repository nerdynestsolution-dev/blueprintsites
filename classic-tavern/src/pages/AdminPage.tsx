import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Calendar,
  Camera,
  CheckCircle2,
  Clock,
  Database,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  FolderPlus,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  Plus,
  RotateCcw,
  Save,
  Settings,
  Sparkles,
  Tag,
  Trash2,
  Upload,
  Utensils,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { useSiteData } from '../context/SiteDataContext';
import { uploadImageAsset } from '../lib/supabase';
import {
  BarEvent,
  GalleryCategory,
  GalleryImage,
  MenuItem,
  Special,
} from '../types/database';
import {
  getStLouisTodayIso,
  isSpecialCurrentlyActive,
  isSpecialExpired,
  partitionPublishedEvents,
} from '../utils/hoursStatus';

type AdminTab =
  | 'dashboard'
  | 'menu'
  | 'specials'
  | 'events'
  | 'gallery'
  | 'settings'
  | 'inquiries';

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Food',
  'Drinks',
  'Bar Interior',
  'Outdoor Patio',
  'Pool & Games',
  'Events',
];

export const AdminPage: React.FC = () => {
  const {
    categories,
    menuItems,
    specials,
    events,
    galleryImages,
    settings,
    inquiries,
    isSupabaseConnected,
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
    resetToDefaults,
  } = useSiteData();

  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Menu Item Form State
  const [editingMenuItem, setEditingMenuItem] = useState<Partial<MenuItem>>({
    category_id: categories[0]?.id || '',
    name: '',
    description: '',
    price: '',
    image_url: '',
    is_featured: false,
    is_published: true,
    display_order: menuItems.length + 1,
  });
  const [menuFormError, setMenuFormError] = useState<string | null>(null);

  // Category Form State
  const [newCategoryName, setNewCategoryName] = useState('');

  // Special Form State
  const [editingSpecial, setEditingSpecial] = useState<Partial<Special>>({
    title: '',
    description: '',
    price: '',
    image_url: '',
    start_date: getStLouisTodayIso(),
    end_date: '',
    is_featured: false,
    is_published: true,
  });

  // Event Form State
  const [editingEvent, setEditingEvent] = useState<Partial<BarEvent>>({
    title: '',
    description: '',
    event_date: getStLouisTodayIso(),
    start_time: '7:00 PM',
    end_time: '11:30 PM',
    image_url: '',
    optional_details: '',
    is_published: true,
  });

  // Gallery Form State
  const [editingGallery, setEditingGallery] = useState<Partial<GalleryImage>>({
    image_url: '',
    category: 'Bar Interior',
    caption: '',
    display_order: galleryImages.length + 1,
    is_published: true,
    is_placeholder: false,
  });

  // Settings Form State
  const [settingsForm, setSettingsForm] = useState(settings);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsLoggingIn(true);
    const result = await loginAdmin(loginEmail, loginPassword);
    setIsLoggingIn(false);
    if (!result.ok) {
      setLoginError(result.error || 'Authentication failed.');
    } else {
      setSettingsForm(settings);
      showToast('Signed in to Owner Admin Dashboard.');
    }
  };

  const handleFileUpload = async (
    file: File | undefined,
    subfolder: 'menu' | 'specials' | 'events' | 'gallery' | 'logo',
    onSuccess: (url: string) => void
  ) => {
    if (!file) return;
    const { publicUrl, error } = await uploadImageAsset(file, subfolder);
    if (error) {
      showToast(error);
      return;
    }
    onSuccess(publicUrl);
    showToast('Photo uploaded and attached.');
  };

  // Menu Item Save Handler with Placeholder Safeguard
  const handleSaveMenuItem = async (e: React.FormEvent) => {
    e.preventDefault();
    setMenuFormError(null);

    const name = (editingMenuItem.name || '').trim();
    const price = (editingMenuItem.price || '').trim();
    const categoryId = editingMenuItem.category_id || categories[0]?.id;

    if (!name || !categoryId) {
      setMenuFormError('Please provide both an item name and a category.');
      return;
    }

    if (
      editingMenuItem.is_published &&
      (name.toUpperCase().includes('[SAMPLE PLACEHOLDER]') ||
        !price ||
        price.toUpperCase() === 'TBD')
    ) {
      setMenuFormError(
        'Cannot publish an item that still contains "[SAMPLE PLACEHOLDER]" or a "TBD" price. Please enter the verified item name and price before publishing.'
      );
      return;
    }

    await saveMenuItem({
      ...editingMenuItem,
      category_id: categoryId,
      name,
      price,
    });

    setEditingMenuItem({
      category_id: categoryId,
      name: '',
      description: '',
      price: '',
      image_url: '',
      is_featured: false,
      is_published: true,
      display_order: menuItems.length + 2,
    });
    showToast(`Saved menu item "${name}".`);
  };

  const handleTogglePublishMenuItem = async (item: MenuItem) => {
    if (
      !item.is_published &&
      (item.name.toUpperCase().includes('[SAMPLE PLACEHOLDER]') ||
        !item.price ||
        item.price.toUpperCase() === 'TBD')
    ) {
      setActiveTab('menu');
      setEditingMenuItem(item);
      setMenuFormError(
        `Before publishing "${item.name}", remove "[SAMPLE PLACEHOLDER]" from the title and enter its verified price below.`
      );
      return;
    }
    await saveMenuItem({
      ...item,
      is_published: !item.is_published,
    });
    showToast(
      !item.is_published
        ? `Published "${item.name}" to the live menu.`
        : `Unpublished "${item.name}".`
    );
  };

  // Computed Dashboard Metrics
  const todayIso = getStLouisTodayIso();
  const activeSpecialsCount = specials.filter((s) =>
    isSpecialCurrentlyActive(s, todayIso)
  ).length;
  const { upcoming: upcomingEventsList } = partitionPublishedEvents(events, todayIso);
  const publishedMenuItemsCount = menuItems.filter(
    (m) =>
      m.is_published &&
      !m.is_sample_placeholder &&
      !m.name.toUpperCase().includes('[SAMPLE PLACEHOLDER]')
  ).length;

  // ============================================================================
  // UNAUTHENTICATED VIEW: PASSWORD-PROTECTED ADMIN LOGIN GATE
  // ============================================================================
  if (!isAdminAuthenticated) {
    return (
      <>
        <SEOHead
          title="Owner Admin Login | Your Company Name"
          description="Password-protected administrator portal for Your Company Name — Classic Tavern & Event Room."
          canonicalPath="/admin"
          noIndex
        />

        <section className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-charcoal-950">
          <div className="max-w-md w-full bar-panel border-t-4 border-t-barRed p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-charcoal-950 border-2 border-barRed flex items-center justify-center text-amberGold-light">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-amberGold-light">
                  RESTRICTED ACCESS
                </span>
                <h1 className="font-display uppercase font-bold text-2xl text-warmWhite">
                  OWNER ADMIN PORTAL
                </h1>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-warmGray leading-relaxed">
              Sign in with your authorized administrator credentials to manage Your Company Name
              menu items, rotating draft beers, specials, events, photo gallery, and
              business hours.
            </p>

            {/* Connection Mode Indicator */}
            <div className="bg-charcoal-950 border border-charcoal-700 p-3.5 text-xs space-y-1">
              <div className="flex items-center gap-2 font-mono uppercase">
                <Database className="w-3.5 h-3.5 text-amberGold-light" />
                <span className="text-warmWhite font-semibold">
                  {isSupabaseConnected
                    ? 'Supabase Live Auth Mode'
                    : 'Local Preview Auth Mode (.env not set)'}
                </span>
              </div>
              <p className="text-warmGray leading-relaxed">
                {isSupabaseConnected
                  ? 'Connected to your Supabase project. Sign in with your registered admin_users account.'
                  : 'Supabase environment variables are not configured yet. To test the Admin Dashboard locally, enter your owner email and a password of at least 8 characters. See /docs/SUPABASE_SETUP.md to connect Supabase.'}
              </p>
            </div>

            {loginError && (
              <div
                role="alert"
                className="bg-red-950/80 border border-red-500 text-red-200 p-3 text-xs flex items-start gap-2"
              >
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block font-display uppercase tracking-wider text-xs font-semibold text-warmWhite mb-1.5"
                >
                  Administrator Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="username"
                  placeholder="info@yourcompanyname.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="input-industrial"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block font-display uppercase tracking-wider text-xs font-semibold text-warmWhite mb-1.5"
                >
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="••••••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="input-industrial"
                />
              </div>

              <button
                type="submit"
                disabled={isLoggingIn}
                className="btn-primary-red w-full py-3.5 text-sm"
              >
                <Lock className="w-4 h-4" />
                <span>{isLoggingIn ? 'VERIFYING...' : 'SIGN IN TO ADMIN DASHBOARD'}</span>
              </button>
            </form>

            <div className="pt-3 border-t border-charcoal-800 text-[11px] text-warmGray flex items-center justify-between">
              <span>Public registration is disabled for security.</span>
              <Link to="/" className="text-amberGold-light hover:underline">
                &larr; Back to Website
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  // ============================================================================
  // AUTHENTICATED ADMIN DASHBOARD
  // ============================================================================
  return (
    <>
      <SEOHead
        title="Admin Dashboard | Your Company Name"
        description="Owner management dashboard for Your Company Name — Classic Tavern & Event Room."
        canonicalPath="/admin"
        noIndex
      />

      {/* TOP ADMIN BAR */}
      <div className="bg-charcoal-950 border-b-2 border-barRed py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="scoreboard-badge">
                <Database className="w-3.5 h-3.5 text-amberGold-light" />
                <span>
                  {isSupabaseConnected ? 'SUPABASE CONNECTED' : 'LOCAL PREVIEW STORAGE'}
                </span>
              </span>
              <span className="text-xs font-mono text-warmGray">
                Signed in as <strong className="text-warmWhite">{adminEmail}</strong>
              </span>
            </div>
            <h1 className="font-display uppercase font-bold text-3xl sm:text-4xl text-warmWhite mt-1">
              OWNER <span className="text-amberGold-light">ADMIN DASHBOARD</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link to="/" className="btn-outline-industrial text-xs py-2 px-3.5">
              <span>View Public Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={logoutAdmin}
              className="btn-secondary-amber text-xs py-2 px-3.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      {/* TOAST FEEDBACK */}
      {toastMessage && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div
            role="status"
            className="bg-emerald-950/90 border border-emerald-500 text-emerald-200 px-4 py-3 text-sm flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{toastMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              className="text-xs underline"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* ADMIN SECTION NAVIGATION TABS */}
      <div className="bg-charcoal-900 border-b border-charcoal-700 sticky top-16 sm:top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 overflow-x-auto py-2">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'menu', label: 'Menu Management', icon: Utensils },
              { id: 'specials', label: 'Specials Management', icon: Tag },
              { id: 'events', label: 'Events Management', icon: Calendar },
              { id: 'gallery', label: 'Gallery Management', icon: Camera },
              { id: 'settings', label: 'Business Settings', icon: Settings },
              { id: 'inquiries', label: 'Reservation Inquiries', icon: Mail },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as AdminTab)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 font-display uppercase tracking-wider text-xs sm:text-sm font-semibold shrink-0 border-b-2 transition-colors ${
                    isActive
                      ? 'bg-charcoal-800 text-amberGold-light border-barRed'
                      : 'text-warmGray hover:text-warmWhite border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* MAIN ADMIN WORKSPACE */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* ================================================================
            TAB 1: DASHBOARD OVERVIEW
        ================================================================ */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bar-panel p-5 border-t-2 border-t-barRed">
                <span className="font-mono text-xs uppercase text-warmGray">Active Specials</span>
                <p className="font-display font-bold text-4xl text-warmWhite mt-1">
                  {activeSpecialsCount}
                </p>
                <p className="text-xs text-amberGold-light mt-1">
                  {specials.length} total ({specials.length - activeSpecialsCount} unpublished or
                  expired)
                </p>
              </div>

              <div className="bar-panel p-5 border-t-2 border-t-amberGold">
                <span className="font-mono text-xs uppercase text-warmGray">Upcoming Events</span>
                <p className="font-display font-bold text-4xl text-warmWhite mt-1">
                  {upcomingEventsList.length}
                </p>
                <p className="text-xs text-amberGold-light mt-1">
                  {events.length} total in database
                </p>
              </div>

              <div className="bar-panel p-5 border-t-2 border-t-barRed">
                <span className="font-mono text-xs uppercase text-warmGray">
                  Published Menu Items
                </span>
                <p className="font-display font-bold text-4xl text-warmWhite mt-1">
                  {publishedMenuItemsCount}
                </p>
                <p className="text-xs text-amberGold-light mt-1">
                  {menuItems.length - publishedMenuItemsCount} unpublished sample placeholders
                </p>
              </div>

              <div className="bar-panel p-5 border-t-2 border-t-amberGold">
                <span className="font-mono text-xs uppercase text-warmGray">
                  Party Room Inquiries
                </span>
                <p className="font-display font-bold text-4xl text-warmWhite mt-1">
                  {inquiries.length}
                </p>
                <p className="text-xs text-amberGold-light mt-1">
                  Delivered via Formspree + local log
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bar-panel p-6 sm:p-8 space-y-5">
              <h2 className="font-display uppercase font-bold text-2xl text-warmWhite">
                Quick Owner Actions
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                <button
                  type="button"
                  onClick={() => setActiveTab('menu')}
                  className="btn-primary-red py-3.5 text-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add / Publish Menu Items</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('specials')}
                  className="btn-secondary-amber py-3.5 text-xs"
                >
                  <Tag className="w-4 h-4" />
                  <span>Post a Food/Drink Special</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('events')}
                  className="btn-secondary-amber py-3.5 text-xs"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Create Watch Party / Event</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('gallery')}
                  className="btn-outline-industrial py-3.5 text-xs"
                >
                  <Camera className="w-4 h-4" />
                  <span>Upload Gallery Photos</span>
                </button>
              </div>
            </div>

            {/* Sample Data & Reset Utility */}
            <div className="bg-charcoal-900 border border-charcoal-700 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-warmGray">
              <div>
                <p className="font-display uppercase text-sm font-bold text-warmWhite">
                  Data Integrity &amp; Unpublished Sample Templates
                </p>
                <p className="mt-0.5">
                  Sample menu items, specials, and events come pre-loaded as{' '}
                  <strong className="text-amberGold-light">Unpublished</strong> so fabricated prices
                  or events are never displayed on the public site until you verify and publish
                  them.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  resetToDefaults();
                  showToast('Reset local preview data to initial defaults.');
                }}
                className="btn-outline-industrial text-xs py-2 px-3 shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Demo Defaults</span>
              </button>
            </div>
          </div>
        )}

        {/* ================================================================
            TAB 2: MENU MANAGEMENT
        ================================================================ */}
        {activeTab === 'menu' && (
          <div className="space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Add / Edit Menu Item Form */}
              <form
                onSubmit={handleSaveMenuItem}
                className="lg:col-span-5 bar-panel p-6 border-t-4 border-t-barRed space-y-4"
              >
                <h2 className="font-display uppercase font-bold text-2xl text-warmWhite">
                  {editingMenuItem.id ? 'Edit Menu Item' : 'Add New Menu Item'}
                </h2>

                {menuFormError && (
                  <div className="bg-red-950/80 border border-red-500 text-red-200 p-3 text-xs">
                    {menuFormError}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="menu-cat"
                    className="block font-display uppercase text-xs text-warmWhite mb-1"
                  >
                    Category *
                  </label>
                  <select
                    id="menu-cat"
                    value={editingMenuItem.category_id || ''}
                    onChange={(e) =>
                      setEditingMenuItem({ ...editingMenuItem, category_id: e.target.value })
                    }
                    className="input-industrial"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="menu-name"
                    className="block font-display uppercase text-xs text-warmWhite mb-1"
                  >
                    Item Name *
                  </label>
                  <input
                    id="menu-name"
                    type="text"
                    required
                    placeholder="e.g., Hot Wings (12 pc) or House Pale Ale Draft"
                    value={editingMenuItem.name || ''}
                    onChange={(e) =>
                      setEditingMenuItem({ ...editingMenuItem, name: e.target.value })
                    }
                    className="input-industrial"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="menu-price"
                      className="block font-display uppercase text-xs text-warmWhite mb-1"
                    >
                      Verified Price *
                    </label>
                    <input
                      id="menu-price"
                      type="text"
                      placeholder="e.g., $9.95"
                      value={editingMenuItem.price || ''}
                      onChange={(e) =>
                        setEditingMenuItem({ ...editingMenuItem, price: e.target.value })
                      }
                      className="input-industrial"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="menu-order"
                      className="block font-display uppercase text-xs text-warmWhite mb-1"
                    >
                      Display Order
                    </label>
                    <input
                      id="menu-order"
                      type="number"
                      value={editingMenuItem.display_order ?? 1}
                      onChange={(e) =>
                        setEditingMenuItem({
                          ...editingMenuItem,
                          display_order: parseInt(e.target.value, 10) || 1,
                        })
                      }
                      className="input-industrial"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="menu-desc"
                    className="block font-display uppercase text-xs text-warmWhite mb-1"
                  >
                    Description
                  </label>
                  <textarea
                    id="menu-desc"
                    rows={3}
                    placeholder="Describe ingredients, preparation, or side options..."
                    value={editingMenuItem.description || ''}
                    onChange={(e) =>
                      setEditingMenuItem({ ...editingMenuItem, description: e.target.value })
                    }
                    className="input-industrial"
                  />
                </div>

                <div>
                  <label
                    htmlFor="menu-img"
                    className="block font-display uppercase text-xs text-warmWhite mb-1"
                  >
                    Optional Food/Drink Photo (Upload or URL)
                  </label>
                  <input
                    id="menu-img"
                    type="text"
                    placeholder="https://... or upload below"
                    value={editingMenuItem.image_url || ''}
                    onChange={(e) =>
                      setEditingMenuItem({ ...editingMenuItem, image_url: e.target.value })
                    }
                    className="input-industrial mb-2"
                  />
                  <label className="btn-outline-industrial text-xs py-2 px-3 cursor-pointer w-full">
                    <Upload className="w-3.5 h-3.5 text-amberGold-light" />
                    <span>Upload Image File</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleFileUpload(e.target.files?.[0], 'menu', (url) =>
                          setEditingMenuItem((prev) => ({ ...prev, image_url: url }))
                        )
                      }
                    />
                  </label>
                </div>

                <div className="flex flex-col gap-2 pt-1 text-xs">
                  <label className="inline-flex items-center gap-2 cursor-pointer text-warmWhite">
                    <input
                      type="checkbox"
                      checked={Boolean(editingMenuItem.is_featured)}
                      onChange={(e) =>
                        setEditingMenuItem({
                          ...editingMenuItem,
                          is_featured: e.target.checked,
                        })
                      }
                    />
                    <span>Feature this item on Homepage &amp; top of Menu</span>
                  </label>

                  <label className="inline-flex items-center gap-2 cursor-pointer text-warmWhite">
                    <input
                      type="checkbox"
                      checked={Boolean(editingMenuItem.is_published)}
                      onChange={(e) =>
                        setEditingMenuItem({
                          ...editingMenuItem,
                          is_published: e.target.checked,
                        })
                      }
                    />
                    <span>Publish immediately on public Menu &amp; PDF</span>
                  </label>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <button type="submit" className="btn-primary-red text-xs py-3 flex-1">
                    <Save className="w-4 h-4" />
                    <span>{editingMenuItem.id ? 'Update Item' : 'Save Menu Item'}</span>
                  </button>

                  {editingMenuItem.id && (
                    <button
                      type="button"
                      onClick={() =>
                        setEditingMenuItem({
                          category_id: categories[0]?.id || '',
                          name: '',
                          description: '',
                          price: '',
                          image_url: '',
                          is_featured: false,
                          is_published: true,
                        })
                      }
                      className="btn-outline-industrial text-xs py-3"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              {/* Right: Menu Items List & Category Manager */}
              <div className="lg:col-span-7 space-y-6">
                <div className="bar-panel p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-charcoal-700 pb-3">
                    <h3 className="font-display uppercase font-bold text-xl text-warmWhite">
                      Menu Items &amp; Sample Templates ({menuItems.length})
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {menuItems.map((item) => {
                      const cat = categories.find((c) => c.id === item.category_id);
                      return (
                        <div
                          key={item.id}
                          className="bg-charcoal-950 border border-charcoal-700 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[10px] uppercase px-2 py-0.5 bg-charcoal-800 border border-charcoal-600 text-amberGold-light">
                                {cat?.name || 'Uncategorized'}
                              </span>
                              <span
                                className={`font-mono text-[10px] uppercase px-2 py-0.5 border ${
                                  item.is_published
                                    ? 'bg-emerald-950/90 text-emerald-300 border-emerald-600'
                                    : 'bg-charcoal-900 text-warmGray border-charcoal-600'
                                }`}
                              >
                                {item.is_published ? 'Published' : 'Unpublished Sample / Draft'}
                              </span>
                              {item.is_featured && (
                                <span className="font-mono text-[10px] uppercase px-2 py-0.5 bg-barRed/20 border border-barRed text-warmWhite">
                                  ★ Featured
                                </span>
                              )}
                            </div>

                            <p className="font-display uppercase font-bold text-lg text-warmWhite">
                              {item.name}{' '}
                              <span className="text-amberGold-light font-mono text-sm ml-2">
                                {item.price}
                              </span>
                            </p>
                            {item.description && (
                              <p className="text-xs text-warmGray">{item.description}</p>
                            )}
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleTogglePublishMenuItem(item)}
                              className="btn-outline-industrial text-xs px-2.5 py-1.5"
                              title={item.is_published ? 'Unpublish' : 'Publish'}
                            >
                              {item.is_published ? (
                                <EyeOff className="w-3.5 h-3.5" />
                              ) : (
                                <Eye className="w-3.5 h-3.5 text-emerald-400" />
                              )}
                              <span>{item.is_published ? 'Hide' : 'Publish'}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setEditingMenuItem(item);
                                setMenuFormError(null);
                              }}
                              className="btn-outline-industrial text-xs px-2.5 py-1.5"
                            >
                              <Edit3 className="w-3.5 h-3.5 text-amberGold-light" />
                              <span>Edit</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                deleteMenuItem(item.id);
                                showToast(`Deleted "${item.name}".`);
                              }}
                              className="btn-outline-industrial text-xs px-2.5 py-1.5 text-red-400"
                              aria-label={`Delete ${item.name}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Category Management Card */}
                <div className="bar-panel p-6 space-y-4">
                  <h3 className="font-display uppercase font-bold text-xl text-warmWhite">
                    Organize Menu Categories
                  </h3>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="New category name (e.g., Late Night Bites)"
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      className="input-industrial"
                    />
                    <button
                      type="button"
                      onClick={async () => {
                        if (!newCategoryName.trim()) return;
                        await saveCategory({
                          name: newCategoryName.trim(),
                          slug: newCategoryName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                          display_order: categories.length + 1,
                          is_active: true,
                        });
                        setNewCategoryName('');
                        showToast('Added menu category.');
                      }}
                      className="btn-secondary-amber text-xs px-4 shrink-0"
                    >
                      <FolderPlus className="w-4 h-4" />
                      <span>Add Category</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {categories.map((cat) => (
                      <div
                        key={cat.id}
                        className="bg-charcoal-950 border border-charcoal-700 px-3.5 py-2.5 flex items-center justify-between text-xs"
                      >
                        <div>
                          <span className="font-display uppercase font-bold text-sm text-warmWhite">
                            {cat.display_order}. {cat.name}
                          </span>
                          <span className="ml-2 font-mono text-[10px] text-warmGray">
                            ({cat.is_active ? 'Active' : 'Hidden'})
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              saveCategory({ ...cat, is_active: !cat.is_active })
                            }
                            className="text-amberGold-light hover:underline font-mono"
                          >
                            {cat.is_active ? 'Disable' : 'Enable'}
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteCategory(cat.id)}
                            className="text-red-400 hover:underline font-mono ml-2"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            TAB 3: SPECIALS MANAGEMENT
        ================================================================ */}
        {activeTab === 'specials' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!editingSpecial.title?.trim()) return;
                await saveSpecial({
                  ...editingSpecial,
                  title: editingSpecial.title.trim(),
                });
                setEditingSpecial({
                  title: '',
                  description: '',
                  price: '',
                  image_url: '',
                  start_date: getStLouisTodayIso(),
                  end_date: '',
                  is_featured: false,
                  is_published: true,
                });
                showToast('Saved special.');
              }}
              className="lg:col-span-5 bar-panel p-6 border-t-4 border-t-barRed space-y-4"
            >
              <h2 className="font-display uppercase font-bold text-2xl text-warmWhite">
                {editingSpecial.id ? 'Edit Special' : 'Add Food / Drink Special'}
              </h2>

              <div>
                <label
                  htmlFor="spec-title"
                  className="block font-display uppercase text-xs text-warmWhite mb-1"
                >
                  Special Title *
                </label>
                <input
                  id="spec-title"
                  type="text"
                  required
                  placeholder="e.g., Domestic Beer Bucket Special"
                  value={editingSpecial.title || ''}
                  onChange={(e) =>
                    setEditingSpecial({ ...editingSpecial, title: e.target.value })
                  }
                  className="input-industrial"
                />
              </div>

              <div>
                <label
                  htmlFor="spec-price"
                  className="block font-display uppercase text-xs text-warmWhite mb-1"
                >
                  Special Price
                </label>
                <input
                  id="spec-price"
                  type="text"
                  placeholder="e.g., $15 Bucket"
                  value={editingSpecial.price || ''}
                  onChange={(e) =>
                    setEditingSpecial({ ...editingSpecial, price: e.target.value })
                  }
                  className="input-industrial"
                />
              </div>

              <div>
                <label
                  htmlFor="spec-desc"
                  className="block font-display uppercase text-xs text-warmWhite mb-1"
                >
                  Description
                </label>
                <textarea
                  id="spec-desc"
                  rows={3}
                  placeholder="Details, times, or restrictions..."
                  value={editingSpecial.description || ''}
                  onChange={(e) =>
                    setEditingSpecial({ ...editingSpecial, description: e.target.value })
                  }
                  className="input-industrial"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="spec-start"
                    className="block font-display uppercase text-xs text-warmWhite mb-1"
                  >
                    Start Date
                  </label>
                  <input
                    id="spec-start"
                    type="date"
                    value={editingSpecial.start_date || ''}
                    onChange={(e) =>
                      setEditingSpecial({ ...editingSpecial, start_date: e.target.value })
                    }
                    className="input-industrial"
                  />
                </div>

                <div>
                  <label
                    htmlFor="spec-end"
                    className="block font-display uppercase text-xs text-warmWhite mb-1"
                  >
                    Expiration Date
                  </label>
                  <input
                    id="spec-end"
                    type="date"
                    value={editingSpecial.end_date || ''}
                    onChange={(e) =>
                      setEditingSpecial({ ...editingSpecial, end_date: e.target.value })
                    }
                    className="input-industrial"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="spec-img"
                  className="block font-display uppercase text-xs text-warmWhite mb-1"
                >
                  Photograph (Upload or URL)
                </label>
                <input
                  id="spec-img"
                  type="text"
                  placeholder="https://... or upload below"
                  value={editingSpecial.image_url || ''}
                  onChange={(e) =>
                    setEditingSpecial({ ...editingSpecial, image_url: e.target.value })
                  }
                  className="input-industrial mb-2"
                />
                <label className="btn-outline-industrial text-xs py-2 px-3 cursor-pointer w-full">
                  <Upload className="w-3.5 h-3.5 text-amberGold-light" />
                  <span>Upload Special Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFileUpload(e.target.files?.[0], 'specials', (url) =>
                        setEditingSpecial((prev) => ({ ...prev, image_url: url }))
                      )
                    }
                  />
                </label>
              </div>

              <div className="flex flex-col gap-2 text-xs pt-1">
                <label className="inline-flex items-center gap-2 cursor-pointer text-warmWhite">
                  <input
                    type="checkbox"
                    checked={Boolean(editingSpecial.is_featured)}
                    onChange={(e) =>
                      setEditingSpecial({ ...editingSpecial, is_featured: e.target.checked })
                    }
                  />
                  <span>Feature at the top of the Specials page</span>
                </label>

                <label className="inline-flex items-center gap-2 cursor-pointer text-warmWhite">
                  <input
                    type="checkbox"
                    checked={Boolean(editingSpecial.is_published)}
                    onChange={(e) =>
                      setEditingSpecial({ ...editingSpecial, is_published: e.target.checked })
                    }
                  />
                  <span>Publish on public Specials page</span>
                </label>
              </div>

              <button type="submit" className="btn-primary-red w-full text-xs py-3">
                <Save className="w-4 h-4" />
                <span>{editingSpecial.id ? 'Update Special' : 'Save Special'}</span>
              </button>
            </form>

            <div className="lg:col-span-7 bar-panel p-6 space-y-4">
              <h3 className="font-display uppercase font-bold text-xl text-warmWhite border-b border-charcoal-700 pb-3">
                Manage Specials ({specials.length})
              </h3>
              <p className="text-xs text-warmGray">
                Specials with an expiration date earlier than today ({todayIso}) are automatically
                hidden from the public website.
              </p>

              <div className="space-y-3">
                {specials.map((spec) => {
                  const expired = isSpecialExpired(spec, todayIso);
                  const active = isSpecialCurrentlyActive(spec, todayIso);
                  return (
                    <div
                      key={spec.id}
                      className="bg-charcoal-950 border border-charcoal-700 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`font-mono text-[10px] uppercase px-2 py-0.5 border ${
                              active
                                ? 'bg-emerald-950/90 text-emerald-300 border-emerald-600'
                                : expired
                                ? 'bg-red-950/90 text-red-300 border-red-600'
                                : 'bg-charcoal-800 text-warmGray border-charcoal-600'
                            }`}
                          >
                            {active
                              ? 'Active on Public Site'
                              : expired
                              ? 'Expired (Auto-Hidden)'
                              : 'Unpublished Draft'}
                          </span>
                          {spec.is_featured && (
                            <span className="font-mono text-[10px] uppercase px-2 py-0.5 bg-amberGold/20 border border-amberGold text-amberGold-light">
                              ★ Featured
                            </span>
                          )}
                        </div>

                        <p className="font-display uppercase font-bold text-lg text-warmWhite">
                          {spec.title}{' '}
                          <span className="text-amberGold-light font-mono text-sm ml-2">
                            {spec.price}
                          </span>
                        </p>
                        <p className="text-xs text-warmGray">{spec.description}</p>
                        <p className="text-[11px] font-mono text-warmGray">
                          Dates: {spec.start_date || 'Any'} &rarr; {spec.end_date || 'No Expiration'}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            saveSpecial({ ...spec, is_published: !spec.is_published })
                          }
                          className="btn-outline-industrial text-xs px-2.5 py-1.5"
                        >
                          {spec.is_published ? 'Unpublish' : 'Publish'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingSpecial(spec)}
                          className="btn-outline-industrial text-xs px-2.5 py-1.5"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-amberGold-light" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteSpecial(spec.id)}
                          className="btn-outline-industrial text-xs px-2.5 py-1.5 text-red-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            TAB 4: EVENTS MANAGEMENT
        ================================================================ */}
        {activeTab === 'events' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!editingEvent.title?.trim() || !editingEvent.event_date) return;
                await saveEvent({
                  ...editingEvent,
                  title: editingEvent.title.trim(),
                  event_date: editingEvent.event_date,
                });
                setEditingEvent({
                  title: '',
                  description: '',
                  event_date: getStLouisTodayIso(),
                  start_time: '7:00 PM',
                  end_time: '11:30 PM',
                  image_url: '',
                  optional_details: '',
                  is_published: true,
                });
                showToast('Saved event.');
              }}
              className="lg:col-span-5 bar-panel p-6 border-t-4 border-t-barRed space-y-4"
            >
              <h2 className="font-display uppercase font-bold text-2xl text-warmWhite">
                {editingEvent.id ? 'Edit Event' : 'Create Watch Party / Event'}
              </h2>

              <div>
                <label
                  htmlFor="evt-title"
                  className="block font-display uppercase text-xs text-warmWhite mb-1"
                >
                  Event Title *
                </label>
                <input
                  id="evt-title"
                  type="text"
                  required
                  placeholder="e.g., Sunday Kickoff Watch Party"
                  value={editingEvent.title || ''}
                  onChange={(e) =>
                    setEditingEvent({ ...editingEvent, title: e.target.value })
                  }
                  className="input-industrial"
                />
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label
                    htmlFor="evt-date"
                    className="block font-display uppercase text-xs text-warmWhite mb-1"
                  >
                    Event Date *
                  </label>
                  <input
                    id="evt-date"
                    type="date"
                    required
                    value={editingEvent.event_date || ''}
                    onChange={(e) =>
                      setEditingEvent({ ...editingEvent, event_date: e.target.value })
                    }
                    className="input-industrial"
                  />
                </div>
                <div>
                  <label
                    htmlFor="evt-start"
                    className="block font-display uppercase text-xs text-warmWhite mb-1"
                  >
                    Start Time
                  </label>
                  <input
                    id="evt-start"
                    type="text"
                    placeholder="12:00 PM"
                    value={editingEvent.start_time || ''}
                    onChange={(e) =>
                      setEditingEvent({ ...editingEvent, start_time: e.target.value })
                    }
                    className="input-industrial"
                  />
                </div>
                <div>
                  <label
                    htmlFor="evt-end"
                    className="block font-display uppercase text-xs text-warmWhite mb-1"
                  >
                    End Time
                  </label>
                  <input
                    id="evt-end"
                    type="text"
                    placeholder="11:00 PM"
                    value={editingEvent.end_time || ''}
                    onChange={(e) =>
                      setEditingEvent({ ...editingEvent, end_time: e.target.value })
                    }
                    className="input-industrial"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="evt-desc"
                  className="block font-display uppercase text-xs text-warmWhite mb-1"
                >
                  Event Description
                </label>
                <textarea
                  id="evt-desc"
                  rows={3}
                  placeholder="Describe the watch party, costume contest, or promotion..."
                  value={editingEvent.description || ''}
                  onChange={(e) =>
                    setEditingEvent({ ...editingEvent, description: e.target.value })
                  }
                  className="input-industrial"
                />
              </div>

              <div>
                <label
                  htmlFor="evt-details"
                  className="block font-display uppercase text-xs text-warmWhite mb-1"
                >
                  Optional Event Details
                </label>
                <input
                  id="evt-details"
                  type="text"
                  placeholder="e.g., No Cover • Full Kitchen • Heated Patio Open"
                  value={editingEvent.optional_details || ''}
                  onChange={(e) =>
                    setEditingEvent({ ...editingEvent, optional_details: e.target.value })
                  }
                  className="input-industrial"
                />
              </div>

              <div>
                <label
                  htmlFor="evt-img"
                  className="block font-display uppercase text-xs text-warmWhite mb-1"
                >
                  Event Flyer / Image (Upload or URL)
                </label>
                <input
                  id="evt-img"
                  type="text"
                  placeholder="https://... or upload below"
                  value={editingEvent.image_url || ''}
                  onChange={(e) =>
                    setEditingEvent({ ...editingEvent, image_url: e.target.value })
                  }
                  className="input-industrial mb-2"
                />
                <label className="btn-outline-industrial text-xs py-2 px-3 cursor-pointer w-full">
                  <Upload className="w-3.5 h-3.5 text-amberGold-light" />
                  <span>Upload Event Flyer</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFileUpload(e.target.files?.[0], 'events', (url) =>
                        setEditingEvent((prev) => ({ ...prev, image_url: url }))
                      )
                    }
                  />
                </label>
              </div>

              <label className="inline-flex items-center gap-2 cursor-pointer text-xs text-warmWhite">
                <input
                  type="checkbox"
                  checked={Boolean(editingEvent.is_published)}
                  onChange={(e) =>
                    setEditingEvent({ ...editingEvent, is_published: e.target.checked })
                  }
                />
                <span>Publish on public Events page</span>
              </label>

              <button type="submit" className="btn-primary-red w-full text-xs py-3">
                <Save className="w-4 h-4" />
                <span>{editingEvent.id ? 'Update Event' : 'Save Event'}</span>
              </button>
            </form>

            <div className="lg:col-span-7 bar-panel p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-charcoal-700 pb-3">
                <h3 className="font-display uppercase font-bold text-xl text-warmWhite">
                  Events Schedule ({events.length})
                </h3>

                <label className="inline-flex items-center gap-2 text-xs text-warmGray cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.hide_past_events === 'true'}
                    onChange={(e) =>
                      updateSettings({
                        hide_past_events: e.target.checked ? 'true' : 'false',
                      })
                    }
                  />
                  <span>Hide past events completely on public page</span>
                </label>
              </div>

              <div className="space-y-3">
                {events.map((evt) => {
                  const isPast = evt.event_date < todayIso;
                  return (
                    <div
                      key={evt.id}
                      className="bg-charcoal-950 border border-charcoal-700 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-amberGold-light">
                            {evt.event_date}
                          </span>
                          <span
                            className={`font-mono text-[10px] uppercase px-2 py-0.5 border ${
                              evt.is_published
                                ? 'bg-emerald-950/90 text-emerald-300 border-emerald-600'
                                : 'bg-charcoal-800 text-warmGray border-charcoal-600'
                            }`}
                          >
                            {evt.is_published ? 'Published' : 'Unpublished Draft'}
                          </span>
                          {isPast && (
                            <span className="font-mono text-[10px] uppercase px-2 py-0.5 bg-charcoal-800 text-warmGray">
                              Past Event
                            </span>
                          )}
                        </div>
                        <p className="font-display uppercase font-bold text-lg text-warmWhite">
                          {evt.title}
                        </p>
                        <p className="text-xs text-warmGray">{evt.description}</p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            saveEvent({ ...evt, is_published: !evt.is_published })
                          }
                          className="btn-outline-industrial text-xs px-2.5 py-1.5"
                        >
                          {evt.is_published ? 'Unpublish' : 'Publish'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingEvent(evt)}
                          className="btn-outline-industrial text-xs px-2.5 py-1.5"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-amberGold-light" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteEvent(evt.id)}
                          className="btn-outline-industrial text-xs px-2.5 py-1.5 text-red-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            TAB 5: GALLERY MANAGEMENT
        ================================================================ */}
        {activeTab === 'gallery' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!editingGallery.image_url?.trim() || !editingGallery.category) return;
                await saveGalleryImage({
                  ...editingGallery,
                  image_url: editingGallery.image_url.trim(),
                  category: editingGallery.category,
                });
                setEditingGallery({
                  image_url: '',
                  category: 'Bar Interior',
                  caption: '',
                  display_order: galleryImages.length + 2,
                  is_published: true,
                  is_placeholder: false,
                });
                showToast('Saved gallery photo.');
              }}
              className="lg:col-span-5 bar-panel p-6 border-t-4 border-t-barRed space-y-4"
            >
              <h2 className="font-display uppercase font-bold text-2xl text-warmWhite">
                {editingGallery.id ? 'Edit Gallery Photo' : 'Upload Gallery Photo'}
              </h2>

              <div>
                <label
                  htmlFor="gal-cat"
                  className="block font-display uppercase text-xs text-warmWhite mb-1"
                >
                  Category *
                </label>
                <select
                  id="gal-cat"
                  value={editingGallery.category || 'Bar Interior'}
                  onChange={(e) =>
                    setEditingGallery({
                      ...editingGallery,
                      category: e.target.value as GalleryCategory,
                    })
                  }
                  className="input-industrial"
                >
                  {GALLERY_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="gal-url"
                  className="block font-display uppercase text-xs text-warmWhite mb-1"
                >
                  Image File or URL *
                </label>
                <input
                  id="gal-url"
                  type="text"
                  required
                  placeholder="/images/tavern/... or upload below"
                  value={editingGallery.image_url || ''}
                  onChange={(e) =>
                    setEditingGallery({ ...editingGallery, image_url: e.target.value })
                  }
                  className="input-industrial mb-2"
                />
                <label className="btn-outline-industrial text-xs py-2 px-3 cursor-pointer w-full">
                  <Upload className="w-3.5 h-3.5 text-amberGold-light" />
                  <span>Upload Photo to Storage</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFileUpload(e.target.files?.[0], 'gallery', (url) =>
                        setEditingGallery((prev) => ({
                          ...prev,
                          image_url: url,
                          is_placeholder: false,
                        }))
                      )
                    }
                  />
                </label>
              </div>

              <div>
                <label
                  htmlFor="gal-caption"
                  className="block font-display uppercase text-xs text-warmWhite mb-1"
                >
                  Caption
                </label>
                <input
                  id="gal-caption"
                  type="text"
                  placeholder="e.g., Heated outdoor patio on game night"
                  value={editingGallery.caption || ''}
                  onChange={(e) =>
                    setEditingGallery({ ...editingGallery, caption: e.target.value })
                  }
                  className="input-industrial"
                />
              </div>

              <div>
                <label
                  htmlFor="gal-order"
                  className="block font-display uppercase text-xs text-warmWhite mb-1"
                >
                  Display Order
                </label>
                <input
                  id="gal-order"
                  type="number"
                  value={editingGallery.display_order ?? 1}
                  onChange={(e) =>
                    setEditingGallery({
                      ...editingGallery,
                      display_order: parseInt(e.target.value, 10) || 1,
                    })
                  }
                  className="input-industrial"
                />
              </div>

              <button type="submit" className="btn-primary-red w-full text-xs py-3">
                <Save className="w-4 h-4" />
                <span>{editingGallery.id ? 'Update Photo' : 'Add to Gallery'}</span>
              </button>
            </form>

            <div className="lg:col-span-7 bar-panel p-6 space-y-4">
              <h3 className="font-display uppercase font-bold text-xl text-warmWhite border-b border-charcoal-700 pb-3">
                Gallery Photos ({galleryImages.length})
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {galleryImages.map((img) => (
                  <div
                    key={img.id}
                    className="bg-charcoal-950 border border-charcoal-700 overflow-hidden flex flex-col justify-between"
                  >
                    <div className="aspect-[16/10] bg-charcoal-900 overflow-hidden relative">
                      <img
                        src={img.image_url}
                        alt={img.caption}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2 left-2 bg-charcoal-950/90 px-2 py-0.5 font-mono text-[10px] uppercase text-amberGold-light">
                        #{img.display_order} • {img.category}
                      </span>
                    </div>
                    <div className="p-3 space-y-2">
                      <p className="text-xs text-warmGray line-clamp-2">{img.caption}</p>
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingGallery(img)}
                          className="btn-outline-industrial text-xs px-2.5 py-1"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteGalleryImage(img.id)}
                          className="btn-outline-industrial text-xs px-2.5 py-1 text-red-400"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            TAB 6: BUSINESS SETTINGS
        ================================================================ */}
        {activeTab === 'settings' && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await updateSettings(settingsForm);
              showToast('Updated business settings & hours.');
            }}
            className="bar-panel p-6 sm:p-8 border-t-4 border-t-barRed space-y-8"
          >
            <div className="flex items-center justify-between border-b border-charcoal-700 pb-4">
              <div>
                <h2 className="font-display uppercase font-bold text-2xl text-warmWhite">
                  Business Hours, Kitchen Note &amp; Integrations
                </h2>
                <p className="text-xs text-warmGray mt-1">
                  Changes made here update the live Hours &amp; Location page, Order Now buttons,
                  and footer across the entire website.
                </p>
              </div>
              <button type="submit" className="btn-primary-red text-xs py-3 px-6">
                <Save className="w-4 h-4" />
                <span>SAVE ALL SETTINGS</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Published Hours (Mon-Sun) */}
              <div className="space-y-4">
                <h3 className="font-display uppercase font-bold text-lg text-amberGold-light flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>Published Daily Hours</span>
                </h3>

                {(
                  [
                    ['Monday', 'hours_monday'],
                    ['Tuesday', 'hours_tuesday'],
                    ['Wednesday', 'hours_wednesday'],
                    ['Thursday', 'hours_thursday'],
                    ['Friday', 'hours_friday'],
                    ['Saturday', 'hours_saturday'],
                    ['Sunday', 'hours_sunday'],
                  ] as const
                ).map(([dayLabel, key]) => (
                  <div key={key} className="grid grid-cols-3 items-center gap-3">
                    <label
                      htmlFor={`set-${key}`}
                      className="text-xs font-display uppercase text-warmWhite"
                    >
                      {dayLabel}
                    </label>
                    <input
                      id={`set-${key}`}
                      type="text"
                      value={settingsForm[key]}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, [key]: e.target.value })
                      }
                      className="input-industrial col-span-2 py-2"
                    />
                  </div>
                ))}

                <div className="pt-2">
                  <label
                    htmlFor="set-kitchen"
                    className="block font-display uppercase text-xs text-warmWhite mb-1"
                  >
                    Configurable Kitchen Hours Note
                  </label>
                  <input
                    id="set-kitchen"
                    type="text"
                    value={settingsForm.kitchen_hours_note}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, kitchen_hours_note: e.target.value })
                    }
                    className="input-industrial"
                  />
                </div>
              </div>

              {/* Ordering, Contact & Social Links */}
              <div className="space-y-4">
                  <h3 className="font-display uppercase font-bold text-lg text-amberGold-light flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    <span>Online Ordering, Contact &amp; Tap Note</span>
                  </h3>

                  <div>
                    <label
                      htmlFor="set-square"
                      className="block font-display uppercase text-xs text-warmWhite mb-1"
                    >
                      Online Ordering URL (Opens in New Tab)
                    </label>
                    <input
                      id="set-square"
                      type="text"
                    value={settingsForm.square_ordering_url}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        square_ordering_url: e.target.value,
                      })
                    }
                    className="input-industrial"
                  />
                </div>

                <div>
                  <label
                    htmlFor="set-phone"
                    className="block font-display uppercase text-xs text-warmWhite mb-1"
                  >
                    Display Phone Number
                  </label>
                  <input
                    id="set-phone"
                    type="text"
                    value={settingsForm.phone_display}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, phone_display: e.target.value })
                    }
                    className="input-industrial"
                  />
                </div>

                <div>
                  <label
                    htmlFor="set-insta"
                    className="block font-display uppercase text-xs text-warmWhite mb-1"
                  >
                    Instagram Profile URL
                  </label>
                  <input
                    id="set-insta"
                    type="url"
                    value={settingsForm.instagram_url}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, instagram_url: e.target.value })
                    }
                    className="input-industrial"
                  />
                </div>

                <div>
                  <label
                    htmlFor="set-maps"
                    className="block font-display uppercase text-xs text-warmWhite mb-1"
                  >
                    Google Maps Share URL
                  </label>
                  <input
                    id="set-maps"
                    type="url"
                    value={settingsForm.google_maps_url}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, google_maps_url: e.target.value })
                    }
                    className="input-industrial"
                  />
                </div>

                <div>
                  <label
                    htmlFor="set-draft"
                    className="block font-display uppercase text-xs text-warmWhite mb-1"
                  >
                    Rotating Draft Beer Description
                  </label>
                  <textarea
                    id="set-draft"
                    rows={3}
                    value={settingsForm.rotating_draft_note}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        rotating_draft_note: e.target.value,
                      })
                    }
                    className="input-industrial"
                  />
                </div>
              </div>
            </div>
          </form>
        )}

        {/* ================================================================
            TAB 7: RESERVATION INQUIRIES
        ================================================================ */}
        {activeTab === 'inquiries' && (
          <div className="bar-panel p-6 sm:p-8 border-t-4 border-t-amberGold space-y-6">
            <div className="space-y-2">
              <h2 className="font-display uppercase font-bold text-2xl text-warmWhite">
                Private Party Room Reservation Inquiries
              </h2>
              <div className="bg-charcoal-950 border-l-4 border-amberGold p-4 text-xs sm:text-sm text-warmGray space-y-1">
                <p className="text-warmWhite font-semibold">
                  How Party Room Inquiries Are Delivered:
                </p>
                <p>
                  Party room reservation inquiries submitted on <code>/reservations</code> are sent
                  directly to your email inbox and Formspree dashboard via{' '}
                  <code className="text-amberGold-light">{settings.formspree_endpoint}</code>.
                  Formspree submissions do not automatically populate a remote Supabase table unless
                  you configure a Formspree Webhook in your Formspree account (documented in{' '}
                  <code>/docs/INTEGRATIONS.md</code>).
                </p>
                <p>
                  For convenience during local testing, any inquiries submitted from this browser
                  are also shown below:
                </p>
              </div>
            </div>

            {inquiries.length > 0 ? (
              <div className="space-y-3">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="bg-charcoal-950 border border-charcoal-700 p-4 space-y-2 text-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display uppercase font-bold text-lg text-warmWhite">
                        {inq.full_name} ({inq.guest_count} Guests)
                      </span>
                      <span className="font-mono text-xs text-amberGold-light">
                        Requested: {inq.requested_date} @ {inq.preferred_start_time}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-warmGray">
                      Email: {inq.email} | Phone: {inq.phone}
                    </p>
                    {inq.comments && (
                      <p className="text-xs text-warmWhite/90 bg-charcoal-900 p-2.5 border border-charcoal-800">
                        {inq.comments}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-warmGray italic">
                No party room inquiries have been submitted in this browser session yet. Check your
                Formspree dashboard or test the form on the{' '}
                <Link to="/reservations" className="text-amberGold-light underline">
                  Reservations page
                </Link>
                .
              </p>
            )}
          </div>
        )}
      </div>
    </>
  );
};
