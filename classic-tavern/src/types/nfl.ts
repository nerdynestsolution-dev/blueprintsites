export type NflSeasonType = 1 | 2 | 3; // 1 = Preseason, 2 = Regular Season, 3 = Postseason

export type NflGameState = 'live' | 'upcoming' | 'final' | 'postponed';

export interface NflTeamInfo {
  id: string;
  name: string;
  shortName: string;
  abbreviation: string;
  location: string;
  logoUrl: string;
  score: number | null;
  record: string;
  isWinner: boolean;
  homeAway: 'home' | 'away';
  hasPossession?: boolean;
}

export interface NflGame {
  id: string;
  name: string;
  shortName: string;
  kickoffIso: string; // UTC ISO string from API
  state: NflGameState;
  statusBadge: string; // 'LIVE' | 'Q1' | 'Q2' | 'HALFTIME' | 'Q3' | 'Q4' | 'OT' | 'FINAL' | 'POSTPONED' | 'SCHEDULED'
  quarterLabel: string; // e.g. 'Q1', 'Q2', 'HALFTIME', 'Q3', 'Q4', 'OT', 'FINAL'
  displayClock: string; // e.g. '12:45'
  statusDetail: string; // e.g. '8:42 - 3rd' or 'Final/OT'
  broadcastNetworks: string[]; // e.g. ['CBS', 'Paramount+']
  venueName: string;
  venueCityState: string;
  situationText?: string; // e.g. '1st & 10 at KC 42'
  isRedZone?: boolean;
  awayTeam: NflTeamInfo;
  homeTeam: NflTeamInfo;
  neutralSite?: boolean;
  note?: string; // e.g. 'Wild Card Round' or 'Super Bowl'
}

export interface NflByeTeam {
  id: string;
  displayName: string;
  abbreviation: string;
  logoUrl: string;
}

export interface NflWeekOption {
  seasonType: NflSeasonType;
  weekNumber: number;
  label: string;
  detailLabel: string;
}

export interface NflScoreboardResponse {
  provider: 'espn' | 'sportsdataio';
  fetchedAtIso: string;
  seasonYear: number;
  seasonType: NflSeasonType;
  seasonTypeLabel: string;
  weekNumber: number;
  weekLabel: string;
  games: NflGame[];
  teamsOnBye: NflByeTeam[];
  hasLiveGames: boolean;
  recommendedPollSeconds: number;
}
