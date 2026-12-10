import React from 'react';
import {
  Banknote,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  Navigation,
  Phone,
  ShoppingBag,
  Utensils,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { useSiteData } from '../context/SiteDataContext';
import { getStLouisOpenStatus } from '../utils/hoursStatus';

export const LocationPage: React.FC = () => {
  const { settings } = useSiteData();
  const openStatus = getStLouisOpenStatus(settings);

  const weeklyHours = [
    { day: 'Monday', hours: settings.hours_monday },
    { day: 'Tuesday', hours: settings.hours_tuesday },
    { day: 'Wednesday', hours: settings.hours_wednesday },
    { day: 'Thursday', hours: settings.hours_thursday },
    { day: 'Friday', hours: settings.hours_friday },
    { day: 'Saturday', hours: settings.hours_saturday },
    { day: 'Sunday', hours: settings.hours_sunday },
  ];

  return (
    <>
      <SEOHead
        title="Hours & Location | Your Company Name (123 Main Street, St. Louis, MO)"
        description="Visit Your Company Name — Classic Tavern & Event Room at 123 Main Street, St. Louis, MO 63101. Open daily 11:00 AM – 1:30 AM. Cash only with ATM on-site. Call (314) 555-0100 or get directions."
        canonicalPath="/location"
      />

      {/* PAGE HEADER */}
      <section className="bg-charcoal-950 border-b-2 border-barRed/80 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="scoreboard-badge">
                <MapPin className="w-3.5 h-3.5 text-barRed-light" />
                <span>ST. LOUIS, MO • CLASSIC TAVERN &amp; EVENT ROOM</span>
              </div>

              <h1 className="font-display uppercase font-bold text-4xl sm:text-6xl text-warmWhite tracking-tight">
                HOURS &amp; <span className="text-amberGold-light">LOCATION</span>
              </h1>

              <p className="text-warmGray text-base sm:text-lg leading-relaxed">
                Located in St. Louis at{' '}
                <strong className="text-warmWhite">123 Main Street, St. Louis, MO 63101</strong>. Stop
                in for the game, a cold draft, or a meal from our kitchen.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={settings.google_maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-red"
              >
                <Navigation className="w-4 h-4" />
                <span>GET DIRECTIONS</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a href={settings.phone_link} className="btn-secondary-amber">
                <Phone className="w-4 h-4 text-amberGold-light" />
                <span>CALL {settings.phone_display}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
        {/* PROMINENT CASH ONLY NOTICE BANNER */}
        <section
          aria-label="Important Payment Notice"
          className="bar-panel border-2 border-amberGold p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-amberGold/20 border-2 border-amberGold text-amberGold-light flex items-center justify-center shrink-0">
              <Banknote className="w-6 h-6" />
            </div>
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-amberGold-light font-bold">
                IMPORTANT VISITOR NOTICE
              </span>
              <h2 className="font-display uppercase font-bold text-2xl sm:text-3xl text-warmWhite mt-0.5">
                CASH ONLY
              </h2>
              <p className="text-sm sm:text-base text-warmWhite/90 mt-1">
                {settings.cash_only_notice}
              </p>
            </div>
          </div>

          <div className="bg-charcoal-950 border border-charcoal-600 px-4 py-3 text-xs font-mono text-warmGray shrink-0 text-center md:text-right">
            <span className="block text-amberGold-light font-bold uppercase">ATM ON-SITE</span>
            <span>Located inside the barroom</span>
          </div>
        </section>

        {/* HOURS, ADDRESS, CONTACT & GOOGLE MAPS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Published Hours & Kitchen Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bar-panel p-6 sm:p-8 border-t-4 border-t-barRed space-y-6">
              <div className="flex items-center justify-between border-b border-charcoal-700 pb-4">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-5 h-5 text-amberGold-light" />
                  <h2 className="font-display uppercase font-bold text-2xl text-warmWhite">
                    Published Hours
                  </h2>
                </div>

                <span
                  className={`px-2.5 py-1 font-mono text-xs font-bold uppercase border ${
                    openStatus.isOpen
                      ? 'bg-emerald-950/90 text-emerald-300 border-emerald-600'
                      : 'bg-charcoal-950 text-amberGold-light border-amberGold/50'
                  }`}
                >
                  {openStatus.statusLabel}
                </span>
              </div>

              <p className="text-xs font-mono text-warmGray">{openStatus.detailText}</p>

              {/* All 7 Days Table */}
              <dl className="divide-y divide-charcoal-700/80 text-sm">
                {weeklyHours.map((row) => {
                  const isToday = row.day === openStatus.currentDayName;
                  return (
                    <div
                      key={row.day}
                      className={`py-2.5 flex items-center justify-between ${
                        isToday ? 'text-amberGold-light font-bold' : 'text-warmWhite'
                      }`}
                    >
                      <dt className="flex items-center gap-2">
                        <span>{row.day}</span>
                        {isToday && (
                          <span className="text-[10px] font-mono uppercase bg-amberGold/20 border border-amberGold px-1.5 py-0.5">
                            Today
                          </span>
                        )}
                      </dt>
                      <dd className="font-mono text-xs sm:text-sm">{row.hours}</dd>
                    </div>
                  );
                })}
              </dl>

              {/* Kitchen Hours Configurable Box */}
              <div className="bg-charcoal-950 border-l-4 border-amberGold p-4 space-y-1">
                <div className="flex items-center gap-2 text-amberGold-light font-display uppercase tracking-wider font-bold text-sm">
                  <Utensils className="w-4 h-4" />
                  <span>Full Restaurant Kitchen</span>
                </div>
                <p className="text-sm text-warmWhite font-medium">{settings.kitchen_hours_note}</p>
                <p className="text-xs text-warmGray">
                  Call{' '}
                  <a href={settings.phone_link} className="text-amberGold-light underline">
                    {settings.phone_display}
                  </a>{' '}
                  to check current kitchen grill hours.
                </p>
              </div>
            </div>

            {/* Contact & Social Card */}
            <div className="bar-panel p-6 sm:p-8 space-y-4">
              <h2 className="font-display uppercase font-bold text-2xl text-warmWhite border-b border-charcoal-700 pb-3">
                Address &amp; Contact
              </h2>

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-barRed-light shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-warmWhite">{settings.business_name}</p>
                    <p className="text-warmGray">{settings.street_address}</p>
                    <p className="text-warmGray">{settings.city_state_zip}</p>
                    <a
                      href={settings.google_maps_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-amberGold-light hover:underline mt-1 font-mono uppercase"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <Phone className="w-5 h-5 text-amberGold-light shrink-0" />
                  <div>
                    <p className="text-xs text-warmGray uppercase font-mono">Click to Call</p>
                    <a
                      href={settings.phone_link}
                      className="text-lg font-mono font-bold text-warmWhite hover:text-amberGold-light transition-colors"
                    >
                      {settings.phone_display}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <Instagram className="w-5 h-5 text-barRed-light shrink-0" />
                  <div>
                    <p className="text-xs text-warmGray uppercase font-mono">Official Instagram</p>
                    <a
                      href={settings.instagram_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-warmWhite hover:text-amberGold-light inline-flex items-center gap-1.5"
                    >
                      <span>@yourcompany</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={settings.google_maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-amber text-xs py-3"
                >
                  <Navigation className="w-4 h-4" />
                  <span>GET DIRECTIONS</span>
                </a>

                <a
                  href={settings.square_ordering_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-red text-xs py-3"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>ORDER NOW</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Embedded Google Map for 123 Main Street, St. Louis, MO 63101 */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bar-panel p-3 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-charcoal-700 px-1">
                <div>
                  <h2 className="font-display uppercase font-bold text-xl text-warmWhite">
                    Interactive Map — St. Louis, MO
                  </h2>
                  <p className="text-xs text-warmGray">
                    {settings.street_address}, {settings.city_state_zip}
                  </p>
                </div>

                <a
                  href={settings.google_maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-industrial text-xs py-2 px-3.5"
                >
                  <MapPin className="w-3.5 h-3.5 text-barRed-light" />
                  <span>OPEN GOOGLE MAPS</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="aspect-[4/3] sm:aspect-[16/11] w-full bg-charcoal-950 border border-charcoal-700 overflow-hidden">
                <iframe
                  title="Google Maps location for Your Company Name at 123 Main Street, St. Louis, MO 63101"
                  src="https://maps.google.com/?q=St+Louis+MO&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="mt-3 p-3 bg-charcoal-950 border border-charcoal-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-warmGray">
                <span>
                  <strong className="text-warmWhite">Location &amp; Parking:</strong> Located at
                  123 Main Street in St. Louis, MO 63101 with convenient neighborhood access.
                </span>
                <a
                  href={settings.google_maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amberGold-light font-mono uppercase shrink-0 hover:underline"
                >
                  Directions &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
