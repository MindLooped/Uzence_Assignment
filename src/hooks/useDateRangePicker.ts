import { useState, useCallback } from 'react';
import type { TimeZoneInfo, DateConstraints, PickerState } from '../types';
import { COMMON_TIMEZONES } from '../utils/timezone';
import { validateDate, isDurationValid } from '../utils/validation';

export function useDateRangePicker(
  initialTimezone?: TimeZoneInfo,
  constraints?: DateConstraints
) {
  const [state, setState] = useState<PickerState>({
    selection: { start: null, end: null },
    timezone: initialTimezone ?? COMMON_TIMEZONES[0]!,
    selectionState: 'none',
    currentMonth: new Date(),
  });

  const selectDate = useCallback(
    (date: Date) => {
      const validation = validateDate(date, constraints);
      
      if (!validation.valid) {
        return { success: false, error: validation.error };
      }

      setState((prev) => {
        if (prev.selectionState === 'none' || prev.selectionState === 'complete') {
          return {
            ...prev,
            selection: { start: date, end: null },
            selectionState: 'start-selected',
          };
        }

        if (prev.selectionState === 'start-selected' && prev.selection.start) {
          const start = prev.selection.start < date ? prev.selection.start : date;
          const end = prev.selection.start < date ? date : prev.selection.start;

          if (!isDurationValid(start, end, constraints)) {
            return prev;
          }

          return {
            ...prev,
            selection: { start, end },
            selectionState: 'complete',
          };
        }

        return prev;
      });

      return { success: true };
    },
    [constraints]
  );

  const setTimezone = useCallback((timezone: TimeZoneInfo) => {
    setState((prev) => ({ ...prev, timezone }));
  }, []);

  const setCurrentMonth = useCallback((month: Date) => {
    setState((prev) => ({ ...prev, currentMonth: month }));
  }, []);

  const reset = useCallback(() => {
    setState((prev) => ({
      ...prev,
      selection: { start: null, end: null },
      selectionState: 'none',
    }));
  }, []);

  return {
    state,
    selectDate,
    setTimezone,
    setCurrentMonth,
    reset,
  };
}
