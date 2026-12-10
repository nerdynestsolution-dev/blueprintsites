import {
  NflByeTeam,
  NflGame,
  NflGameState,
  NflScoreboardResponse,
  NflSeasonType,
  NflTeamInfo,
  NflWeekOption,
} from '../types/nfl';

const SEASON_TYPE_LABELS: Record<NflSeasonType, string> = {
  1: 'Preseason',
  2: 'Regular Season',
  3: 'Postseason',
};

const POSTSEASON_WEEK_LABELS: Record<number, string> = {
  1: 'Wild Card Round',
  2: 'Divisional Round',
  3: 'Conference Championships',
  4: 'Pro Bowl',
  5: 'Super Bowl',
};

export function getWeeksForSeasonType(seasonType: NflSeasonType): NflWeekOption[] {
  if (seasonType === 1) {
    return [
      { seasonType: 1, weekNumber: 1, label: 'Preseason Wk 1', detailLabel: 'Hall of Fame / Week 1' },
      { seasonType: 1, weekNumber: 2, label: 'Preseason Wk 2', detailLabel: 'Preseason Week 2' },
      { seasonType: 1, weekNumber: 3, label: 'Preseason Wk 3', detailLabel: 'Preseason Week 3' },
      { seasonType: 1, weekNumber: 4, label: 'Preseason Wk 4', detailLabel: 'Preseason Finale' },
    ];
  }

  if (seasonType === 3) {
    return [
      { seasonType: 3, weekNumber: 1, label: 'Wild Card', detailLabel: 'Wild Card Round' },
      { seasonType: 3, weekNumber: 2, label: 'Divisional', detailLabel: 'Divisional Round' },
      { seasonType: 3, weekNumber: 3, label: 'Conf. Champ', detailLabel: 'Conference Championships' },
      { seasonType: 3, weekNumber: 4, label: 'Pro Bowl', detailLabel: 'Pro Bowl Games' },
      { seasonType: 3, weekNumber: 5, label: 'Super Bowl', detailLabel: 'Super Bowl' },
    ];
  }

  return Array.from({ length: 18 }, (_, i) => {
    const wk = i + 1;
    return {
      seasonType: 2,
      weekNumber: wk,
      label: `Week ${wk}`,
      detailLabel: `Regular Season — Week ${wk}`,
    };
  });
}

function getQuarterBadge(statusName: string, state: string, period: number): {
  gameState: NflGameState;
  statusBadge: string;
  quarterLabel: string;
} {
  const upperName = (statusName || '').toUpperCase();

  if (
    upperName.includes('POSTPONED') ||
    upperName.includes('CANCELED') ||
    upperName.includes('DELAYED') ||
    upperName.includes('SUSPENDED')
  ) {
    return {
      gameState: 'postponed',
      statusBadge: upperName.replace('STATUS_', ''),
      quarterLabel: upperName.replace('STATUS_', ''),
    };
  }

  if (state === 'post' || upperName.includes('FINAL')) {
    const isOt = period > 4 || upperName.includes('OT');
    return {
      gameState: 'final',
      statusBadge: isOt ? 'FINAL/OT' : 'FINAL',
      quarterLabel: isOt ? 'FINAL/OT' : 'FINAL',
    };
  }

  if (state === 'in') {
    if (upperName.includes('HALFTIME')) {
      return {
        gameState: 'live',
        statusBadge: 'HALFTIME',
        quarterLabel: 'HALFTIME',
      };
    }
    if (upperName.includes('END_PERIOD')) {
      const q = period >= 1 && period <= 4 ? `END Q${period}` : 'END OT';
      return {
        gameState: 'live',
        statusBadge: q,
        quarterLabel: q,
      };
    }
    if (period === 1) return { gameState: 'live', statusBadge: 'Q1', quarterLabel: 'Q1' };
    if (period === 2) return { gameState: 'live', statusBadge: 'Q2', quarterLabel: 'Q2' };
    if (period === 3) return { gameState: 'live', statusBadge: 'Q3', quarterLabel: 'Q3' };
    if (period === 4) return { gameState: 'live', statusBadge: 'Q4', quarterLabel: 'Q4' };
    if (period > 4) return { gameState: 'live', statusBadge: 'OT', quarterLabel: 'OT' };
    return { gameState: 'live', statusBadge: 'LIVE', quarterLabel: 'LIVE' };
  }

  return {
    gameState: 'upcoming',
    statusBadge: 'UPCOMING',
    quarterLabel: 'SCHEDULED',
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function normalizeEspnScoreboard(
  raw: any,
  requestedSeasonType?: NflSeasonType,
  requestedWeek?: number
): NflScoreboardResponse {
  const seasonYear: number = raw?.season?.year || new Date().getFullYear();
  const seasonType: NflSeasonType = (raw?.season?.type ||
    requestedSeasonType ||
    2) as NflSeasonType;
  const weekNumber: number = raw?.week?.number || requestedWeek || 1;

  const seasonTypeLabel = SEASON_TYPE_LABELS[seasonType] || 'Regular Season';
  const weekLabel =
    seasonType === 3
      ? POSTSEASON_WEEK_LABELS[weekNumber] || `Postseason Week ${weekNumber}`
      : seasonType === 1
      ? `Preseason Week ${weekNumber}`
      : `Week ${weekNumber}`;

  const rawEvents = Array.isArray(raw?.events) ? raw.events : [];

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const games: NflGame[] = rawEvents.map((evt: any) => {
    const competition = evt?.competitions?.[0] || {};
    const statusObj = competition?.status || evt?.status || {};
    const statusType = statusObj?.type || {};
    const stateStr = String(statusType?.state || 'pre');
    const statusName = String(statusType?.name || 'STATUS_SCHEDULED');
    const period = Number(statusObj?.period || 0);
    const displayClock = String(statusObj?.displayClock || '');

    const { gameState, statusBadge, quarterLabel } = getQuarterBadge(
      statusName,
      stateStr,
      period
    );

    const competitors = Array.isArray(competition?.competitors)
      ? competition.competitors
      : [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const awayRaw = competitors.find((c: any) => c.homeAway === 'away') || competitors[1] || {};
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const homeRaw = competitors.find((c: any) => c.homeAway === 'home') || competitors[0] || {};

    const situation = competition?.situation || null;
    const possessionTeamId = situation?.possession ? String(situation.possession) : null;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const buildTeam = (comp: any, homeAway: 'home' | 'away'): NflTeamInfo => {
      const team = comp?.team || {};
      const teamId = String(team?.id || comp?.id || '');
      const parsedScore =
        stateStr === 'pre' && !comp?.score
          ? null
          : comp?.score !== undefined && comp?.score !== null
          ? Number(comp.score)
          : null;
      const overallRecord =
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        comp?.records?.find((r: any) => r.name === 'overall' || r.type === 'total')?.summary ||
        comp?.records?.[0]?.summary ||
        '';

      return {
        id: teamId,
        name: String(team?.displayName || team?.name || 'TBD'),
        shortName: String(team?.shortDisplayName || team?.name || 'TBD'),
        abbreviation: String(team?.abbreviation || 'NFL'),
        location: String(team?.location || ''),
        logoUrl: String(team?.logo || ''),
        score: Number.isNaN(parsedScore) ? null : parsedScore,
        record: String(overallRecord),
        isWinner: Boolean(comp?.winner),
        homeAway,
        hasPossession: Boolean(
          gameState === 'live' && possessionTeamId && possessionTeamId === teamId
        ),
      };
    };

    const awayTeam = buildTeam(awayRaw, 'away');
    const homeTeam = buildTeam(homeRaw, 'home');

    if (
      gameState === 'final' &&
      awayTeam.score !== null &&
      homeTeam.score !== null &&
      !awayTeam.isWinner &&
      !homeTeam.isWinner
    ) {
      if (awayTeam.score > homeTeam.score) awayTeam.isWinner = true;
      if (homeTeam.score > awayTeam.score) homeTeam.isWinner = true;
    }

    const broadcasts: string[] = [];
    if (Array.isArray(competition?.broadcasts)) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      competition.broadcasts.forEach((b: any) => {
        if (Array.isArray(b?.names)) {
          b.names.forEach((n: string) => {
            if (n && !broadcasts.includes(n)) broadcasts.push(n);
          });
        }
      });
    }
    if (broadcasts.length === 0 && competition?.broadcast) {
      broadcasts.push(String(competition.broadcast));
    }

    const venue = competition?.venue || {};
    const venueCity = venue?.address?.city || '';
    const venueState = venue?.address?.state || '';
    const venueCityState = [venueCity, venueState].filter(Boolean).join(', ');
    const noteText = competition?.notes?.[0]?.headline || '';

    return {
      id: String(evt?.id || `${awayTeam.abbreviation}-${homeTeam.abbreviation}-${evt?.date}`),
      name: String(evt?.name || `${awayTeam.name} at ${homeTeam.name}`),
      shortName: String(evt?.shortName || `${awayTeam.abbreviation} @ ${homeTeam.abbreviation}`),
      kickoffIso: String(competition?.date || evt?.date || new Date().toISOString()),
      state: gameState,
      statusBadge,
      quarterLabel,
      displayClock,
      statusDetail: String(statusType?.shortDetail || statusType?.detail || ''),
      broadcastNetworks: broadcasts,
      venueName: String(venue?.fullName || ''),
      venueCityState,
      situationText: situation?.downDistanceText
        ? String(situation.downDistanceText)
        : situation?.shortDownDistanceText
        ? String(situation.shortDownDistanceText)
        : undefined,
      isRedZone: Boolean(situation?.isRedZone),
      awayTeam,
      homeTeam,
      neutralSite: Boolean(competition?.neutralSite),
      note: noteText ? String(noteText) : undefined,
    };
  });

  // Sort games chronologically by kickoff
  games.sort((a, b) => new Date(a.kickoffIso).getTime() - new Date(b.kickoffIso).getTime());

  const rawByes = Array.isArray(raw?.week?.teamsOnBye) ? raw.week.teamsOnBye : [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const teamsOnBye: NflByeTeam[] = rawByes.map((t: any) => ({
    id: String(t?.id || ''),
    displayName: String(t?.displayName || t?.name || ''),
    abbreviation: String(t?.abbreviation || ''),
    logoUrl: String(t?.logo || ''),
  }));

  const hasLiveGames = games.some((g) => g.state === 'live');

  return {
    provider: 'espn',
    fetchedAtIso: new Date().toISOString(),
    seasonYear,
    seasonType,
    seasonTypeLabel,
    weekNumber,
    weekLabel,
    games,
    teamsOnBye,
    hasLiveGames,
    recommendedPollSeconds: hasLiveGames ? 30 : 180,
  };
}

/**
 * Fetches the NFL Scoreboard via the Cloudflare Pages Function (`/api/nfl-scoreboard`),
 * falling back seamlessly to direct live normalization during local Vite dev.
 */
export async function fetchNflScoreboard(options?: {
  seasonType?: NflSeasonType;
  week?: number;
}): Promise<NflScoreboardResponse> {
  const params = new URLSearchParams();
  if (options?.seasonType) params.set('seasontype', String(options.seasonType));
  if (options?.week) params.set('week', String(options.week));
  const qs = params.toString() ? `?${params.toString()}` : '';

  // 1. Try the server-side Cloudflare Pages Function first
  try {
    const fnRes = await fetch(`/api/nfl-scoreboard${qs}`, {
      headers: { Accept: 'application/json' },
    });
    const contentType = fnRes.headers.get('content-type') || '';
    if (fnRes.ok && contentType.includes('application/json')) {
      const data = (await fnRes.json()) as NflScoreboardResponse;
      if (data && Array.isArray(data.games)) {
        return data;
      }
    }
  } catch {
    // Proceed to direct live fallback (e.g., local vite dev)
  }

  // 2. Fallback to live ESPN NFL Scoreboard feed
  const directRes = await fetch(
    `https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard${qs}`,
    {
      headers: { Accept: 'application/json' },
    }
  );

  if (!directRes.ok) {
    throw new Error(`Unable to load live NFL schedule (HTTP ${directRes.status}).`);
  }

  const rawJson = await directRes.json();
  return normalizeEspnScoreboard(rawJson, options?.seasonType, options?.week);
}

/**
 * Formats a UTC ISO kickoff timestamp into St. Louis Central Time (America/Chicago)
 * date heading, e.g. "SUNDAY, NOVEMBER 15, 2026".
 */
export function formatCentralDateHeading(isoString: string): string {
  try {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chicago',
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
      .format(date)
      .toUpperCase();
  } catch {
    return 'GAME DAY';
  }
}

/**
 * Formats a UTC ISO kickoff timestamp into St. Louis Central Time (America/Chicago)
 * kickoff time, e.g. "12:00 PM CT" or "7:15 PM CT".
 */
export function formatCentralKickoffTime(isoString: string): string {
  try {
    const date = new Date(isoString);
    const timeStr = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chicago',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(date);
    return `${timeStr} CT`;
  } catch {
    return 'TBD CT';
  }
}

/**
 * Formats a short Central Time date + time string, e.g. "Sun, Nov 15 • 12:00 PM CT".
 */
export function formatCentralShortDateTime(isoString: string): string {
  try {
    const date = new Date(isoString);
    const dayStr = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chicago',
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    }).format(date);
    return `${dayStr} • ${formatCentralKickoffTime(isoString)}`;
  } catch {
    return 'TBD';
  }
}

/**
 * Computes a human-friendly countdown until kickoff (e.g., "Kickoff in 2h 14m" or "Kickoff in 3d 5h").
 */
export function getKickoffCountdown(isoString: string, nowMs: number = Date.now()): string | null {
  const targetMs = new Date(isoString).getTime();
  if (Number.isNaN(targetMs)) return null;
  const diffMs = targetMs - nowMs;
  if (diffMs <= 0) return 'Kickoff Moments Away';

  const totalMinutes = Math.floor(diffMs / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  if (days > 0) {
    return `In ${days}d ${hours}h`;
  }
  if (hours > 0) {
    return `In ${hours}h ${minutes}m`;
  }
  return `In ${ Math.max(1, minutes)}m`;
}

/**
 * Groups an array of NFL games by their St. Louis Central Time calendar date.
 */
export function groupGamesByCentralDate(
  games: NflGame[]
): Array<{ dateHeading: string; games: NflGame[] }> {
  const map = new Map<string, NflGame[]>();

  games.forEach((game) => {
    const heading = formatCentralDateHeading(game.kickoffIso);
    const existing = map.get(heading) || [];
    existing.push(game);
    map.set(heading, existing);
  });

  return Array.from(map.entries()).map(([dateHeading, groupedGames]) => ({
    dateHeading,
    games: groupedGames,
  }));
}
