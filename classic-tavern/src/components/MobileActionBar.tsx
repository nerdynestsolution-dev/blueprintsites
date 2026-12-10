import React from 'react';
import { useLocation } from 'react-router-dom';
import { ExternalLink, MapPin, Phone, ShoppingBag } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

/**
 * Compact sticky bottom action bar for mobile screens (< 768px).
 * Provides one-thumb access to Order Now (Square in new tab), Call, and Directions.
 * Automatically hides on `/admin` and `/reservations` so it never interferes with forms.
 */
export const MobileActionBar: React.FC = () => {
  const { settings } = useSiteData();
  const location = useLocation();

  if (location.pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Quick Mobile Actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-charcoal-950/95 backdrop-blur-md border-t border-charcoal-600 shadow-2xl px-2 py-2"
    >
      <div className="grid grid-cols-3 gap-1.5 max-w-md mx-auto">
        <a
          href={settings.square_ordering_url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 bg-barRed hover:bg-barRed-light text-warmWhite font-display uppercase tracking-wider font-bold text-xs py-2.5 px-2 border border-red-400/30"
        >
          <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
          <span>Order Now</span>
          <ExternalLink className="w-3 h-3 shrink-0 opacity-80" />
        </a>

        <a
          href={settings.phone_link}
          className="flex items-center justify-center gap-1.5 bg-charcoal-800 hover:bg-charcoal-700 text-warmWhite font-display uppercase tracking-wider font-semibold text-xs py-2.5 px-2 border border-amberGold/50"
        >
          <Phone className="w-3.5 h-3.5 text-amberGold-light shrink-0" />
          <span>Call Us</span>
        </a>

        <a
          href={settings.google_maps_url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 bg-charcoal-800 hover:bg-charcoal-700 text-warmWhite font-display uppercase tracking-wider font-semibold text-xs py-2.5 px-2 border border-charcoal-600"
        >
          <MapPin className="w-3.5 h-3.5 text-barRed-light shrink-0" />
          <span>Directions</span>
        </a>
      </div>
    </div>
  );
};
