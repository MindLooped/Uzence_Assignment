import type { DateConstraints } from '../types';

export function isDateInRange(
  date: Date,
  minDate?: Date,
  maxDate?: Date
): boolean {
  if (minDate && date < minDate) return false;
  if (maxDate && date > maxDate) return false;
  return true;
}

export function isDateBlackedOut(date: Date, blackoutDates?: Date[]): boolean {
  if (!blackoutDates) return false;
  
  return blackoutDates.some(
    (blackout) =>
      blackout.getFullYear() === date.getFullYear() &&
      blackout.getMonth() === date.getMonth() &&
      blackout.getDate() === date.getDate()
  );
}

export function isDurationValid(
  start: Date,
  end: Date,
  constraints?: DateConstraints
): boolean {
  const duration = Math.abs(end.getTime() - start.getTime());
  const durationInMs = duration;
  
  if (constraints?.minDuration && durationInMs < constraints.minDuration) {
    return false;
  }
  
  if (constraints?.maxDuration && durationInMs > constraints.maxDuration) {
    return false;
  }
  
  return true;
}

export function validateDate(
  date: Date,
  constraints?: DateConstraints
): { valid: boolean; error?: string } {
  if (!isDateInRange(date, constraints?.minDate, constraints?.maxDate)) {
    return {
      valid: false,
      error: 'Date is outside allowed range',
    };
  }
  
  if (isDateBlackedOut(date, constraints?.blackoutDates)) {
    return {
      valid: false,
      error: 'Date is not available',
    };
  }
  
  return { valid: true };
}
