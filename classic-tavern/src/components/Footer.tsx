import React from 'react';
import { Link } from 'react-router-dom';
import {
  Banknote,
  Clock,
  ExternalLink,
  Instagram,
  Lock,
  MapPin,
  Phone,
  ShoppingBag,
  Tv,
} from 'lucide-react';
import { Logo } from './Logo';
import { NAV_ITEMS } from './Navbar';
import { useSiteData } from '../context/SiteDataContext';

export const Footer: React.FC = () => {
  const { settings } = useSiteData();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-950 border-t-2 border-barRed/80 text-warmWhite pb-20 md:pb-0">
      {/* Cash-Only & Neighborhood Notice Banner */}
      <div className="bg-charcoal-900 border-b border-charcoal-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-9 h-9 bg-amberGold/15 border border-amberGold text-amberGold-light shrink-0">
              <Banknote className="w-5 h-5" />
            </span>
            <div>
              <p className="font-display uppercase tracking-wider text-sm sm:text-base font-bold text-amberGold-light">
                CASH-ONLY ESTABLISHMENT • ATM AVAILABLE ON-SITE
              </p>
              <p className="text-xs text-warmGray">{settings.cash_only_notice}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-warmGray bg-charcoal-950 px-3 py-1.5 border border-charcoal-700">
            <Tv className="w-4 h-4 text-barRed-light shrink-0" />
            <span>CLASSIC TAVERN &amp; EVENT ROOM • 123 MAIN STREET, ST. LOUIS, MO 63101</span>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & Tavern Identity */}
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-warmGray leading-relaxed">
              Classic Tavern &amp; Event Room at 123 Main Street, St. Louis, MO 63101. Over 40 TVs
              with every major sports package, a full kitchen, rotating draft beers, a year-round
              heated &amp; covered outdoor patio, pool tables, shuffleboard, darts, Golden Tee, and
              a FREE 60-guest private event room.
            </p>
            <p className="text-xs text-warmGray/80 border-l-2 border-amberGold/60 pl-3 italic">
              Note: {settings.business_name} is an independent neighborhood tavern and event venue
              serving St. Louis, MO.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h2 className="font-display uppercase tracking-wider text-lg font-bold text-warmWhite mb-4 pb-2 border-b border-charcoal-700">
              Explore Our Tavern
            </h2>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-warmGray hover:text-amberGold-light transition-colors inline-flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-barRed inline-block" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Published Hours & Kitchen Info */}
          <div>
            <h2 className="font-display uppercase tracking-wider text-lg font-bold text-warmWhite mb-4 pb-2 border-b border-charcoal-700">
              Bar &amp; Kitchen Hours
            </h2>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2.5 text-warmWhite">
                <Clock className="w-4 h-4 text-amberGold-light shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Monday – Sunday</p>
                  <p className="text-amberGold-light font-mono text-xs mt-0.5">
                    {settings.hours_monday}
                  </p>
                </div>
              </div>

              <div className="p-3 bg-charcoal-900 border border-charcoal-700 mt-3">
                <p className="font-display uppercase tracking-wider text-xs text-amberGold-light font-semibold">
                  Full Restaurant Kitchen
                </p>
                <p className="text-xs text-warmGray mt-1">{settings.kitchen_hours_note}</p>
              </div>

              <div className="p-3 bg-charcoal-900 border border-charcoal-700">
                <p className="font-display uppercase tracking-wider text-xs text-warmWhite font-semibold">
                  Free Private Party Room
                </p>
                <p className="text-xs text-warmGray mt-1">
                  Accommodates ~60 guests. Call{' '}
                  <a href={settings.phone_link} className="text-amberGold-light underline">
                    {settings.phone_display}
                  </a>{' '}
                  or{' '}
                  <Link to="/reservations" className="text-amberGold-light underline">
                    request online
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>

          {/* Column 4: Location, Contact & Order */}
          <div>
            <h2 className="font-display uppercase tracking-wider text-lg font-bold text-warmWhite mb-4 pb-2 border-b border-charcoal-700">
              Visit &amp; Connect
            </h2>
            <div className="space-y-3 text-sm">
              <a
                href={settings.google_maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-warmGray hover:text-warmWhite transition-colors"
              >
                <MapPin className="w-4 h-4 text-barRed-light shrink-0 mt-1" />
                <span>
                  {settings.business_name}
                  <br />
                  {settings.street_address}
                  <br />
                  {settings.city_state_zip}
                </span>
              </a>

              <a
                href={settings.phone_link}
                className="flex items-center gap-2.5 text-warmWhite hover:text-amberGold-light font-semibold transition-colors"
              >
                <Phone className="w-4 h-4 text-amberGold-light shrink-0" />
                <span>{settings.phone_display}</span>
              </a>

              <a
                href={settings.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-warmGray hover:text-amberGold-light transition-colors"
              >
                <Instagram className="w-4 h-4 text-barRed-light shrink-0" />
                <span>@yourcompany</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <div className="pt-2 flex flex-col gap-2">
                <a
                  href={settings.square_ordering_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-red w-full text-xs py-2.5"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>ORDER ONLINE NOW</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href={settings.google_maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-industrial w-full text-xs py-2"
                >
                  <MapPin className="w-4 h-4 text-amberGold-light" />
                  <span>GET DIRECTIONS</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Admin Link */}
        <div className="mt-12 pt-6 border-t border-charcoal-800 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-warmGray">
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <p>
              &copy; {currentYear} {settings.business_name} ({settings.street_address},{' '}
              {settings.city_state_zip}). All rights reserved.
            </p>
            <span className="inline-flex items-center px-2.5 py-1 bg-charcoal-900 border border-charcoal-700 text-[11px] font-mono text-warmGray/90">
              Interactive Industry Blueprint • Built by Nerdy Nest Solution
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/location"
              className="hover:text-warmWhite transition-colors underline-offset-4 hover:underline"
            >
              Hours &amp; Directions
            </Link>
            <Link
              to="/reservations"
              className="hover:text-warmWhite transition-colors underline-offset-4 hover:underline"
            >
              Party Room Inquiry
            </Link>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-warmGray/80 hover:text-amberGold-light transition-colors"
            >
              <Lock className="w-3 h-3" />
              <span>Owner Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
