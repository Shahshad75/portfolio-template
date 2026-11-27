import { SUNDAY_STATUS, SUNDAYS_TO_SHOW, SundayStatus } from '../data/bookingData';

export interface SundaySlot {
  /** "YYYY-MM-DD" in local time */
  iso: string;
  date: Date;
  status: SundayStatus;
}

const pad = (n: number) => String(n).padStart(2, '0');
const toIso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** Upcoming Sundays starting today (if today is Sunday) or the next one. */
export function getUpcomingSundays(count = SUNDAYS_TO_SHOW, from = new Date()): SundaySlot[] {
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  start.setDate(start.getDate() + ((7 - start.getDay()) % 7));
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(start);
    date.setDate(start.getDate() + i * 7);
    const iso = toIso(date);
    return { iso, date, status: SUNDAY_STATUS[iso] ?? 'available' };
  });
}

export const formatSunday = (d: Date) =>
  d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export const formatSundayShort = (d: Date) =>
  d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

/** Whole days from today until the given date. */
export function daysUntil(d: Date, from = new Date()) {
  const today = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  return Math.round((d.getTime() - today.getTime()) / 86_400_000);
}
