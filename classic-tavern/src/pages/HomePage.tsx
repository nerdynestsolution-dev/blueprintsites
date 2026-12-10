import React from 'react';
import { Link } from 'react-router-dom';
import {
  Banknote,
  Beer,
  Calendar,
  ExternalLink,
  Flame,
  Gamepad2,
  Instagram,
  MapPin,
  PartyPopper,
  Phone,
  ShoppingBag,
  Target,
  Trophy,
  Tv,
  Users,
  Utensils,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { useSiteData } from '../context/SiteDataContext';

const HIGHLIGHTS = [
  {
    icon: Tv,
    title: '40+ TVs & Every Major Sports Package',
    desc: 'Wall-to-wall sightlines throughout the bar so you never miss a play.',
  },
  {
    icon: Utensils,
    title: 'Full Kitchen & Great Food',
    desc: 'Hearty burgers, sandwiches, appetizers, entrees, and rotating draft beers.',
  },
  {
    icon: Flame,
    title: 'Heated, Covered Outdoor Patio',
    desc: 'Year-round outdoor seating that stays warm and dry in every season.',
  },
  {
    icon: Gamepad2,
    title: 'Pool, Shuffleboard, Darts & More',
    desc: 'Two pool tables, full-size shuffleboard, soft-tip darts, and Golden Tee.',
  },
  {
    icon: Users,
    title: 'Free Private Party Room',
    desc: 'Accommodates approximately 60 guests and is 100% FREE to reserve.',
  },
];

const SPORTS_PACKAGES = [
  { name: 'NFL', detail: 'Sunday & Primetime Football Action' },
  { name: 'College Football', detail: 'Saturday Kickoffs & Conference Matchups' },
  { name: 'NHL', detail: 'St. Louis Hockey & League-Wide Action' },
  { name: 'MLB', detail: 'St. Louis Baseball & Pennant Chases' },
  { name: 'NBA', detail: 'Regular Season & Playoff Basketball' },
  { name: 'Soccer', detail: 'MLS, International & Club Matches' },
  { name: 'Other Major Sporting Events', detail: 'Golf, Bracket Tournaments & Championship Nights' },
];

const GAMES_SHOWCASE = [
  {
    title: 'Two Pool Tables',
    subtitle: 'Rack Up a Game',
    desc: 'Two well-maintained billiard tables with plenty of room for friendly competition.',
    image:
      'https://images.unsplash.com/photo-1611251135345-18c56206b863?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Full-Size Shuffleboard',
    subtitle: 'Classic Bar Tradition',
    desc: 'Full-length table shuffleboard ready for singles or team games with a cold drink in hand.',
    image:
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Soft-Tip Darts',
    subtitle: 'Bullseye Action',
    desc: 'Electronic soft-tip dart boards with automatic scoring for Cricket, 301, and 501.',
    image:
      'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Golden Tee & Bar Games',
    subtitle: 'Arcade Classics',
    desc: 'Tee off on 18 holes of Golden Tee plus additional classic neighborhood bar games.',
    image:
      'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=80',
  },
];

export const HomePage: React.FC = () => {
  const { settings, menuItems, categories, galleryImages } = useSiteData();

  // Only show featured menu items when real published menu items exist
  const publishedFeaturedItems = menuItems.filter(
    (item) =>
      item.is_published &&
      item.is_featured &&
      !item.is_sample_placeholder &&
      !item.name.toUpperCase().includes('[SAMPLE PLACEHOLDER]')
  );

  const previewPhotos = galleryImages.filter((img) => img.is_published).slice(0, 4);

  return (
    <>
      <SEOHead
        title="Your Company Name | Classic Tavern & Event Room | St. Louis, MO"
        description="Your Company Name — Classic Tavern & Event Room at 123 Main Street, St. Louis, MO 63101. Over 40 TVs, every major sports package, full kitchen, heated covered patio, pool tables, shuffleboard, darts, and a FREE 60-guest private event room."
        canonicalPath="/"
      />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[580px] lg:min-h-[680px] flex items-center border-b-2 border-barRed/80 overflow-hidden">
        {/* Background Image with Dark Warm Charcoal Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1920&q=80"
            alt="Warm neighborhood sports bar interior with TVs and bar seating (Placeholder visual)"
            className="w-full h-full object-cover object-center scale-105 opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-950/90 to-charcoal-900/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-charcoal-950/60" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
          <div className="max-w-3xl space-y-6">
            {/* Subtle Location Reference & Scoreboard Badge */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="scoreboard-badge">
                <MapPin className="w-3.5 h-3.5 text-barRed-light" />
                <span>Classic Tavern &amp; Event Room • 123 Main Street, St. Louis, MO 63101</span>
              </span>
              <span className="scoreboard-badge text-warmWhite">
                <Banknote className="w-3.5 h-3.5 text-amberGold-light" />
                <span>Cash Only • ATM On-Site</span>
              </span>
            </div>

            {/* Hero H1 Headline */}
            <h1 className="font-display uppercase font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-warmWhite leading-[1.03] drop-shadow-md">
              YOUR NEIGHBORHOOD BAR.{' '}
              <span className="text-amberGold-light">EVERY GAME.</span>{' '}
              <span className="text-barRed-glow">GREAT FOOD.</span>
            </h1>

            {/* Supporting Text */}
            <p className="text-lg sm:text-xl text-warmWhite/90 font-normal leading-relaxed max-w-2xl border-l-4 border-barRed pl-4">
              Over 40 TVs, all the big games, great food, cold drinks, and the friendliest
              neighborhood tavern atmosphere in St. Louis.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href={settings.square_ordering_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-red text-base sm:text-lg px-8 py-4"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>ORDER NOW</span>
                <ExternalLink className="w-4 h-4 opacity-85" />
              </a>

              <Link
                to="/menu"
                className="btn-secondary-amber text-base sm:text-lg px-8 py-4"
              >
                <Utensils className="w-5 h-5 text-amberGold-light" />
                <span>EXPLORE OUR MENU</span>
              </Link>
            </div>

            {/* Hours & Direct Phone Strip */}
            <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-warmGray font-mono">
              <span>OPEN DAILY: {settings.hours_monday}</span>
              <span className="hidden sm:inline text-charcoal-600">|</span>
              <a
                href={settings.phone_link}
                className="text-amberGold-light hover:underline font-semibold"
              >
                CALL US: {settings.phone_display}
              </a>
              <span className="hidden sm:inline text-charcoal-600">|</span>
              <span className="text-[11px] text-warmGray/70">
                [Hero background: representative placeholder photo]
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUICK BUSINESS HIGHLIGHTS */}
      <section
        aria-label="Business Highlights"
        className="bg-charcoal-900 border-b border-charcoal-700 py-10 lg:py-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bar-panel p-5 flex flex-col justify-between border-t-2 border-t-barRed hover:border-amberGold/60 transition-colors"
                >
                  <div>
                    <div className="w-10 h-10 bg-charcoal-950 border border-charcoal-600 flex items-center justify-center mb-3.5 text-amberGold-light">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h2 className="font-display uppercase tracking-wide text-base font-bold text-warmWhite leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-xs text-warmGray mt-2 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SPORTS BAR ATMOSPHERE SECTION */}
      <section className="py-16 lg:py-24 bg-charcoal-950 border-b border-charcoal-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="scoreboard-badge">
                <Trophy className="w-3.5 h-3.5 text-amberGold-light" />
                <span>40+ SCREENS • EVERY ANGLE COVERED</span>
              </div>

              <h2 className="font-display uppercase font-bold text-3xl sm:text-5xl text-warmWhite tracking-tight leading-none">
                NEVER MISS A GAME.
              </h2>

              <p className="text-warmGray text-base sm:text-lg leading-relaxed">
                With <strong className="text-warmWhite">over 40 TVs</strong> lined up across the
                main barroom, seating areas, and patio — plus the{' '}
                <strong className="text-warmWhite">major sports television packages</strong> —
                there isn&apos;t a bad seat in the house at Your Company Name. Whether you
                are cheering on St. Louis or following out-of-market matchups, our bartenders have
                the remotes ready.
              </p>

              {/* Sports Packages Scoreboard Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {SPORTS_PACKAGES.map((sport) => (
                  <div
                    key={sport.name}
                    className="bg-charcoal-900 border border-charcoal-700 px-4 py-3 flex items-start gap-3"
                  >
                    <Tv className="w-4 h-4 text-barRed-light shrink-0 mt-1" />
                    <div>
                      <p className="font-display uppercase tracking-wider font-bold text-sm text-warmWhite">
                        {sport.name}
                      </p>
                      <p className="text-xs text-warmGray mt-0.5">{sport.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-xs text-warmGray/80 italic">
                Looking for a specific broadcast or channel? Give us a quick call at{' '}
                <a href={settings.phone_link} className="text-amberGold-light underline">
                  {settings.phone_display}
                </a>{' '}
                and we&apos;ll let you know what&apos;s on our screens today.
              </p>

              <div className="pt-2">
                <Link to="/location" className="btn-primary-red">
                  <Tv className="w-4 h-4" />
                  <span>COME WATCH WITH US</span>
                </Link>
              </div>
            </div>

            {/* Right: Scoreboard Visual & Bar Atmosphere Card */}
            <div className="lg:col-span-6">
              <div className="bar-panel p-3 sm:p-4 relative">
                <div className="relative aspect-[16/10] overflow-hidden bg-charcoal-950 border border-charcoal-700">
                  <img
                    src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1200&q=80"
                    alt="Game day crowd watching sports on bar TVs (Placeholder photo)"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-charcoal-950/90 border border-amberGold/50 px-2.5 py-1 text-[11px] font-mono text-amberGold-light uppercase">
                    Placeholder Photo • Replace in /admin
                  </div>
                </div>

                {/* Scoreboard Ticker Footer */}
                <div className="mt-3 bg-charcoal-950 border border-charcoal-700 p-4 grid grid-cols-3 gap-2 text-center font-mono">
                  <div>
                    <span className="block text-2xl sm:text-3xl font-bold text-barRed-glow">
                      40+
                    </span>
                    <span className="text-[11px] uppercase text-warmGray">HD TVs On-Site</span>
                  </div>
                  <div className="border-x border-charcoal-700">
                    <span className="block text-2xl sm:text-3xl font-bold text-amberGold-light">
                      7 DAYS
                    </span>
                    <span className="text-[11px] uppercase text-warmGray">11 AM – 1:30 AM</span>
                  </div>
                  <div>
                    <span className="block text-2xl sm:text-3xl font-bold text-warmWhite">
                      123
                    </span>
                    <span className="text-[11px] uppercase text-warmGray">Main St • 63101</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FOOD & FULL KITCHEN SECTION */}
      <section className="py-16 lg:py-24 bg-charcoal-900 border-b border-charcoal-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <div className="scoreboard-badge">
                <Utensils className="w-3.5 h-3.5 text-barRed-light" />
                <span>FULL RESTAURANT KITCHEN &amp; ROTATING DRAFT TAPS</span>
              </div>
              <h2 className="font-display uppercase font-bold text-3xl sm:text-5xl text-warmWhite tracking-tight">
                MORE THAN YOUR AVERAGE BAR FOOD.
              </h2>
              <p className="text-warmGray text-base sm:text-lg leading-relaxed">
                Your Company Name features a full restaurant kitchen serving satisfying, made-to-order
                meals that go way beyond basic bar snacks — paired with ice-cold domestic bottles
                and a rotating draft beer selection.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link to="/menu" className="btn-primary-red">
                <Utensils className="w-4 h-4" />
                <span>VIEW OUR MENU</span>
              </Link>
              <a
                href={settings.square_ordering_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-amber"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>ORDER ONLINE</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Show Featured Menu Items ONLY when verified items are published in Admin/Supabase */}
          {publishedFeaturedItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {publishedFeaturedItems.slice(0, 6).map((item) => (
                <article
                  key={item.id}
                  className="bar-panel flex flex-col justify-between overflow-hidden border-l-4 border-l-barRed"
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
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display uppercase text-xl font-bold text-warmWhite">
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
                    <div className="mt-4 pt-3 border-t border-charcoal-700 flex items-center justify-between text-xs text-amberGold-light font-mono uppercase">
                      <span>Featured Kitchen Pick</span>
                      <Link to="/menu" className="underline hover:text-warmWhite">
                        Full Menu &rarr;
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            /* When no verified menu items are published yet, showcase the real categories & kitchen photo without fabricating prices */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5 bar-panel p-3 flex flex-col justify-between">
                <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-950 border border-charcoal-700">
                  <img
                    src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=80"
                    alt="Burgers and pub fare from a full sports bar kitchen (Placeholder visual)"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-charcoal-950/90 border border-amberGold/50 px-2.5 py-1 text-[11px] font-mono text-amberGold-light uppercase">
                    Placeholder Food Photo
                  </span>
                </div>
                <div className="p-3 text-xs text-warmGray flex items-center justify-between">
                  <span>{settings.kitchen_hours_note}</span>
                  <a href={settings.phone_link} className="text-amberGold-light font-semibold">
                    {settings.phone_display}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 bar-panel p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h3 className="font-display uppercase text-2xl font-bold text-warmWhite">
                    From Our Tavern Kitchen &amp; Tap Wall
                  </h3>
                  <p className="text-sm sm:text-base text-warmGray leading-relaxed">
                    Whether you&apos;re stopping in for lunch, ordering takeout online, or
                    settling in for a four-quarter game, our kitchen and bar cover all the classics:
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {categories
                    .filter((c) => c.is_active)
                    .map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/menu#${cat.slug}`}
                        className="bg-charcoal-950 hover:bg-charcoal-700 border border-charcoal-600 hover:border-amberGold px-3.5 py-3 transition-colors flex items-center justify-between"
                      >
                        <span className="font-display uppercase tracking-wider text-sm font-semibold text-warmWhite">
                          {cat.name}
                        </span>
                        <span className="text-amberGold-light text-xs">&rarr;</span>
                      </Link>
                    ))}
                </div>

                <div className="bg-charcoal-950 border-l-4 border-amberGold p-4 flex items-start gap-3">
                  <Beer className="w-5 h-5 text-amberGold-light shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-warmWhite/90">
                    <strong className="text-amberGold-light uppercase font-display tracking-wider block mb-0.5">
                      Rotating Draft Beer Selection
                    </strong>
                    {settings.rotating_draft_note}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. OUTDOOR PATIO SECTION */}
      <section className="py-16 lg:py-24 bg-charcoal-950 border-b border-charcoal-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="bar-panel p-3">
                <div className="relative aspect-[16/10] overflow-hidden bg-charcoal-900 border border-charcoal-700">
                  <img
                    src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=80"
                    alt="Heated covered outdoor bar patio seating (Placeholder photo)"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-charcoal-950/90 border border-amberGold/50 px-2.5 py-1 text-[11px] font-mono text-amberGold-light uppercase">
                    Placeholder Patio Photo • Replace in /public/images/tavern/patio/
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 space-y-5">
              <div className="scoreboard-badge">
                <Flame className="w-3.5 h-3.5 text-amberGold-light" />
                <span>YEAR-ROUND COVERED &amp; HEATED OUTDOOR SEATING</span>
              </div>

              <h2 className="font-display uppercase font-bold text-3xl sm:text-5xl text-warmWhite tracking-tight leading-none">
                PATIO SEASON NEVER ENDS.
              </h2>

              <p className="text-warmGray text-base sm:text-lg leading-relaxed">
                Enjoy the game, grab a drink, and relax outside. Our heated, covered patio keeps you
                comfortable and dry throughout the year.
              </p>

              <ul className="space-y-2.5 text-sm text-warmWhite/90 pt-1">
                <li className="flex items-center gap-2.5">
                  <span className="w-2 h-2 bg-barRed" />
                  <span>Fully covered overhead roof for shade and rain protection</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-2 h-2 bg-amberGold" />
                  <span>Heated during chilly St. Louis fall and winter game days</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-2 h-2 bg-barRed" />
                  <span>Great spot for groups, cold drafts, and casual neighborhood hangs</span>
                </li>
              </ul>

              <div className="pt-3 flex flex-wrap gap-3">
                <Link to="/gallery" className="btn-secondary-amber">
                  <span>SEE PATIO &amp; BAR GALLERY</span>
                </Link>
                <Link to="/location" className="btn-outline-industrial">
                  <MapPin className="w-4 h-4 text-barRed-light" />
                  <span>VISIT 123 MAIN STREET</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. GAMES AND ENTERTAINMENT SECTION */}
      <section className="py-16 lg:py-24 bg-charcoal-900 border-b border-charcoal-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <div className="scoreboard-badge mx-auto">
              <Target className="w-3.5 h-3.5 text-barRed-light" />
              <span>IN-HOUSE GAMES &amp; BAR ENTERTAINMENT</span>
            </div>
            <h2 className="font-display uppercase font-bold text-3xl sm:text-5xl text-warmWhite tracking-tight">
              POOL, SHUFFLEBOARD, DARTS &amp; GOLDEN TEE.
            </h2>
            <p className="text-warmGray text-base sm:text-lg">
              More than just a place to sit and watch the screen — challenge your crew on our bar
              games any day or night of the week.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {GAMES_SHOWCASE.map((game) => (
              <div
                key={game.title}
                className="bar-panel flex flex-col justify-between overflow-hidden group"
              >
                <div className="relative aspect-[4/3] bg-charcoal-950 overflow-hidden border-b border-charcoal-700">
                  <img
                    src={game.image}
                    alt={`${game.title} (Placeholder visual)`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute bottom-2 right-2 bg-charcoal-950/85 px-2 py-0.5 text-[10px] font-mono text-warmGray border border-charcoal-700">
                    Placeholder
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-amberGold-light">
                      {game.subtitle}
                    </span>
                    <h3 className="font-display uppercase text-xl font-bold text-warmWhite mt-1">
                      {game.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-warmGray mt-2 leading-relaxed">
                      {game.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PRIVATE PARTY ROOM SECTION */}
      <section className="py-16 lg:py-24 bg-charcoal-950 border-b border-charcoal-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bar-panel border-2 border-amberGold/60 p-6 sm:p-10 lg:p-12 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 bg-barRed text-warmWhite font-display uppercase tracking-wider text-xs font-bold px-3 py-1">
                  <PartyPopper className="w-4 h-4" />
                  <span>FREE PRIVATE PARTY ROOM • ~60 GUEST CAPACITY</span>
                </div>

                <h2 className="font-display uppercase font-bold text-3xl sm:text-5xl text-warmWhite tracking-tight">
                  HOST YOUR NEXT EVENT AT YOUR COMPANY NAME.
                </h2>

                <p className="text-warmWhite/90 text-base sm:text-lg leading-relaxed max-w-2xl">
                  Planning a birthday, celebration, or get-together? Our private party room
                  accommodates approximately 60 guests and is{' '}
                  <strong className="text-amberGold-light">FREE to reserve</strong>.
                </p>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <Link to="/reservations" className="btn-primary-red text-base px-7 py-3.5">
                    <Calendar className="w-5 h-5" />
                    <span>REQUEST THE PARTY ROOM</span>
                  </Link>

                  <a
                    href={settings.phone_link}
                    className="btn-secondary-amber text-base px-7 py-3.5"
                  >
                    <Phone className="w-5 h-5 text-amberGold-light" />
                    <span>CALL {settings.phone_display}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-4 bg-charcoal-950 border border-charcoal-700 p-6 space-y-3">
                <h3 className="font-display uppercase tracking-wider text-lg font-bold text-amberGold-light">
                  Party Room Quick Facts
                </h3>
                <ul className="space-y-2 text-sm text-warmGray">
                  <li className="flex items-center justify-between border-b border-charcoal-800 pb-2">
                    <span>Room Rental Fee:</span>
                    <strong className="text-emerald-400 font-mono">FREE ($0)</strong>
                  </li>
                  <li className="flex items-center justify-between border-b border-charcoal-800 pb-2">
                    <span>Capacity:</span>
                    <strong className="text-warmWhite font-mono">~60 Guests</strong>
                  </li>
                  <li className="flex items-center justify-between border-b border-charcoal-800 pb-2">
                    <span>Food &amp; Drinks:</span>
                    <strong className="text-warmWhite">Full Kitchen &amp; Bar</strong>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>How to Book:</span>
                    <strong className="text-amberGold-light">Online or Call</strong>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. INSTAGRAM PREVIEW SECTION */}
      <section className="py-16 lg:py-20 bg-charcoal-900 border-b border-charcoal-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="scoreboard-badge mb-2">
                <Instagram className="w-3.5 h-3.5 text-barRed-light" />
                <span>@YOURCOMPANY</span>
              </div>
              <h2 className="font-display uppercase font-bold text-3xl sm:text-4xl text-warmWhite tracking-tight">
                KEEP UP WITH US ON INSTAGRAM
              </h2>
              <p className="text-warmGray text-sm sm:text-base mt-1">
                Follow our official Instagram page for the latest game-day updates, tap
                rotations, and tavern happenings.
              </p>
            </div>

            <a
              href={settings.instagram_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-amber shrink-0"
            >
              <Instagram className="w-4 h-4 text-barRed-light" />
              <span>FOLLOW @YOURCOMPANY</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {previewPhotos.map((photo) => (
              <a
                key={photo.id}
                href={settings.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square bg-charcoal-950 border border-charcoal-700 overflow-hidden block"
              >
                <img
                  src={photo.image_url}
                  alt={photo.caption}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-transparent to-transparent opacity-90 flex flex-col justify-end p-3">
                  <span className="font-mono text-[10px] uppercase text-amberGold-light">
                    {photo.category} {photo.is_placeholder ? '• Placeholder' : ''}
                  </span>
                  <p className="text-xs text-warmWhite line-clamp-2 mt-0.5">{photo.caption}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA SECTION */}
      <section className="py-16 lg:py-24 bg-charcoal-950 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="scoreboard-badge mx-auto">
            <MapPin className="w-3.5 h-3.5 text-barRed-light" />
            <span>123 MAIN STREET • ST. LOUIS, MO 63101 • OPEN DAILY 11 AM – 1:30 AM</span>
          </div>

          <h2 className="font-display uppercase font-bold text-4xl sm:text-6xl text-warmWhite tracking-tight">
            YOUR TABLE IS WAITING. <span className="text-amberGold-light">YOUR GAME IS ON.</span>
          </h2>

          <p className="text-warmGray text-base sm:text-lg max-w-2xl mx-auto">
            Swing by Your Company Name for cold drinks, hot food from our full kitchen,
            and all the games on 40+ TVs. Remember: we are a cash-only bar with an ATM right inside.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
            <a
              href={settings.google_maps_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-amber text-base px-7 py-4"
            >
              <MapPin className="w-5 h-5 text-amberGold-light" />
              <span>GET DIRECTIONS</span>
              <ExternalLink className="w-4 h-4 opacity-80" />
            </a>

            <a
              href={settings.phone_link}
              className="btn-outline-industrial text-base px-7 py-4"
            >
              <Phone className="w-5 h-5 text-barRed-light" />
              <span>CALL US {settings.phone_display}</span>
            </a>

            <a
              href={settings.square_ordering_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-red text-base px-8 py-4"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>ORDER NOW</span>
              <ExternalLink className="w-4 h-4 opacity-85" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
