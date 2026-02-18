import { CalendarGrid } from './CalendarGrid';
import { TimezoneSelect } from './TimezoneSelect';
import { PresetList } from './PresetList';
import { SelectionDisplay } from './SelectionDisplay';
import { useDateRangePicker } from '../hooks/useDateRangePicker';
import { COMMON_TIMEZONES } from '../utils/timezone';
import { getPresets } from '../utils/presets';
import type { DateConstraints, PresetRange } from '../types';

interface DateTimeRangePickerProps {
  constraints?: DateConstraints;
  onRangeChange?: (start: Date | null, end: Date | null) => void;
}

export function DateTimeRangePicker({
  constraints,
  onRangeChange,
}: DateTimeRangePickerProps) {
  const { state, selectDate, setTimezone, setCurrentMonth, reset } = useDateRangePicker(
    COMMON_TIMEZONES[0],
    constraints
  );

  const presets = getPresets();

  const handleDateSelect = (date: Date) => {
    const result = selectDate(date);
    if (result.success && onRangeChange) {
      onRangeChange(state.selection.start, state.selection.end);
    }
  };

  const handlePresetSelect = (preset: PresetRange) => {
    const range = preset.getValue();
    if (range.start) selectDate(range.start);
    if (range.end) selectDate(range.end);
    if (onRangeChange) {
      onRangeChange(range.start, range.end);
    }
  };

  const handlePrevMonth = () => {
    const prev = new Date(state.currentMonth);
    prev.setMonth(prev.getMonth() - 1);
    setCurrentMonth(prev);
  };

  const handleNextMonth = () => {
    const next = new Date(state.currentMonth);
    next.setMonth(next.getMonth() + 1);
    setCurrentMonth(next);
  };

  return (
    <div className="w-full max-w-4xl bg-white border border-neutral-300 rounded-lg shadow-lg p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={handlePrevMonth}
              aria-label="Previous month"
              className="p-2 rounded hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              ←
            </button>
            <h2 className="text-lg font-semibold">
              {state.currentMonth.toLocaleDateString('en-US', {
                month: 'long',
                year: 'numeric',
              })}
            </h2>
            <button
              onClick={handleNextMonth}
              aria-label="Next month"
              className="p-2 rounded hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              →
            </button>
          </div>

          <CalendarGrid
            currentMonth={state.currentMonth}
            selection={state.selection}
            onDateSelect={handleDateSelect}
            constraints={constraints}
          />

          <TimezoneSelect
            value={state.timezone}
            timezones={COMMON_TIMEZONES}
            onChange={setTimezone}
          />
        </div>

        <div className="space-y-4">
          <SelectionDisplay selection={state.selection} timezone={state.timezone.label} />
          
          <PresetList presets={presets} onSelect={handlePresetSelect} />

          <button
            onClick={reset}
            className="w-full px-4 py-2 bg-neutral-200 text-neutral-700 rounded-md hover:bg-neutral-300 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
          >
            Clear Selection
          </button>
        </div>
      </div>
    </div>
  );
}
