import { BarEvent, BusinessSettingsMap, Special } from '../types/database';

export interface OpenStatusResult {
  isOpen: boolean;
  statusLabel: string;
  detailText: string;
  currentDayName: string;
  todayHoursString: string;
}

const DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

const DAY_SETTING_KEYS: Record<(typeof DAY_NAMES)[number], keyof BusinessSettingsMap> = {
  Sunday: 'hours_sunday',
  Monday: 'hours_monday',
  Tuesday: 'hours_tuesday',
  Wednesday: 'hours_wednesday',
  Thursday: 'hours_thursday',
  Friday: 'hours_friday',
  Saturday: 'hours_saturday',
};

function parseTimePartToMinutes(timeStr: string): number | null {
  const cleaned = timeStr.trim().toUpperCase();
  const match = cleaned.match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/);
  if (!match) return null;
  let hours = parseInt(match[1], 10);
  const minutes = match[2] ? parseInt(match[2], 10) : 0;
  const period = match[3];
  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

function parseHoursRange(rangeStr: string): { openMin: number; closeMin: number; closesAfterMidnight: boolean } | null {
  const parts = rangeStr.split(/[–-]/);
  if (parts.length !== 2) return null;
  const openMin = parseTimePartToMinutes(parts[0]);
  const closeMin = parseTimePartToMinutes(parts[1]);
  if (openMin === null || closeMin === null) return null;
  const closesAfterMidnight = closeMin <= openMin;
  return { openMin, closeMin, closesAfterMidnight };
}

/**
 * Computes whether Your Company Name is currently OPEN or CLOSED
 * in St. Louis time (America/Chicago), accurately handling after-midnight
 * closing times such as 11:00 AM – 1:30 AM.
 */
export function getStLouisOpenStatus(
  settings: BusinessSettingsMap,
  referenceDate: Date = new Date()
): OpenStatusResult {
  // Format in America/Chicago timezone
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago',
    weekday: 'long',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  });

  const parts = formatter.formatToParts(referenceDate);
  const weekday = (parts.find((p) => p.type === 'weekday')?.value || 'Monday') as (typeof DAY_NAMES)[number];
  const hourStr = parts.find((p) => p.type === 'hour')?.value || '12';
  const minuteStr = parts.find((p) => p.type === 'minute')?.value || '0';

  let hour = parseInt(hourStr, 10);
  if (hour === 24) hour = 0;
  const minute = parseInt(minuteStr, 10);
  const nowMinutes = hour * 60 + minute;

  const dayIndex = DAY_NAMES.indexOf(weekday);
  const prevDayIndex = (dayIndex + 6) % 7;
  const prevDayName = DAY_NAMES[prevDayIndex];

  const todayHoursString = String(settings[DAY_SETTING_KEYS[weekday]] || '11:00 AM – 1:30 AM');
  const prevDayHoursString = String(settings[DAY_SETTING_KEYS[prevDayName]] || '11:00 AM – 1:30 AM');

  // 1. Check if we are in the after-midnight tail of yesterday's shift (e.g., 12:00 AM – 1:30 AM)
  const prevRange = parseHoursRange(prevDayHoursString);
  if (prevRange && prevRange.closesAfterMidnight && nowMinutes < prevRange.closeMin) {
    return {
      isOpen: true,
      statusLabel: 'OPEN LATE NOW',
      detailText: `Open until ${prevDayHoursString.split(/[–-]/)[1]?.trim() || '1:30 AM'} (${prevDayName} late-night shift)`,
      currentDayName: weekday,
      todayHoursString,
    };
  }

  // 2. Check today's shift
  const todayRange = parseHoursRange(todayHoursString);
  if (todayRange) {
    if (todayRange.closesAfterMidnight) {
      if (nowMinutes >= todayRange.openMin) {
        return {
          isOpen: true,
          statusLabel: 'OPEN NOW',
          detailText: `Today's hours: ${todayHoursString} (past midnight)`,
          currentDayName: weekday,
          todayHoursString,
        };
      }
    } else {
      if (nowMinutes >= todayRange.openMin && nowMinutes < todayRange.closeMin) {
        return {
          isOpen: true,
          statusLabel: 'OPEN NOW',
          detailText: `Today's hours: ${todayHoursString}`,
          currentDayName: weekday,
          todayHoursString,
        };
      }
    }
  }

  const openTimeLabel = todayHoursString.split(/[–-]/)[0]?.trim() || '11:00 AM';
  return {
    isOpen: false,
    statusLabel: 'CURRENTLY CLOSED',
    detailText: `Opens at ${openTimeLabel} (${todayHoursString})`,
    currentDayName: weekday,
    todayHoursString,
  };
}

/**
 * Returns today's date string in YYYY-MM-DD in America/Chicago time.
 */
export function getStLouisTodayIso(referenceDate: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Chicago',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(referenceDate);
  const year = parts.find((p) => p.type === 'year')?.value;
  const month = parts.find((p) => p.type === 'month')?.value;
  const day = parts.find((p) => p.type === 'day')?.value;
  return `${year}-${month}-${day}`;
}

/**
 * Checks if a special is active and not expired for public display.
 */
export function isSpecialCurrentlyActive(
  special: Special,
  todayIso: string = getStLouisTodayIso()
): boolean {
  if (!special.is_published) return false;
  if (special.end_date && special.end_date < todayIso) {
    return false; // Expired
  }
  return true;
}

export function isSpecialExpired(
  special: Special,
  todayIso: string = getStLouisTodayIso()
): boolean {
  return Boolean(special.end_date && special.end_date < todayIso);
}

/**
 * Splits published events into chronologically sorted upcoming and past events.
 */
export function partitionPublishedEvents(
  events: BarEvent[],
  todayIso: string = getStLouisTodayIso()
): { upcoming: BarEvent[]; past: BarEvent[] } {
  const published = events.filter((e) => e.is_published);
  const upcoming = published
    .filter((e) => e.event_date >= todayIso)
    .sort((a, b) => a.event_date.localeCompare(b.event_date));
  const past = published
    .filter((e) => e.event_date < todayIso)
    .sort((a, b) => b.event_date.localeCompare(a.event_date));
  return { upcoming, past };
}
