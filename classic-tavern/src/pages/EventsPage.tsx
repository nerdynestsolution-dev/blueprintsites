import React from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  ExternalLink,
  Instagram,
  PartyPopper,
  Phone,
  Trophy,
  Tv,
  Users,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { NflScoreboardWidget } from '../components/NflScoreboardWidget';
import { useSiteData } from '../context/SiteDataContext';
import { getStLouisTodayIso, partitionPublishedEvents } from '../utils/hoursStatus';

const EVENT_TYPES = [
  'Sports Watch Parties',
  'Football Sundays & Saturdays',
  'Special Promotions',
  'Holiday Parties',
  'Costume Contests',
  'Community Gatherings',
  'Private Party Room Celebrations',
];

export const EventsPage: React.FC = () => {
  const { events, settings } = useSiteData();
  const todayIso = getStLouisTodayIso();
  const { upcoming, past } = partitionPublishedEvents(events, todayIso);
  const hidePastEvents = settings.hide_past_events === 'true';

  return (
    <>
      <SEOHead
        title="Events & Watch Parties | Your Company Name — Classic Tavern & Event Room"
        description="Catch all the NFL action on 40+ TVs at Your Company Name — Classic Tavern & Event Room (123 Main Street, St. Louis, MO 63101). View live NFL scores, upcoming game schedules in Central Time, watch parties, and bar events."
        canonicalPath="/events"
      />

      {/* PAGE HEADER */}
      <section className="bg-charcoal-950 border-b-2 border-barRed/80 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="scoreboard-badge">
                <Calendar className="w-3.5 h-3.5 text-barRed-light" />
                <span>WATCH PARTIES • LIVE NFL SCOREBOARD • TAVERN EVENTS</span>
              </div>

              <h1 className="font-display uppercase font-bold text-4xl sm:text-6xl text-warmWhite tracking-tight">
                EVENTS &amp; <span className="text-amberGold-light">GAME DAY</span>
              </h1>

              <p className="text-warmGray text-base sm:text-lg leading-relaxed">
                From live NFL Sundays and primetime football watch parties on 40+ TVs to holiday
                bashes, costume contests, and neighborhood gatherings — see what&apos;s happening at{' '}
                {settings.business_name}.
              </p>
            </div>

            <a
              href={settings.instagram_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-amber shrink-0"
            >
              <Instagram className="w-4 h-4 text-barRed-light" />
              <span>FOLLOW ON INSTAGRAM FOR ANNOUNCEMENTS</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Event Categories Pill Strip */}
          <div className="mt-8 flex flex-wrap gap-2">
            {EVENT_TYPES.map((type) => (
              <span
                key={type}
                className="bg-charcoal-900 border border-charcoal-700 text-warmGray text-xs font-mono uppercase px-3 py-1"
              >
                {type}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
        {/* PROMINENT FEATURE: LIVE NFL SCHEDULE & GAME DAY SCOREBOARD WIDGET */}
        <NflScoreboardWidget />

        {/* UPCOMING EVENTS (CHRONOLOGICALLY SORTED) */}
        <section
          id="upcoming-events-schedule"
          aria-label="Upcoming Events"
          className="scroll-mt-28 space-y-6"
        >
          <div className="flex items-center justify-between border-b-2 border-barRed pb-3">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amberGold-light" />
              <h2 className="font-display uppercase font-bold text-2xl sm:text-3xl text-warmWhite">
                Upcoming Events Schedule
              </h2>
            </div>
            <span className="font-mono text-xs text-warmGray uppercase">
              {upcoming.length} Scheduled
            </span>
          </div>

          {upcoming.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {upcoming.map((evt) => (
                <article
                  key={evt.id}
                  className="bar-panel overflow-hidden border-l-4 border-l-barRed flex flex-col justify-between"
                >
                  {evt.image_url && (
                    <div className="aspect-[16/9] bg-charcoal-950 border-b border-charcoal-700 overflow-hidden">
                      <img
                        src={evt.image_url}
                        alt={evt.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                        <span className="bg-barRed text-warmWhite px-2.5 py-1 font-bold uppercase">
                          {evt.event_date}
                        </span>
                        {(evt.start_time || evt.end_time) && (
                          <span className="bg-charcoal-950 border border-charcoal-600 text-amberGold-light px-2.5 py-1 inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            <span>
                              {evt.start_time}
                              {evt.end_time ? ` – ${evt.end_time}` : ''}
                            </span>
                          </span>
                        )}
                      </div>

                      <h3 className="font-display uppercase font-bold text-2xl text-warmWhite">
                        {evt.title}
                      </h3>

                      {evt.description && (
                        <p className="text-sm sm:text-base text-warmGray leading-relaxed">
                          {evt.description}
                        </p>
                      )}

                      {evt.optional_details && (
                        <p className="text-xs font-mono text-amberGold-light bg-charcoal-950 border border-charcoal-700 p-2.5">
                          {evt.optional_details}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            /* Authentic Empty State (Never Fabricate Upcoming Events) */
            <div className="bar-panel p-8 sm:p-10 text-center space-y-5 max-w-4xl mx-auto">
              <div className="w-14 h-14 mx-auto bg-charcoal-950 border border-amberGold flex items-center justify-center text-amberGold-light">
                <Tv className="w-7 h-7" />
              </div>

              <div className="space-y-2 max-w-2xl mx-auto">
                <h3 className="font-display uppercase font-bold text-2xl sm:text-3xl text-warmWhite">
                  EVERY DAY IS GAME DAY AT YOUR COMPANY NAME
                </h3>
                <p className="text-warmGray text-sm sm:text-base leading-relaxed">
                  No special ticketed or flyer events are posted online right now — but our{' '}
                  <strong className="text-warmWhite">
                    40+ TVs, major sports packages, heated patio, and full kitchen
                  </strong>{' '}
                  are rolling 7 days a week from 11:00 AM to 1:30 AM. Follow our Instagram page for
                  pop-up watch parties, holiday nights, and special announcements!
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-red"
                >
                  <Instagram className="w-4 h-4" />
                  <span>CHECK @YOURCOMPANY</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a href={settings.phone_link} className="btn-secondary-amber">
                  <Phone className="w-4 h-4" />
                  <span>CALL {settings.phone_display}</span>
                </a>
              </div>
            </div>
          )}
        </section>

        {/* PAST EVENTS SECTION (Automatically Moved Here unless Hidden by Admin Setting) */}
        {!hidePastEvents && past.length > 0 && (
          <section aria-label="Past Events" className="space-y-6 opacity-80">
            <div className="flex items-center justify-between border-b border-charcoal-700 pb-2.5">
              <h2 className="font-display uppercase font-bold text-xl sm:text-2xl text-warmGray">
                Past Events Archive
              </h2>
              <span className="font-mono text-xs text-warmGray uppercase">{past.length} Past</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {past.map((evt) => (
                <article
                  key={evt.id}
                  className="bg-charcoal-900 border border-charcoal-700 p-5 space-y-2"
                >
                  <span className="font-mono text-xs uppercase text-warmGray bg-charcoal-950 px-2 py-0.5 border border-charcoal-700">
                    Past Event • {evt.event_date}
                  </span>
                  <h3 className="font-display uppercase font-bold text-lg text-warmWhite">
                    {evt.title}
                  </h3>
                  {evt.description && (
                    <p className="text-xs text-warmGray leading-relaxed">{evt.description}</p>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {/* HOST YOUR OWN EVENT IN OUR FREE PARTY ROOM CTA */}
        <section className="bar-panel border-2 border-amberGold/60 p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-amberGold-light font-mono text-xs uppercase">
              <PartyPopper className="w-4 h-4" />
              <span>PLANNING YOUR OWN EVENT?</span>
            </div>
            <h2 className="font-display uppercase font-bold text-2xl sm:text-3xl text-warmWhite">
              RESERVE OUR 60-GUEST PRIVATE PARTY ROOM FOR FREE
            </h2>
            <p className="text-sm text-warmGray">
              Hosting a birthday, alumni watch party, or celebration? Our private party room holds
              approximately 60 guests with zero room rental fee.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link to="/reservations" className="btn-primary-red">
              <Users className="w-4 h-4" />
              <span>INQUIRE ABOUT THE PARTY ROOM</span>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
};
