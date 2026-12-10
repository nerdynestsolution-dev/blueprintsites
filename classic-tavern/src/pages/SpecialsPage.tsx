import React from 'react';
import { Link } from 'react-router-dom';
import {
  Beer,
  Calendar,
  ExternalLink,
  Flame,
  Instagram,
  Phone,
  ShoppingBag,
  Sparkles,
  Tag,
  Utensils,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { useSiteData } from '../context/SiteDataContext';
import { getStLouisTodayIso, isSpecialCurrentlyActive } from '../utils/hoursStatus';

export const SpecialsPage: React.FC = () => {
  const { specials, settings } = useSiteData();
  const todayIso = getStLouisTodayIso();

  // Automatically filter for published specials and hide expired specials
  const activeSpecials = specials.filter((s) => isSpecialCurrentlyActive(s, todayIso));
  const featuredSpecials = activeSpecials.filter((s) => s.is_featured);
  const standardSpecials = activeSpecials.filter((s) => !s.is_featured);

  return (
    <>
      <SEOHead
        title="Food & Drink Specials | Your Company Name — Classic Tavern & Event Room"
        description="Check out current food and drink specials, game-day bucket deals, and rotating draft offers at Your Company Name — Classic Tavern & Event Room (123 Main Street, St. Louis, MO 63101)."
        canonicalPath="/specials"
      />

      {/* PAGE HEADER */}
      <section className="bg-charcoal-950 border-b-2 border-barRed/80 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <div className="scoreboard-badge">
              <Tag className="w-3.5 h-3.5 text-amberGold-light" />
              <span>DAILY &amp; GAME-DAY DEALS • ST. LOUIS, MO</span>
            </div>

            <h1 className="font-display uppercase font-bold text-4xl sm:text-6xl text-warmWhite tracking-tight">
              FOOD &amp; DRINK <span className="text-amberGold-light">SPECIALS</span>
            </h1>

            <p className="text-warmGray text-base sm:text-lg leading-relaxed">
              From cold beer buckets during kickoff to kitchen features and rotating tap pours,
              here is what&apos;s currently running at {settings.business_name} ({settings.street_address}).
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-14">
        {activeSpecials.length > 0 ? (
          <>
            {/* FEATURED SPECIALS AT THE TOP */}
            {featuredSpecials.length > 0 && (
              <section aria-label="Featured Specials" className="space-y-6">
                <div className="flex items-center gap-2 border-b-2 border-amberGold pb-3">
                  <Sparkles className="w-5 h-5 text-amberGold-light" />
                  <h2 className="font-display uppercase font-bold text-2xl sm:text-3xl text-warmWhite">
                    Featured Specials
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {featuredSpecials.map((special) => (
                    <article
                      key={special.id}
                      className="bar-panel border-2 border-amberGold/70 overflow-hidden flex flex-col justify-between"
                    >
                      {special.image_url && (
                        <div className="relative aspect-[16/9] bg-charcoal-950 border-b border-charcoal-700 overflow-hidden">
                          <img
                            src={special.image_url}
                            alt={special.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-3 left-3 flex items-center gap-2">
                            <span className="bg-barRed text-warmWhite font-display uppercase text-xs font-bold px-2.5 py-1">
                              ★ Featured Special
                            </span>
                            <span className="bg-emerald-950/90 border border-emerald-600 text-emerald-300 font-mono text-[11px] uppercase px-2 py-0.5">
                              Active Now
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="font-display uppercase font-bold text-2xl text-warmWhite">
                              {special.title}
                            </h3>
                            {special.price && (
                              <span className="font-mono font-bold text-xl text-amberGold-light bg-charcoal-950 border border-amberGold/40 px-3 py-1 shrink-0">
                                {special.price}
                              </span>
                            )}
                          </div>

                          {special.description && (
                            <p className="text-warmGray text-sm sm:text-base mt-2.5 leading-relaxed">
                              {special.description}
                            </p>
                          )}
                        </div>

                        <div className="pt-3 border-t border-charcoal-700 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-warmGray">
                          <span className="inline-flex items-center gap-1.5 text-emerald-400">
                            <Flame className="w-3.5 h-3.5" />
                            <span>Status: Active</span>
                          </span>
                          {(special.start_date || special.end_date) && (
                            <span>
                              Valid: {special.start_date || 'Now'} &ndash;{' '}
                              {special.end_date || 'Ongoing'}
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* ADDITIONAL ACTIVE SPECIALS */}
            {standardSpecials.length > 0 && (
              <section aria-label="Current Specials" className="space-y-6">
                <div className="flex items-center gap-2 border-b border-charcoal-700 pb-3">
                  <Tag className="w-5 h-5 text-barRed-light" />
                  <h2 className="font-display uppercase font-bold text-2xl sm:text-3xl text-warmWhite">
                    Current Specials
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {standardSpecials.map((special) => (
                    <article
                      key={special.id}
                      className="bar-panel overflow-hidden flex flex-col justify-between border-t-2 border-t-barRed"
                    >
                      {special.image_url && (
                        <div className="aspect-[16/9] bg-charcoal-950 border-b border-charcoal-700 overflow-hidden">
                          <img
                            src={special.image_url}
                            alt={special.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="font-display uppercase font-bold text-xl text-warmWhite">
                              {special.title}
                            </h3>
                            {special.price && (
                              <span className="font-mono font-bold text-amberGold-light text-base shrink-0">
                                {special.price}
                              </span>
                            )}
                          </div>

                          {special.description && (
                            <p className="text-sm text-warmGray mt-2 leading-relaxed">
                              {special.description}
                            </p>
                          )}
                        </div>

                        <div className="pt-3 border-t border-charcoal-700 flex items-center justify-between text-xs font-mono text-warmGray">
                          <span className="text-emerald-400 uppercase">● Active</span>
                          {(special.start_date || special.end_date) && (
                            <span>
                              {special.start_date || 'Now'} &ndash;{' '}
                              {special.end_date || 'Ongoing'}
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}
          </>
        ) : (
          /* ATTRACTIVE EMPTY STATE WHEN NO SPECIALS ARE CURRENTLY ACTIVE */
          <section
            aria-label="No Active Specials Posted Online"
            className="bar-panel border-2 border-charcoal-600 p-8 sm:p-12 text-center max-w-4xl mx-auto space-y-6"
          >
            <div className="w-16 h-16 mx-auto bg-charcoal-950 border-2 border-amberGold flex items-center justify-center text-amberGold-light">
              <Beer className="w-8 h-8" />
            </div>

            <div className="space-y-2 max-w-2xl mx-auto">
              <span className="scoreboard-badge mx-auto">
                <Calendar className="w-3.5 h-3.5 text-amberGold-light" />
                <span>CHALKBOARD &amp; ROTATING TAP SPECIALS</span>
              </span>

              <h2 className="font-display uppercase font-bold text-3xl sm:text-4xl text-warmWhite">
                ASK YOUR BARTENDER WHAT&apos;S ON SPECIAL TODAY!
              </h2>

              <p className="text-warmGray text-sm sm:text-base leading-relaxed">
                We don&apos;t have any timed specials posted online right this minute — our food and
                drink specials, game-day bucket deals, and rotating draft pours change regularly on
                our in-house chalkboard. Stop in at <strong className="text-warmWhite">123 Main Street</strong>,
                give us a ring, or check our Instagram for today&apos;s features!
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
              <a href={settings.phone_link} className="btn-primary-red">
                <Phone className="w-4 h-4" />
                <span>CALL {settings.phone_display}</span>
              </a>

              <Link to="/menu" className="btn-secondary-amber">
                <Utensils className="w-4 h-4 text-amberGold-light" />
                <span>VIEW MENU &amp; DRINKS</span>
              </Link>

              <a
                href={settings.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-industrial"
              >
                <Instagram className="w-4 h-4 text-barRed-light" />
                <span>CHECK INSTAGRAM</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={settings.square_ordering_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-industrial"
              >
                <ShoppingBag className="w-4 h-4 text-amberGold-light" />
                <span>ORDER NOW</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </section>
        )}
      </div>
    </>
  );
};
