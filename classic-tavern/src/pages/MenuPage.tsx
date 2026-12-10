import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Banknote,
  Beer,
  CheckCircle2,
  Download,
  ExternalLink,
  Info,
  Phone,
  ShoppingBag,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { useSiteData } from '../context/SiteDataContext';
import {
  generateAndDownloadMenuPdf,
  isMenuItemPublishableForPdf,
} from '../utils/menuPdfGenerator';

export const MenuPage: React.FC = () => {
  const { categories, menuItems, settings } = useSiteData();
  const [activeCategorySlug, setActiveCategorySlug] = useState<string>('all');
  const [pdfFeedback, setPdfFeedback] = useState<string | null>(null);

  const activeCategories = [...categories]
    .filter((c) => c.is_active)
    .sort((a, b) => a.display_order - b.display_order);

  // Only show published, verified items on the public-facing menu
  const publishedItems = menuItems.filter(
    (item) =>
      item.is_published &&
      !item.is_sample_placeholder &&
      !item.name.toUpperCase().includes('[SAMPLE PLACEHOLDER]')
  );

  const featuredItems = publishedItems.filter((item) => item.is_featured);

  const rotatingDraftCategory = activeCategories.find(
    (c) => c.slug === 'rotating-draft-beer' || c.name.toLowerCase().includes('rotating draft')
  );
  const rotatingDraftItems = rotatingDraftCategory
    ? publishedItems.filter((item) => item.category_id === rotatingDraftCategory.id)
    : [];

  const handleDownloadPdf = () => {
    const result = generateAndDownloadMenuPdf(activeCategories, menuItems, settings);
    const verifiedCount = menuItems.filter(isMenuItemPublishableForPdf).length;
    if (result.success) {
      setPdfFeedback(
        verifiedCount > 0
          ? `Downloaded official Menu PDF (${verifiedCount} published item${verifiedCount === 1 ? '' : 's'}).`
          : 'Downloaded official Menu & Taproom Info Sheet PDF (no unpublished placeholder prices included).'
      );
      setTimeout(() => setPdfFeedback(null), 5000);
    }
  };

  const handleJumpToCategory = (slug: string) => {
    setActiveCategorySlug(slug);
    if (slug !== 'all') {
      const target = document.getElementById(`category-${slug}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      window.scrollTo({ top: 280, behavior: 'smooth' });
    }
  };

  return (
    <>
      <SEOHead
        title="Menu & Drinks | Your Company Name — Classic Tavern & Event Room (St. Louis, MO)"
        description="Explore the full kitchen menu and rotating draft beer selection at Your Company Name — Classic Tavern & Event Room (123 Main Street, St. Louis, MO 63101). Download our printable PDF menu or order online."
        canonicalPath="/menu"
      />

      {/* PAGE HEADER */}
      <section className="bg-charcoal-950 border-b-2 border-barRed/80 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="scoreboard-badge">
                <Utensils className="w-3.5 h-3.5 text-barRed-light" />
                <span>FULL RESTAURANT KITCHEN • ROTATING DRAFT BEERS • COLD DRINKS</span>
              </div>

              <h1 className="font-display uppercase font-bold text-4xl sm:text-6xl text-warmWhite tracking-tight">
                MENU &amp; <span className="text-amberGold-light">DRINKS</span>
              </h1>

              <p className="text-warmGray text-base sm:text-lg leading-relaxed">
                Made-to-order food from our full tavern kitchen, ice-cold bottles, full bar
                pours, and our rotating draft beer tap wall at 123 Main Street.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-mono text-amberGold-light">
                <span className="bg-charcoal-900 border border-charcoal-700 px-3 py-1">
                  {settings.kitchen_hours_note}
                </span>
                <span className="bg-charcoal-900 border border-charcoal-700 px-3 py-1 inline-flex items-center gap-1.5">
                  <Banknote className="w-3.5 h-3.5" />
                  <span>Cash Only In-House • ATM On-Site</span>
                </span>
              </div>
            </div>

            {/* Action Buttons: Download Menu PDF & Order Now */}
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleDownloadPdf}
                className="btn-secondary-amber text-sm sm:text-base px-6 py-3.5"
              >
                <Download className="w-4 h-4 text-amberGold-light" />
                <span>DOWNLOAD MENU PDF</span>
              </button>

              <a
                href={settings.square_ordering_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-red text-sm sm:text-base px-6 py-3.5"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>ORDER NOW</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-85" />
              </a>
            </div>
          </div>

          {pdfFeedback && (
            <div
              role="status"
              className="mt-4 bg-emerald-950/80 border border-emerald-600/60 text-emerald-200 px-4 py-2.5 text-xs sm:text-sm flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{pdfFeedback}</span>
            </div>
          )}
        </div>
      </section>

      {/* STICKY CATEGORY JUMP BAR */}
      <div className="sticky top-16 sm:top-20 z-30 bg-charcoal-900/95 backdrop-blur-md border-b border-charcoal-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div
            role="tablist"
            aria-label="Menu Category Navigation"
            className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
          >
            <button
              type="button"
              onClick={() => handleJumpToCategory('all')}
              className={`px-3.5 py-1.5 font-display uppercase tracking-wider text-xs sm:text-sm font-semibold shrink-0 border transition-colors ${
                activeCategorySlug === 'all'
                  ? 'bg-barRed text-warmWhite border-red-400/40'
                  : 'bg-charcoal-950 text-warmGray hover:text-warmWhite border-charcoal-700'
              }`}
            >
              All Categories
            </button>

            {activeCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleJumpToCategory(cat.slug)}
                className={`px-3.5 py-1.5 font-display uppercase tracking-wider text-xs sm:text-sm font-semibold shrink-0 border transition-colors ${
                  activeCategorySlug === cat.slug
                    ? 'bg-barRed text-warmWhite border-red-400/40'
                    : 'bg-charcoal-950 text-warmGray hover:text-warmWhite border-charcoal-700'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN MENU CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-14">
        {/* ROTATING DRAFT BEER SPOTLIGHT BANNER */}
        <section
          id="category-rotating-draft-beer"
          aria-label="Rotating Draft Beer Selection"
          className="bar-panel border-2 border-amberGold/70 p-6 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 bg-amberGold/20 border border-amberGold text-amberGold-light font-mono uppercase text-xs px-3 py-1">
                <Beer className="w-4 h-4" />
                <span>ON TAP AT 123 MAIN STREET</span>
              </div>

              <h2 className="font-display uppercase font-bold text-2xl sm:text-4xl text-warmWhite tracking-tight">
                ROTATING DRAFT BEER SELECTION
              </h2>

              <p className="text-warmWhite/90 text-base sm:text-lg leading-relaxed">
                {settings.rotating_draft_note ||
                  "Our tap beers rotate regularly, so there's always something new to try. Stop in and see what's pouring!"}
              </p>

              {rotatingDraftItems.length > 0 && (
                <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {rotatingDraftItems.map((beer) => (
                    <div
                      key={beer.id}
                      className="bg-charcoal-950 border border-charcoal-600 p-4 flex items-start justify-between gap-3"
                    >
                      <div>
                        <h3 className="font-display uppercase font-bold text-base text-warmWhite">
                          {beer.name}
                        </h3>
                        {beer.description && (
                          <p className="text-xs text-warmGray mt-1">{beer.description}</p>
                        )}
                      </div>
                      {beer.price && (
                        <span className="font-mono font-bold text-amberGold-light text-sm shrink-0">
                          {beer.price}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-4 bg-charcoal-950 border border-charcoal-700 p-5 space-y-3 text-sm">
              <h3 className="font-display uppercase tracking-wider font-bold text-amberGold-light text-base">
                Want to Know What&apos;s on Tap Today?
              </h3>
              <p className="text-warmGray text-xs leading-relaxed">
                Because our kegs rotate frequently, call the bar or ask your bartender when you
                arrive for today&apos;s tap handles, domestic buckets, and drink specials.
              </p>
              <div className="pt-1 flex flex-col gap-2">
                <a href={settings.phone_link} className="btn-secondary-amber text-xs py-2.5">
                  <Phone className="w-3.5 h-3.5" />
                  <span>CALL {settings.phone_display}</span>
                </a>
                <Link to="/specials" className="btn-outline-industrial text-xs py-2">
                  <span>VIEW DRINK &amp; FOOD SPECIALS</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED ITEMS SECTION (When Published) */}
        {featuredItems.length > 0 && (
          <section aria-label="Featured Menu Items" className="space-y-6">
            <div className="flex items-center gap-2 border-b border-charcoal-700 pb-3">
              <Sparkles className="w-5 h-5 text-amberGold-light" />
              <h2 className="font-display uppercase font-bold text-2xl sm:text-3xl text-warmWhite">
                Featured House Favorites
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredItems.map((item) => (
                <article
                  key={item.id}
                  className="bar-panel overflow-hidden border-t-2 border-t-amberGold flex flex-col justify-between"
                >
                  {item.image_url && (
                    <div className="aspect-[16/9] bg-charcoal-950 border-b border-charcoal-700 overflow-hidden">
                      <img
                        src={item.image_url}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display uppercase font-bold text-xl text-warmWhite">
                          {item.name}
                        </h3>
                        {item.price && (
                          <span className="font-mono font-bold text-amberGold-light text-base shrink-0">
                            {item.price}
                          </span>
                        )}
                      </div>
                      {item.description && (
                        <p className="text-sm text-warmGray mt-2 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* PUBLISHED MENU CATEGORIES & ITEMS */}
        {publishedItems.length > 0 ? (
          <div className="space-y-12">
            {activeCategories.map((category) => {
              const itemsInCategory = publishedItems
                .filter((item) => item.category_id === category.id)
                .sort((a, b) => a.display_order - b.display_order);

              if (itemsInCategory.length === 0) return null;

              return (
                <section
                  key={category.id}
                  id={`category-${category.slug}`}
                  className="scroll-mt-36 space-y-5"
                >
                  <div className="flex items-center justify-between border-b-2 border-barRed pb-2.5">
                    <h2 className="font-display uppercase font-bold text-2xl sm:text-3xl text-warmWhite tracking-wide">
                      {category.name}
                    </h2>
                    <span className="font-mono text-xs text-warmGray uppercase">
                      {itemsInCategory.length} {itemsInCategory.length === 1 ? 'Item' : 'Items'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {itemsInCategory.map((item) => (
                      <article
                        key={item.id}
                        className="bar-panel p-5 flex flex-col sm:flex-row gap-4 justify-between hover:border-amberGold/50 transition-colors"
                      >
                        {item.image_url && (
                          <div className="w-full sm:w-28 h-36 sm:h-24 bg-charcoal-950 border border-charcoal-700 shrink-0 overflow-hidden">
                            <img
                              src={item.image_url}
                              alt={item.name}
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}

                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-baseline justify-between gap-3">
                              <h3 className="font-display uppercase font-bold text-lg sm:text-xl text-warmWhite">
                                {item.name}
                              </h3>
                              {item.price && (
                                <span className="font-mono font-bold text-amberGold-light text-base shrink-0">
                                  {item.price}
                                </span>
                              )}
                            </div>

                            {item.description && (
                              <p className="text-sm text-warmGray mt-1.5 leading-relaxed">
                                {item.description}
                              </p>
                            )}
                          </div>

                          {item.is_featured && (
                            <div className="mt-2">
                              <span className="inline-block font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 bg-barRed/20 border border-barRed text-warmWhite">
                                ★ Featured
                              </span>
                            </div>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          /* FACTUAL STATE WHEN NO MENU ITEMS ARE PUBLISHED YET (Zero Fabricated Prices) */
          <section className="space-y-8">
            <div className="bar-panel p-6 sm:p-8 border-l-4 border-l-barRed space-y-4">
              <div className="flex items-start gap-3">
                <Info className="w-6 h-6 text-amberGold-light shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <h2 className="font-display uppercase font-bold text-2xl text-warmWhite">
                    Full Kitchen &amp; Bar Menu — Verified Online Pricing Coming Soon
                  </h2>
                  <p className="text-sm sm:text-base text-warmGray leading-relaxed">
                    {settings.business_name} serves a full kitchen menu every week, including{' '}
                    <strong className="text-warmWhite">
                      Appetizers, Burgers, Sandwiches, Entrees, Sides, Desserts, Drinks, Beer, and
                      Rotating Draft Beer
                    </strong>
                    . To ensure 100% accuracy and never display unverified menu prices, items appear
                    below as soon as management publishes them in the{' '}
                    <Link to="/admin" className="text-amberGold-light underline">
                      Owner Admin Dashboard
                    </Link>{' '}
                    — or you can order online or call the bar at{' '}
                    <a href={settings.phone_link} className="text-amberGold-light underline">
                      {settings.phone_display}
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>

            {/* Category Directory Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {activeCategories.map((category) => (
                <div
                  key={category.id}
                  id={`category-${category.slug}`}
                  className="bar-panel p-6 border-t-2 border-t-charcoal-600 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-amberGold-light">
                      Kitchen &amp; Bar
                    </span>
                    <h3 className="font-display uppercase font-bold text-2xl text-warmWhite mt-1">
                      {category.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-warmGray mt-2 leading-relaxed">
                      {category.slug === 'rotating-draft-beer'
                        ? settings.rotating_draft_note
                        : `Ask your server or call ${settings.phone_display} for today's ${category.name.toLowerCase()} selections and current kitchen pricing.`}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-charcoal-700 flex items-center justify-between text-xs font-mono text-warmGray">
                    <span>Available In-House</span>
                    <a
                      href={settings.square_ordering_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amberGold-light hover:underline inline-flex items-center gap-1"
                    >
                      <span>Order Online</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* BOTTOM ORDER & DOWNLOAD CTA BAR */}
        <section className="bar-panel p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 border-t-2 border-t-barRed">
          <div className="space-y-1 text-center md:text-left">
            <h2 className="font-display uppercase font-bold text-2xl text-warmWhite">
              READY TO ORDER OR CALL IN?
            </h2>
            <p className="text-sm text-warmGray">
              Order online, download our printable menu PDF, or call{' '}
              <a href={settings.phone_link} className="text-amberGold-light underline">
                {settings.phone_display}
              </a>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="btn-outline-industrial"
            >
              <Download className="w-4 h-4 text-amberGold-light" />
              <span>DOWNLOAD MENU PDF</span>
            </button>

            <a
              href={settings.square_ordering_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-red"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>ORDER NOW</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>
      </div>
    </>
  );
};
