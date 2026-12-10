import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  UtensilsCrossed,
  Flame,
  CreditCard,
  Sun,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { NAV_ITEMS } from './Navbar';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-950 border-t border-charcoal-800 text-cream-200 pb-20 md:pb-0">
      {/* Pre-Footer Neighborhood Callout Banner */}
      <div className="bg-charcoal-900 border-b border-charcoal-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-xs uppercase tracking-widest text-amber-400 font-bold mb-1">
              Craving Burgers, Wings, or a Sourdough Melt?
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-cream-50 uppercase tracking-wide">
              Order Online for Pickup or Delivery in St. Louis
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
            <a
              href={SITE_CONFIG.links.orderOnline}
              className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 bg-brick-600 hover:bg-brick-500 text-cream-50 font-display uppercase tracking-wider font-semibold px-6 py-3.5 rounded-lg shadow-md border border-brick-500 transition-all min-h-[48px]"
            >
              <UtensilsCrossed className="w-4 h-4 shrink-0" />
              <span>Order Now</span>
              <ExternalLink className="w-4 h-4 opacity-80 shrink-0" />
            </a>
            <a
              href={SITE_CONFIG.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 bg-charcoal-800 hover:bg-charcoal-700 text-cream-100 font-display uppercase tracking-wider font-semibold px-5 py-3.5 rounded-lg border border-charcoal-700 transition-all min-h-[48px]"
            >
              <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & Statement */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-charcoal-800 border-2 border-brick-500 flex items-center justify-center">
                <Flame className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <span className="block font-display text-xl font-bold uppercase tracking-wider text-cream-50">
                  {SITE_CONFIG.name}
                </span>
                <span className="block text-[11px] uppercase tracking-widest text-amber-400 font-semibold">
                  {SITE_CONFIG.subtitle}
                </span>
              </div>
            </Link>

            <blockquote className="font-serif italic text-cream-200 text-sm leading-relaxed border-l-2 border-brick-500 pl-3.5 py-0.5">
              "{SITE_CONFIG.brandStatement}"
            </blockquote>

            <div className="flex flex-wrap gap-2 pt-1 text-xs text-cream-300">
              <span className="inline-flex items-center gap-1.5 bg-charcoal-900 border border-charcoal-800 px-2.5 py-1 rounded-md">
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                Outdoor Patio
              </span>
              <span className="inline-flex items-center gap-1.5 bg-charcoal-900 border border-charcoal-800 px-2.5 py-1 rounded-md">
                <CreditCard className="w-3.5 h-3.5 text-amber-400" />
                Major Cards Accepted
              </span>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h3 className="font-display text-base uppercase tracking-wider text-cream-50 font-bold mb-4">
              Explore the Bar
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-cream-300 hover:text-amber-400 transition-colors inline-flex items-center gap-1.5 py-1"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={SITE_CONFIG.links.orderOnline}
                  className="text-brick-500 hover:text-amber-400 font-semibold transition-colors inline-flex items-center gap-1.5 py-1"
                >
                  <span>Order Online</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Published Hours */}
          <div>
            <h3 className="font-display text-base uppercase tracking-wider text-cream-50 font-bold mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-400" />
              <span>Published Hours</span>
            </h3>
            <ul className="space-y-3 text-sm">
              {SITE_CONFIG.hours.published.map((row) => (
                <li
                  key={row.days}
                  className="flex flex-col sm:flex-row sm:justify-between border-b border-charcoal-800/80 pb-2"
                >
                  <span className="font-semibold text-cream-100">{row.days}</span>
                  <span className="text-amber-400 font-medium">{row.hours}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 p-3 rounded-lg bg-charcoal-900 border border-charcoal-800 text-xs text-cream-300">
              <p className="font-semibold text-cream-100">{SITE_CONFIG.hours.kitchenNotice}</p>
            </div>
          </div>

          {/* Column 4: Visit & Connect */}
          <div className="space-y-3 text-sm">
            <h3 className="font-display text-base uppercase tracking-wider text-cream-50 font-bold mb-4">
              Location &amp; Contact
            </h3>
            <p className="flex items-start gap-2.5 text-cream-200">
              <MapPin className="w-4 h-4 text-brick-500 shrink-0 mt-1" />
              <span>
                {SITE_CONFIG.address.street}
                <br />
                {SITE_CONFIG.address.city}, {SITE_CONFIG.address.state} {SITE_CONFIG.address.zip}
              </span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="text-cream-100 font-semibold hover:text-amber-400 transition-colors"
              >
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="text-cream-100 font-semibold hover:text-amber-400 transition-colors"
              >
                {SITE_CONFIG.contact.email}
              </a>
            </p>
            <div className="pt-2 flex flex-col gap-2.5">
              <a
                href={SITE_CONFIG.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-semibold text-xs uppercase tracking-wider py-0.5"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={SITE_CONFIG.links.social}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-cream-200 hover:text-amber-400 font-semibold text-xs uppercase tracking-wider py-0.5"
              >
                <span>Follow on Instagram (@yourcompany)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Blueprint Credit */}
        <div className="mt-12 pt-6 border-t border-charcoal-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream-300 text-center sm:text-left">
          <p>
            &copy; {currentYear} {SITE_CONFIG.legalName} • {SITE_CONFIG.address.full}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span>Serving Greater St. Louis Area</span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-charcoal-900 border border-charcoal-800 text-[11px] text-cream-300/80 font-medium">
              Interactive Industry Blueprint • Built by Nerdy Nest Solution
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Quick-Action Bar for One-Handed Phone Use */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-charcoal-950/95 backdrop-blur-md border-t border-charcoal-800 px-3 py-2 shadow-2xl">
        <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
          <a
            href={SITE_CONFIG.contact.phoneHref}
            className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg bg-charcoal-900 border border-charcoal-700 text-cream-100 font-display uppercase tracking-wider text-xs font-bold active:bg-charcoal-800 min-h-[44px]"
            aria-label={`Call ${SITE_CONFIG.contact.phoneDisplay}`}
          >
            <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Call Bar</span>
          </a>
          <a
            href={SITE_CONFIG.links.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg bg-charcoal-900 border border-charcoal-700 text-cream-100 font-display uppercase tracking-wider text-xs font-bold active:bg-charcoal-800 min-h-[44px]"
            aria-label="Get Directions on Google Maps"
          >
            <MapPin className="w-3.5 h-3.5 text-brick-500 shrink-0" />
            <span>Directions</span>
          </a>
          <a
            href={SITE_CONFIG.links.orderOnline}
            className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg bg-brick-600 text-cream-50 font-display uppercase tracking-wider text-xs font-bold shadow border border-brick-500 active:bg-brick-700 min-h-[44px]"
            aria-label="Order Online"
          >
            <UtensilsCrossed className="w-3.5 h-3.5 shrink-0" />
            <span>Order Now</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
