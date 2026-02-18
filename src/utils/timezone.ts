import type { TimeZoneInfo } from '../types';

export function getTimezoneOffset(date: Date, timezoneId: string): number {
  const utcDate = new Date(date.toLocaleString('en-US', { timeZone: 'UTC' }));
  const tzDate = new Date(date.toLocaleString('en-US', { timeZone: timezoneId }));
  return (utcDate.getTime() - tzDate.getTime()) / (1000 * 60);
}

export function convertDateToTimezone(
  date: Date,
  fromTimezone: string,
  toTimezone: string
): Date {
  const fromOffset = getTimezoneOffset(date, fromTimezone);
  const toOffset = getTimezoneOffset(date, toTimezone);
  const diff = toOffset - fromOffset;
  
  return new Date(date.getTime() - diff * 60 * 1000);
}

export function isDSTTransition(date: Date, timezoneId: string): boolean {
  const prevDay = new Date(date);
  prevDay.setDate(prevDay.getDate() - 1);
  
  const currentOffset = getTimezoneOffset(date, timezoneId);
  const prevOffset = getTimezoneOffset(prevDay, timezoneId);
  
  return currentOffset !== prevOffset;
}

export const COMMON_TIMEZONES: TimeZoneInfo[] = [
  { id: 'America/New_York', offset: -5, label: 'Eastern Time (ET)' },
  { id: 'America/Chicago', offset: -6, label: 'Central Time (CT)' },
  { id: 'America/Denver', offset: -7, label: 'Mountain Time (MT)' },
  { id: 'America/Los_Angeles', offset: -8, label: 'Pacific Time (PT)' },
  { id: 'UTC', offset: 0, label: 'UTC' },
  { id: 'Europe/London', offset: 0, label: 'London (GMT)' },
  { id: 'Europe/Paris', offset: 1, label: 'Paris (CET)' },
  { id: 'Asia/Tokyo', offset: 9, label: 'Tokyo (JST)' },
  { id: 'Australia/Sydney', offset: 10, label: 'Sydney (AEDT)' },
];
