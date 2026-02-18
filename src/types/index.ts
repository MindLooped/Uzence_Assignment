export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface TimeZoneInfo {
  id: string;
  offset: number;
  label: string;
}

export interface DateConstraints {
  minDate?: Date;
  maxDate?: Date;
  blackoutDates?: Date[];
  minDuration?: number;
  maxDuration?: number;
}

export interface PresetRange {
  label: string;
  getValue: () => DateRange;
}

export type SelectionState = 'none' | 'start-selected' | 'complete';

export interface PickerState {
  selection: DateRange;
  timezone: TimeZoneInfo;
  selectionState: SelectionState;
  currentMonth: Date;
}
