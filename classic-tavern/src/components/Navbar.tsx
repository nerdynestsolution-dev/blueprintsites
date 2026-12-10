import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Banknote,
  Clock,
  ExternalLink,
  MapPin,
  Menu,
  Phone,
  ShoppingBag,
  X,
} from 'lucide-react';
import { Logo } from './Logo';
import { useSiteData } from '../context/SiteDataContext';
import { getStLouisOpenStatus } from '../utils/hoursStatus';

export const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Menu & Drinks', path: '/menu' },
  { label: 'Specials', path: '/specials' },
  { label: 'Events', path: '/events' },
  { label: 'Photo Gallery', path: '/gallery' },
  { label: 'Reservations', path: '/reservations' },
  { label: 'Hours & Location', path: '/location' },
] as const;

export const Navbar: React.FC = () => {
  const { settings } = useSiteData();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const openStatus = getStLouisOpenStatus(settings);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  // Close on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-charcoal-950/95 backdrop-blur-md border-b border-charcoal-600/90 shadow-2xl">
      {/* Top Scoreboard Utility Bar */}
      <div className="bg-charcoal-900 border-b border-charcoal-700/80 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 sm:gap-5 flex-wrap">
            <a
              href={settings.google_maps_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-warmGray hover:text-warmWhite transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-barRed-light shrink-0" />
              <span>
                {settings.street_address}, {settings.city_state_zip}
              </span>
            </a>

            <span className="hidden md:inline-flex items-center gap-1.5 text-warmGray">
              <Clock className="w-3.5 h-3.5 text-amberGold-light shrink-0" />
              <span>Daily 11:00 AM – 1:30 AM</span>
              <span
                className={`ml-1 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider border ${
                  openStatus.isOpen
                    ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700/60'
                    : 'bg-charcoal-800 text-amberGold-light border-amberGold/40'
                }`}
              >
                {openStatus.statusLabel}
              </span>
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 ml-auto">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-amberGold-light bg-charcoal-950 px-2 py-0.5 border border-amberGold/40">
              <Banknote className="w-3.5 h-3.5 text-amberGold-light shrink-0" />
              <span>Cash Only • ATM On-Site</span>
            </span>

            <a
              href={settings.phone_link}
              className="hidden sm:inline-flex items-center gap-1.5 font-mono font-semibold text-warmWhite hover:text-amberGold-light transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-barRed-light shrink-0" />
              <span>{settings.phone_display}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Primary Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
          {/* Left: Brand Logo */}
          <Logo />

          {/* Center: Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center justify-center gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 font-display uppercase tracking-wider text-sm font-semibold transition-all duration-150 border-b-2 ${
                    isActive
                      ? 'text-amberGold-light border-barRed bg-charcoal-800/70'
                      : 'text-warmWhite/90 border-transparent hover:text-warmWhite hover:border-amberGold/50 hover:bg-charcoal-800/40'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: Prominent ORDER NOW CTA & Mobile Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={settings.phone_link}
              aria-label={`Call ${settings.business_name} at ${settings.phone_display}`}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 bg-charcoal-800 hover:bg-charcoal-700 text-warmWhite border border-charcoal-600"
            >
              <Phone className="w-4 h-4 text-amberGold-light" />
            </a>

            <a
              href={settings.square_ordering_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-barRed hover:bg-barRed-light active:bg-barRed-dark text-warmWhite font-display uppercase tracking-wider font-bold text-xs sm:text-sm px-3.5 sm:px-5 py-2.5 sm:py-3 border border-red-400/30 shadow-lg transition-all"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span>ORDER NOW</span>
              <ExternalLink className="w-3.5 h-3.5 hidden sm:inline opacity-80" />
            </a>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-primary-menu"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 bg-charcoal-800 hover:bg-charcoal-700 text-warmWhite border border-charcoal-600 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-primary-menu"
          aria-label="Mobile Navigation"
          className="xl:hidden bg-charcoal-950 border-t border-charcoal-700 px-4 pt-3 pb-6 shadow-2xl"
        >
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-4 py-3.5 font-display uppercase tracking-wider text-base font-semibold border-l-4 transition-colors ${
                    isActive
                      ? 'bg-charcoal-800 text-amberGold-light border-barRed'
                      : 'text-warmWhite hover:bg-charcoal-800/60 border-transparent'
                  }`
                }
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-charcoal-700 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href={settings.square_ordering_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-red w-full py-3.5 text-center"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>ORDER NOW</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={settings.phone_link}
              className="btn-secondary-amber w-full py-3.5 text-center"
            >
              <Phone className="w-4 h-4" />
              <span>CALL {settings.phone_display}</span>
            </a>
          </div>

          <div className="mt-4 px-3 py-2.5 bg-charcoal-900 border border-charcoal-700 text-xs text-warmGray flex flex-col gap-1">
            <p className="text-amberGold-light font-semibold uppercase tracking-wider">
              {settings.street_address}, {settings.city_state_zip}
            </p>
            <p>{settings.cash_only_notice}</p>
          </div>
        </nav>
      )}
    </header>
  );
};
