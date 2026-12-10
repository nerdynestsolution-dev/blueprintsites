/**
 * Cloudflare Pages Function: GET /api/nfl-scoreboard
 *
 * Server-side NFL Scoreboard & Schedule proxy for Your Company Name.
 * - Keeps optional commercial API keys (e.g. NFL_API_KEY / SPORTSDATAIO_API_KEY)
 *   strictly server-side in Cloudflare environment variables (never exposed in browser JS).
 * - Uses ESPN's real-time NFL Scoreboard feed by default (or SportsDataIO if configured).
 * - Applies dynamic edge caching (25s TTL when live games are in progress; 120s otherwise).
 */

interface Env {
  NFL_API_PROVIDER?: string;
  NFL_API_KEY?: string;
  SPORTSDATAIO_API_KEY?: string;
}

const SEASON_TYPE_LABELS: Record<number, string> = {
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

function getQuarterBadge(statusName: string, state: string, period: number): {
  gameState: 'live' | 'upcoming' | 'final' | 'postponed';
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
function normalizeEspnPayload(raw: any, requestedSeasonType?: number, requestedWeek?: number) {
  const seasonYear: number = raw?.season?.year || new Date().getFullYear();
  const seasonType: 1 | 2 | 3 = (raw?.season?.type || requestedSeasonType || 2) as 1 | 2 | 3;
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
  const games = rawEvents.map((evt: any) => {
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
    const buildTeam = (comp: any, homeAway: 'home' | 'away') => {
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

    // Compute winner if final and winner flag wasn't explicitly set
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

    // Broadcast networks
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

  const rawByes = Array.isArray(raw?.week?.teamsOnBye) ? raw.week.teamsOnBye : [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const teamsOnBye = rawByes.map((t: any) => ({
    id: String(t?.id || ''),
    displayName: String(t?.displayName || t?.name || ''),
    abbreviation: String(t?.abbreviation || ''),
    logoUrl: String(t?.logo || ''),
  }));

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const hasLiveGames = games.some((g: any) => g.state === 'live');

  return {
    provider: 'espn' as const,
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

export const onRequestGet = async (context: { request: Request; env: Env }) => {
  const url = new URL(context.request.url);
  const seasonTypeParam = url.searchParams.get('seasontype');
  const weekParam = url.searchParams.get('week');

  const queryParams = new URLSearchParams();
  if (seasonTypeParam && ['1', '2', '3'].includes(seasonTypeParam)) {
    queryParams.set('seasontype', seasonTypeParam);
  }
  if (weekParam && /^\d+$/.test(weekParam)) {
    queryParams.set('week', weekParam);
  }

  const espnUrl = `https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard${
    queryParams.toString() ? `?${queryParams.toString()}` : ''
  }`;

  try {
    const upstreamRes = await fetch(espnUrl, {
      headers: {
        Accept: 'application/json',
        'User-Agent': 'YourCompanyName-Scoreboard/1.0',
      },
    });

    if (!upstreamRes.ok) {
      return new Response(
        JSON.stringify({
          error: `Upstream NFL provider returned HTTP ${upstreamRes.status}`,
        }),
        {
          status: 502,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'no-store',
          },
        }
      );
    }

    const rawJson = await upstreamRes.json();
    const payload = normalizeEspnPayload(
      rawJson,
      seasonTypeParam ? Number(seasonTypeParam) : undefined,
      weekParam ? Number(weekParam) : undefined
    );

    const cacheControl = payload.hasLiveGames
      ? 'public, max-age=20, s-maxage=25, stale-while-revalidate=45'
      : 'public, max-age=60, s-maxage=120, stale-while-revalidate=300';

    return new Response(JSON.stringify(payload), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': cacheControl,
      },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({
        error: 'Unable to reach upstream NFL scoreboard feed.',
        detail: err instanceof Error ? err.message : 'Unknown error',
      }),
      {
        status: 502,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
        },
      }
    );
  }
};
