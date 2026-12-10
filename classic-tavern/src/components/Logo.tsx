import React from 'react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';

interface LogoProps {
  className?: string;
  compact?: boolean;
  onClick?: () => void;
}

/**
 * Dedicated Logo component for Your Company Name — Classic Tavern & Event Room.
 * Kept modular and separate so an official image file can replace the temporary
 * text logo at any time via `/public/images/tavern/logo/` or Admin Settings.
 */
export const Logo: React.FC<LogoProps> = ({ className = '', compact = false, onClick }) => {
  const { settings } = useSiteData();

  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="Your Company Name — Classic Tavern & Event Room — Home"
      className={`group inline-flex items-center gap-3 select-none focus-visible:outline-amberGold ${className}`}
    >
      {settings.logo_url ? (
        <img
          src={settings.logo_url}
          alt="Your Company Name Logo"
          className={compact ? 'h-9 w-auto object-contain' : 'h-11 sm:h-12 w-auto object-contain'}
        />
      ) : (
        <div className="flex items-center gap-2.5">
          {/* Scoreboard / Vintage Sign Emblem */}
          <div className="w-10 h-10 sm:w-11 sm:h-11 bg-charcoal-950 border-2 border-barRed group-hover:border-amberGold transition-colors flex flex-col items-center justify-center shrink-0 shadow-inner">
            <span className="font-display font-bold text-xl sm:text-2xl leading-none text-warmWhite tracking-tight">
              Y
            </span>
            <span className="font-mono text-[8px] uppercase tracking-widest text-amberGold-light leading-none mt-0.5">
              STL
            </span>
          </div>

          {/* Temporary Text-Based Brand Mark */}
          <div className="flex flex-col justify-center">
            <span className="font-display font-bold text-xl sm:text-2xl tracking-wider leading-none text-warmWhite group-hover:text-amberGold-pale transition-colors">
              YOUR COMPANY NAME
            </span>
            <span className="font-display font-semibold text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-amberGold-light leading-tight mt-0.5">
              CLASSIC TAVERN &amp; EVENT ROOM
            </span>
          </div>
        </div>
      )}
    </Link>
  );
};
