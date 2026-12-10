import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  Radio,
  RefreshCw,
  Shield,
  Trophy,
  Tv,
} from 'lucide-react';
import {
  fetchNflScoreboard,
  formatCentralKickoffTime,
  formatCentralShortDateTime,
  getKickoffCountdown,
  getWeeksForSeasonType,
  groupGamesByCentralDate,
} from '../services/nflService';
import {
  NflGame,
  NflScoreboardResponse,
  NflSeasonType,
  NflTeamInfo,
} from '../types/nfl';

type ScoreboardTab = 'LIVE NOW' | 'UPCOMING' | 'FINAL SCORES';

interface TeamRowProps {
  team: NflTeamInfo;
  gameState: NflGame['state'];
}

const TeamScoreRow: React.FC<TeamRowProps> = ({ team, gameState }) => {
  const [imgFailed, setImgFailed] = useState(false);

  const isFinal = gameState === 'final';
  const isLive = gameState === 'live';
  const isWinner = isFinal && team.isWinner;
  const isLoser = isFinal && !team.isWinner && team.score !== null;

  return (
    <div
      className={`flex items-center justify-between gap-3 py-2 px-2.5 transition-colors ${
        isWinner
          ? 'bg-charcoal-900/90 border-l-2 border-l-amberGold'
          : 'border-l-2 border-l-transparent'
      } ${isLoser ? 'opacity-65' : ''}`}
    >
      {/* Left: Logo + Team Name + Record + Possession */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded bg-charcoal-950 border border-charcoal-700 flex items-center justify-center shrink-0 overflow-hidden p-1">
          {team.logoUrl && !imgFailed ? (
            <img
              src={team.logoUrl}
              alt={`${team.name} logo`}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-contain"
            />
          ) : (
            <span className="font-display font-bold text-xs text-amberGold-light">
              {team.abbreviation}
            </span>
          )}
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span
              className={`font-display uppercase tracking-wide text-base sm:text-lg leading-tight truncate ${
                isWinner
                  ? 'font-bold text-warmWhite'
                  : isLoser
                  ? 'font-medium text-warmGray'
                  : 'font-bold text-warmWhite'
              }`}
            >
              {team.name}
            </span>

            {team.hasPossession && isLive && (
              <span
                title="Has Football Possession"
                aria-label="Has possession"
                className="inline-flex items-center px-1.5 py-0.5 bg-amberGold/20 border border-amberGold text-amberGold-light font-mono text-[10px] font-bold uppercase shrink-0"
              >
                ● BALL
              </span>
            )}

            {isWinner && (
              <span
                title="Game Winner"
                aria-label="Winner"
                className="text-amberGold-light text-xs font-mono font-bold shrink-0"
              >
                ◀
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 text-[11px] font-mono text-warmGray">
            <span>{team.abbreviation}</span>
            {team.record && (
              <>
                <span className="text-charcoal-600">•</span>
                <span>({team.record})</span>
              </>
            )}
            <span className="text-charcoal-600">•</span>
            <span className="uppercase">{team.homeAway}</span>
          </div>
        </div>
      </div>

      {/* Right: Score Display */}
      <div className="shrink-0 text-right">
        {team.score !== null && gameState !== 'upcoming' ? (
          <span
            className={`font-mono text-2xl sm:text-3xl font-bold tracking-tight px-2 py-0.5 rounded ${
              isLive
                ? 'text-warmWhite bg-charcoal-950 border border-barRed/50'
                : isWinner
                ? 'text-amberGold-light bg-charcoal-950 border border-amberGold/40'
                : 'text-warmGray'
            }`}
          >
            {team.score}
          </span>
        ) : (
          <span className="font-mono text-xs uppercase text-warmGray/70 px-2 py-1 bg-charcoal-950 border border-charcoal-700">
            {team.homeAway === 'away' ? 'AWAY' : 'HOME'}
          </span>
        )}
      </div>
    </div>
  );
};

interface MatchupCardProps {
  game: NflGame;
  nowMs: number;
}

const MatchupCard: React.FC<MatchupCardProps> = ({ game, nowMs }) => {
  const isLive = game.state === 'live';
  const isFinal = game.state === 'final';
  const isUpcoming = game.state === 'upcoming' || game.state === 'postponed';

  const kickoffTimeCt = formatCentralKickoffTime(game.kickoffIso);
  const shortDateTimeCt = formatCentralShortDateTime(game.kickoffIso);
  const countdown = isUpcoming ? getKickoffCountdown(game.kickoffIso, nowMs) : null;

  return (
    <article
      className={`bar-panel overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 ${
        isLive
          ? 'border-2 border-barRed shadow-lg shadow-red-950/50'
          : isFinal
          ? 'border border-charcoal-600 hover:border-amberGold/60'
          : 'border border-charcoal-600/90 hover:border-amberGold/60'
      }`}
    >
      {/* Top Scoreboard Status Bar */}
      <div
        className={`px-3.5 py-2 border-b flex items-center justify-between gap-2 text-xs font-mono ${
          isLive
            ? 'bg-barRed/25 border-barRed/60'
            : isFinal
            ? 'bg-charcoal-950 border-charcoal-700'
            : 'bg-charcoal-950/90 border-charcoal-700'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          {isLive ? (
            <span className="inline-flex items-center gap-1.5 bg-barRed text-warmWhite font-bold px-2 py-0.5 uppercase tracking-wider text-[11px]">
              <span className="w-2 h-2 rounded-full bg-warmWhite animate-ping" />
              <span>LIVE • {game.quarterLabel}</span>
            </span>
          ) : isFinal ? (
            <span className="inline-flex items-center gap-1.5 bg-charcoal-800 border border-charcoal-600 text-amberGold-light font-bold px-2 py-0.5 uppercase tracking-wider text-[11px]">
              <span>{game.statusBadge}</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-warmWhite font-semibold">
              <Clock className="w-3.5 h-3.5 text-amberGold-light shrink-0" />
              <span>{kickoffTimeCt}</span>
            </span>
          )}

          {/* Game Clock when Live */}
          {isLive && game.displayClock && game.quarterLabel !== 'HALFTIME' && (
            <span className="text-amberGold-light font-bold text-xs">
              {game.displayClock}
            </span>
          )}

          {/* Countdown Badge when Upcoming */}
          {isUpcoming && countdown && (
            <span className="bg-amberGold/15 border border-amberGold/40 text-amberGold-light px-2 py-0.5 text-[10px] uppercase tracking-wider truncate">
              {countdown}
            </span>
          )}
        </div>

        {/* Broadcast Network Pill */}
        <div className="flex items-center gap-1.5 shrink-0">
          {game.broadcastNetworks.length > 0 ? (
            <span className="inline-flex items-center gap-1 bg-charcoal-900 border border-charcoal-600 text-warmWhite px-2 py-0.5 text-[10px] uppercase tracking-wider">
              <Tv className="w-3 h-3 text-barRed-light" />
              <span>{game.broadcastNetworks.slice(0, 2).join(' / ')}</span>
            </span>
          ) : (
            <span className="text-[10px] text-warmGray uppercase">{shortDateTimeCt}</span>
          )}
        </div>
      </div>

      {/* Teams & Scores Body */}
      <div className="p-3 sm:p-4 divide-y divide-charcoal-700/70 flex-1 flex flex-col justify-center">
        <TeamScoreRow team={game.awayTeam} gameState={game.state} />
        <TeamScoreRow team={game.homeTeam} gameState={game.state} />
      </div>

      {/* Bottom Game Situation / Venue / Note Footer */}
      <div className="px-3.5 py-2 bg-charcoal-950/90 border-t border-charcoal-700/80 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-warmGray">
        {isLive && game.situationText ? (
          <div className="flex items-center gap-1.5 text-amberGold-light font-semibold">
            {game.isRedZone && (
              <span className="bg-barRed text-warmWhite px-1.5 py-0.2 text-[10px] uppercase">
                RED ZONE
              </span>
            )}
            <span>{game.situationText}</span>
          </div>
        ) : (
          <span className="truncate">
            {game.venueName
              ? `${game.venueName}${game.venueCityState ? ` (${game.venueCityState})` : ''}`
              : shortDateTimeCt}
          </span>
        )}

        {game.note ? (
          <span className="text-amberGold-light uppercase truncate">{game.note}</span>
        ) : (
          <span className="text-warmGray/70 uppercase shrink-0">
            {isFinal
              ? 'Final Score'
              : isLive
              ? 'Showing on 40+ TVs'
              : shortDateTimeCt}
          </span>
        )}
      </div>
    </article>
  );
};

export const NflScoreboardWidget: React.FC = () => {
  const [scoreboard, setScoreboard] = useState<NflScoreboardResponse | null>(null);
  const [selectedSeasonType, setSelectedSeasonType] = useState<NflSeasonType | undefined>(
    undefined
  );
  const [selectedWeek, setSelectedWeek] = useState<number | undefined>(undefined);
  const [defaultSeasonType, setDefaultSeasonType] = useState<NflSeasonType>(2);
  const [defaultWeek, setDefaultWeek] = useState<number>(1);

  const [activeTab, setActiveTab] = useState<ScoreboardTab>('UPCOMING');
  const [hasUserChosenTab, setHasUserChosenTab] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  const location = useLocation();
  const navigate = useNavigate();
  const isFirstLoadRef = useRef(true);

  const loadScoreboard = useCallback(
    async (opts?: { seasonType?: NflSeasonType; week?: number; background?: boolean }) => {
      if (opts?.background) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setError(null);

      try {
        const data = await fetchNflScoreboard({
          seasonType: opts?.seasonType,
          week: opts?.week,
        });

        setScoreboard(data);

        if (isFirstLoadRef.current) {
          isFirstLoadRef.current = false;
          setDefaultSeasonType(data.seasonType);
          setDefaultWeek(data.weekNumber);
          setSelectedSeasonType(data.seasonType);
          setSelectedWeek(data.weekNumber);
        }

        // Smart default tab selection unless the user manually clicked a tab
        if (!hasUserChosenTab) {
          const liveCount = data.games.filter((g) => g.state === 'live').length;
          const upcomingCount = data.games.filter(
            (g) => g.state === 'upcoming' || g.state === 'postponed'
          ).length;
          if (liveCount > 0) {
            setActiveTab('LIVE NOW');
          } else if (upcomingCount > 0) {
            setActiveTab('UPCOMING');
          } else {
            setActiveTab('FINAL SCORES');
          }
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to load live NFL schedule right now. Please try again shortly.'
        );
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [hasUserChosenTab]
  );

  // Initial load (defaults automatically to the current NFL week)
  useEffect(() => {
    loadScoreboard();
  }, [loadScoreboard]);

  // Update countdown timer every 30 seconds
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  // Automatic polling: 30s when live games are active, 180s (3 min) when no games are live
  useEffect(() => {
    if (!scoreboard) return;
    const pollIntervalMs = (scoreboard.hasLiveGames ? 30 : 180) * 1000;

    const intervalId = window.setInterval(() => {
      loadScoreboard({
        seasonType: selectedSeasonType,
        week: selectedWeek,
        background: true,
      });
    }, pollIntervalMs);

    return () => window.clearInterval(intervalId);
  }, [scoreboard, selectedSeasonType, selectedWeek, loadScoreboard]);

  const currentSeasonType: NflSeasonType = selectedSeasonType || scoreboard?.seasonType || 2;
  const currentWeek: number = selectedWeek || scoreboard?.weekNumber || 1;
  const weekOptions = useMemo(
    () => getWeeksForSeasonType(currentSeasonType),
    [currentSeasonType]
  );

  const handleSelectSeasonAndWeek = (newSeasonType: NflSeasonType, newWeek: number) => {
    setSelectedSeasonType(newSeasonType);
    setSelectedWeek(newWeek);
    setHasUserChosenTab(false);
    loadScoreboard({ seasonType: newSeasonType, week: newWeek });
  };

  const handlePrevWeek = () => {
    if (currentWeek > 1) {
      handleSelectSeasonAndWeek(currentSeasonType, currentWeek - 1);
    } else if (currentSeasonType === 2) {
      handleSelectSeasonAndWeek(1, 4);
    } else if (currentSeasonType === 3) {
      handleSelectSeasonAndWeek(2, 18);
    }
  };

  const handleNextWeek = () => {
    const maxWeek = weekOptions.length;
    if (currentWeek < maxWeek) {
      handleSelectSeasonAndWeek(currentSeasonType, currentWeek + 1);
    } else if (currentSeasonType === 1) {
      handleSelectSeasonAndWeek(2, 1);
    } else if (currentSeasonType === 2) {
      handleSelectSeasonAndWeek(3, 1);
    }
  };

  const liveGames = useMemo(
    () => (scoreboard?.games || []).filter((g) => g.state === 'live'),
    [scoreboard]
  );
  const upcomingGames = useMemo(
    () =>
      (scoreboard?.games || []).filter(
        (g) => g.state === 'upcoming' || g.state === 'postponed'
      ),
    [scoreboard]
  );
  const finalGames = useMemo(
    () => (scoreboard?.games || []).filter((g) => g.state === 'final'),
    [scoreboard]
  );

  const groupedUpcoming = useMemo(
    () => groupGamesByCentralDate(upcomingGames),
    [upcomingGames]
  );
  const groupedFinal = useMemo(
    () => groupGamesByCentralDate(finalGames),
    [finalGames]
  );

  const isViewingCurrentWeek =
    currentSeasonType === defaultSeasonType && currentWeek === defaultWeek;

  const lastUpdatedCt = useMemo(() => {
    if (!scoreboard?.fetchedAtIso) return '';
    try {
      return new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Chicago',
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }).format(new Date(scoreboard.fetchedAtIso));
    } catch {
      return '';
    }
  }, [scoreboard?.fetchedAtIso]);

  const handleViewEventsClick = () => {
    if (location.pathname === '/events') {
      const target = document.getElementById('upcoming-events-schedule');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate('/events#upcoming-events-schedule');
  };

  return (
    <section
      id="nfl-game-day-scoreboard"
      aria-label="NFL Game Day Live Scoreboard"
      className="space-y-6"
    >
      {/* MAIN SCOREBOARD CONTAINER */}
      <div className="bg-charcoal-950 border-2 border-barRed/90 shadow-2xl overflow-hidden">
        {/* 1. SCOREBOARD BROADCAST HEADER */}
        <div className="bg-gradient-to-r from-charcoal-950 via-charcoal-900 to-charcoal-950 border-b-2 border-charcoal-700 p-5 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="scoreboard-badge border-barRed text-warmWhite bg-barRed/20">
                  <Shield className="w-3.5 h-3.5 text-amberGold-light" />
                  <span>40+ HD TVs • NFL SUNDAY TICKET &amp; PRIMETIME HEADQUARTERS</span>
                </span>

                {scoreboard?.hasLiveGames ? (
                  <span className="inline-flex items-center gap-1.5 bg-barRed text-warmWhite font-mono text-xs font-bold uppercase px-2.5 py-1">
                    <span className="w-2 h-2 rounded-full bg-warmWhite animate-ping" />
                    <span>{liveGames.length} NFL GAME{liveGames.length === 1 ? '' : 'S'} LIVE NOW</span>
                  </span>
                ) : (
                  <span className="scoreboard-badge">
                    <Clock className="w-3.5 h-3.5 text-amberGold-light" />
                    <span>ALL TIMES CENTRAL (ST. LOUIS, MO)</span>
                  </span>
                )}
              </div>

              <h2 className="font-display uppercase font-bold text-3xl sm:text-5xl text-warmWhite tracking-tight leading-none">
                NFL GAME DAY AT <span className="text-amberGold-light">YOUR COMPANY NAME</span>
              </h2>

              <p className="text-warmGray text-sm sm:text-base leading-relaxed">
                Catch all the NFL action at Your Company Name. Check out who&apos;s
                playing, live scores, and upcoming games.
              </p>
            </div>

            {/* Live Feed Status & Refresh Control */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="text-left lg:text-right font-mono text-[11px] text-warmGray">
                <div className="flex items-center lg:justify-end gap-1.5 text-warmWhite">
                  <Radio
                    className={`w-3.5 h-3.5 ${
                      scoreboard?.hasLiveGames ? 'text-barRed-glow animate-pulse' : 'text-emerald-400'
                    }`}
                  />
                  <span>
                    {scoreboard?.hasLiveGames
                      ? 'Auto-updating every 30s'
                      : 'Live NFL Schedule Feed'}
                  </span>
                </div>
                {lastUpdatedCt && <span>Updated {lastUpdatedCt} CT</span>}
              </div>

              <button
                type="button"
                onClick={() =>
                  loadScoreboard({
                    seasonType: currentSeasonType,
                    week: currentWeek,
                    background: true,
                  })
                }
                disabled={isLoading || isRefreshing}
                aria-label="Refresh NFL Scores"
                className="btn-outline-industrial text-xs py-2.5 px-3.5 disabled:opacity-60"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 text-amberGold-light ${
                    isRefreshing || isLoading ? 'animate-spin' : ''
                  }`}
                />
                <span>Refresh</span>
              </button>
            </div>
          </div>

          {/* 2. SEASON & WEEK NAVIGATION BAR */}
          <div className="mt-6 pt-5 border-t border-charcoal-700/90 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Season Type Selector + Week Dropdown + Prev/Next */}
            <div className="flex flex-wrap items-center gap-2">
              <label htmlFor="nfl-season-type-select" className="sr-only">
                Select NFL Season Phase
              </label>
              <select
                id="nfl-season-type-select"
                value={currentSeasonType}
                onChange={(e) => {
                  const nextType = Number(e.target.value) as NflSeasonType;
                  handleSelectSeasonAndWeek(nextType, 1);
                }}
                className="bg-charcoal-900 border border-charcoal-600 focus:border-amberGold text-warmWhite font-display uppercase tracking-wider text-xs sm:text-sm font-semibold px-3 py-2.5"
              >
                <option value={1}>Preseason</option>
                <option value={2}>Regular Season</option>
                <option value={3}>Postseason</option>
              </select>

              <div className="inline-flex items-center">
                <button
                  type="button"
                  onClick={handlePrevWeek}
                  aria-label="Previous NFL Week"
                  className="bg-charcoal-900 hover:bg-charcoal-800 text-warmWhite border border-charcoal-600 px-3 py-2.5 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <label htmlFor="nfl-week-select" className="sr-only">
                  Select NFL Week
                </label>
                <select
                  id="nfl-week-select"
                  value={currentWeek}
                  onChange={(e) =>
                    handleSelectSeasonAndWeek(currentSeasonType, Number(e.target.value))
                  }
                  className="bg-charcoal-950 border-y border-charcoal-600 focus:border-amberGold text-amberGold-light font-display uppercase tracking-wider text-xs sm:text-sm font-bold px-4 py-2.5 min-w-[140px] text-center"
                >
                  {weekOptions.map((wk) => (
                    <option key={`${wk.seasonType}-${wk.weekNumber}`} value={wk.weekNumber}>
                      {wk.label}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={handleNextWeek}
                  aria-label="Next NFL Week"
                  className="bg-charcoal-900 hover:bg-charcoal-800 text-warmWhite border border-charcoal-600 px-3 py-2.5 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {!isViewingCurrentWeek && (
                <button
                  type="button"
                  onClick={() => handleSelectSeasonAndWeek(defaultSeasonType, defaultWeek)}
                  className="bg-amberGold/15 hover:bg-amberGold/25 border border-amberGold text-amberGold-light font-mono uppercase text-xs px-3 py-2 transition-colors"
                >
                  Jump to Current Week
                </button>
              )}
            </div>

            {/* 3. PRIMARY FILTER TABS: LIVE NOW | UPCOMING | FINAL SCORES */}
            <div
              role="tablist"
              aria-label="NFL Game Status Filter"
              className="grid grid-cols-3 gap-1.5 bg-charcoal-900 p-1 border border-charcoal-700"
            >
              {(
                [
                  {
                    id: 'LIVE NOW' as const,
                    label: 'LIVE NOW',
                    count: liveGames.length,
                    isLiveTab: true,
                  },
                  {
                    id: 'UPCOMING' as const,
                    label: 'UPCOMING',
                    count: upcomingGames.length,
                    isLiveTab: false,
                  },
                  {
                    id: 'FINAL SCORES' as const,
                    label: 'FINAL SCORES',
                    count: finalGames.length,
                    isLiveTab: false,
                  },
                ]
              ).map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setHasUserChosenTab(true);
                    }}
                    className={`flex items-center justify-center gap-1.5 px-3 py-2 font-display uppercase tracking-wider text-xs sm:text-sm font-bold transition-all ${
                      isSelected
                        ? tab.isLiveTab
                          ? 'bg-barRed text-warmWhite shadow'
                          : 'bg-charcoal-800 text-amberGold-light border border-amberGold/50'
                        : 'text-warmGray hover:text-warmWhite'
                    }`}
                  >
                    {tab.isLiveTab && tab.count > 0 && (
                      <span className="w-2 h-2 rounded-full bg-warmWhite animate-ping shrink-0" />
                    )}
                    <span>{tab.label}</span>
                    <span
                      className={`font-mono text-[11px] px-1.5 py-0.2 rounded ${
                        isSelected
                          ? 'bg-charcoal-950/70 text-warmWhite'
                          : 'bg-charcoal-950 text-warmGray'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4. SCOREBOARD BODY */}
        <div className="p-4 sm:p-6 lg:p-8 min-h-[340px] bg-charcoal-900/60">
          {isLoading ? (
            /* Loading Skeleton (Fixed Dimensions to Prevent Layout Shift) */
            <div className="space-y-4" aria-live="polite" aria-busy="true">
              <div className="flex items-center gap-2 text-xs font-mono text-amberGold-light uppercase">
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Loading Official NFL Schedule &amp; Live Scoreboard...</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-44 bg-charcoal-950/80 border border-charcoal-700 animate-pulse p-4 flex flex-col justify-between"
                  >
                    <div className="h-4 w-1/2 bg-charcoal-800 rounded" />
                    <div className="space-y-3">
                      <div className="h-7 w-full bg-charcoal-800 rounded" />
                      <div className="h-7 w-full bg-charcoal-800 rounded" />
                    </div>
                    <div className="h-3 w-2/3 bg-charcoal-800 rounded" />
                  </div>
                ))}
              </div>
            </div>
          ) : error ? (
            /* Graceful Error State */
            <div
              role="alert"
              className="bar-panel p-8 text-center max-w-2xl mx-auto space-y-4 border-l-4 border-l-barRed"
            >
              <AlertCircle className="w-10 h-10 text-barRed-light mx-auto" />
              <h3 className="font-display uppercase font-bold text-2xl text-warmWhite">
                Scoreboard Feed Temporarily Unavailable
              </h3>
              <p className="text-sm text-warmGray">{error}</p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() =>
                    loadScoreboard({ seasonType: currentSeasonType, week: currentWeek })
                  }
                  className="btn-primary-red text-xs"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Try Again</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* TAB VIEW A: LIVE NOW */}
              {activeTab === 'LIVE NOW' && (
                <div className="space-y-6">
                  {liveGames.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {liveGames.map((game) => (
                        <MatchupCard key={game.id} game={game} nowMs={nowMs} />
                      ))}
                    </div>
                  ) : (
                    <div className="bar-panel p-8 sm:p-10 text-center max-w-3xl mx-auto space-y-4 border border-charcoal-600">
                      <div className="w-12 h-12 mx-auto bg-charcoal-950 border border-amberGold flex items-center justify-center text-amberGold-light">
                        <Tv className="w-6 h-6" />
                      </div>

                      <h3 className="font-display uppercase font-bold text-2xl sm:text-3xl text-warmWhite">
                        NO NFL GAMES ARE ON THE FIELD RIGHT THIS MINUTE
                      </h3>

                      <p className="text-sm sm:text-base text-warmGray max-w-xl mx-auto leading-relaxed">
                        {upcomingGames.length > 0 ? (
                          <>
                            Next kickoff for{' '}
                            <strong className="text-warmWhite">
                              {scoreboard?.seasonTypeLabel} — {scoreboard?.weekLabel}
                            </strong>
                            :{' '}
                            <strong className="text-amberGold-light">
                              {upcomingGames[0].awayTeam.name} at{' '}
                              {upcomingGames[0].homeTeam.name}
                            </strong>{' '}
                            ({formatCentralShortDateTime(upcomingGames[0].kickoffIso)}).
                          </>
                        ) : (
                          <>
                            All games for{' '}
                            <strong className="text-warmWhite">
                              {scoreboard?.seasonTypeLabel} — {scoreboard?.weekLabel}
                            </strong>{' '}
                            have wrapped up. Check out the final scores or browse upcoming weeks!
                          </>
                        )}
                      </p>

                      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                        {upcomingGames.length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              setActiveTab('UPCOMING');
                              setHasUserChosenTab(true);
                            }}
                            className="btn-primary-red text-xs"
                          >
                            <Calendar className="w-4 h-4" />
                            <span>VIEW UPCOMING GAMES ({upcomingGames.length})</span>
                          </button>
                        )}

                        {finalGames.length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              setActiveTab('FINAL SCORES');
                              setHasUserChosenTab(true);
                            }}
                            className="btn-secondary-amber text-xs"
                          >
                            <Trophy className="w-4 h-4" />
                            <span>VIEW FINAL SCORES ({finalGames.length})</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB VIEW B: UPCOMING GAMES (ORGANIZED BY CENTRAL TIME DATE) */}
              {activeTab === 'UPCOMING' && (
                <div className="space-y-8">
                  {groupedUpcoming.length > 0 ? (
                    groupedUpcoming.map((group) => (
                      <div key={group.dateHeading} className="space-y-4">
                        <div className="flex items-center justify-between border-b border-charcoal-700 pb-2">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-amberGold-light" />
                            <h3 className="font-display uppercase font-bold text-lg sm:text-xl text-warmWhite tracking-wide">
                              {group.dateHeading}
                            </h3>
                          </div>
                          <span className="font-mono text-xs text-warmGray uppercase">
                            {group.games.length}{' '}
                            {group.games.length === 1 ? 'Matchup' : 'Matchups'} • Central Time
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                          {group.games.map((game) => (
                            <MatchupCard key={game.id} game={game} nowMs={nowMs} />
                          ))}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="bar-panel p-8 text-center max-w-2xl mx-auto space-y-4">
                      <h3 className="font-display uppercase font-bold text-2xl text-warmWhite">
                        No Upcoming Matchups Remaining in {scoreboard?.weekLabel}
                      </h3>
                      <p className="text-sm text-warmGray">
                        All scheduled games for this week are either live right now or have
                        finished. Use the week selector above to look ahead to next week&apos;s
                        slate!
                      </p>
                      <div className="flex flex-wrap justify-center gap-3 pt-1">
                        {finalGames.length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              setActiveTab('FINAL SCORES');
                              setHasUserChosenTab(true);
                            }}
                            className="btn-secondary-amber text-xs"
                          >
                            <span>View {scoreboard?.weekLabel} Final Scores</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={handleNextWeek}
                          className="btn-primary-red text-xs"
                        >
                          <span>Browse Next Week &rarr;</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB VIEW C: COMPLETED GAMES (FINAL SCORES) */}
              {activeTab === 'FINAL SCORES' && (
                <div className="space-y-8">
                  {groupedFinal.length > 0 ? (
                    groupedFinal.map((group) => (
                      <div key={group.dateHeading} className="space-y-4">
                        <div className="flex items-center justify-between border-b border-charcoal-700 pb-2">
                          <div className="flex items-center gap-2">
                            <Trophy className="w-4 h-4 text-amberGold-light" />
                            <h3 className="font-display uppercase font-bold text-lg sm:text-xl text-warmWhite tracking-wide">
                              {group.dateHeading} — Final Results
                            </h3>
                          </div>
                          <span className="font-mono text-xs text-warmGray uppercase">
                            {group.games.length} Completed
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                          {group.games.map((game) => (
                            <MatchupCard key={game.id} game={game} nowMs={nowMs} />
                          ))}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="bar-panel p-8 text-center max-w-2xl mx-auto space-y-4">
                      <h3 className="font-display uppercase font-bold text-2xl text-warmWhite">
                        No Completed Games Yet for {scoreboard?.weekLabel}
                      </h3>
                      <p className="text-sm text-warmGray">
                        Games for {scoreboard?.weekLabel} haven&apos;t gone final yet. Check the
                        Upcoming tab for kickoff times or browse a previous week&apos;s final scores.
                      </p>
                      <div className="flex flex-wrap justify-center gap-3 pt-1">
                        {upcomingGames.length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              setActiveTab('UPCOMING');
                              setHasUserChosenTab(true);
                            }}
                            className="btn-primary-red text-xs"
                          >
                            <span>View Upcoming Kickoffs ({upcomingGames.length})</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={handlePrevWeek}
                          className="btn-secondary-amber text-xs"
                        >
                          <span>&larr; View Previous Week Finals</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TEAMS ON BYE STRIP (When Applicable) */}
              {scoreboard && scoreboard.teamsOnBye.length > 0 && (
                <div className="mt-8 pt-4 border-t border-charcoal-700 flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono uppercase text-amberGold-light font-semibold mr-1">
                    Teams on Bye ({scoreboard.weekLabel}):
                  </span>
                  {scoreboard.teamsOnBye.map((team) => (
                    <span
                      key={team.id}
                      className="inline-flex items-center gap-1.5 bg-charcoal-950 border border-charcoal-700 px-2.5 py-1 font-mono text-warmGray"
                    >
                      {team.logoUrl && (
                        <img
                          src={team.logoUrl}
                          alt={team.displayName}
                          loading="lazy"
                          className="w-3.5 h-3.5 object-contain"
                        />
                      )}
                      <span>{team.displayName}</span>
                    </span>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* 5. PROMOTIONAL INTEGRATION FOOTER */}
        <div className="bg-charcoal-950 border-t-2 border-amberGold/60 p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-amberGold-light font-mono text-xs uppercase tracking-wider">
              <Flame className="w-4 h-4 text-barRed-light" />
              <span>123 MAIN STREET • ST. LOUIS, MO 63101 • 40+ TVs</span>
            </div>

            <h3 className="font-display uppercase font-bold text-2xl sm:text-3xl text-warmWhite tracking-tight">
              ALL THE GAMES. ALL THE ACTION. RIGHT HERE EVERY GAME DAY.
            </h3>

            <p className="text-sm sm:text-base text-warmGray leading-relaxed">
              Grab a drink, challenge your friends to a game of darts or pool, and catch your
              favorite NFL teams on our 40+ TVs.
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleViewEventsClick}
              className="btn-primary-red text-sm sm:text-base px-7 py-3.5"
            >
              <Calendar className="w-4 h-4" />
              <span>VIEW OUR EVENTS</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
