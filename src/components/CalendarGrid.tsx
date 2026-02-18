import { getDaysInMonth, getFirstDayOfMonth, isSameDay, isDateInRange } from '../utils/date';
import { useCalendarKeyboard } from '../hooks/useCalendarKeyboard';
import type { DateRange, DateConstraints } from '../types';
import { validateDate } from '../utils/validation';

interface CalendarGridProps {
  currentMonth: Date;
  selection: DateRange;
  onDateSelect: (date: Date) => void;
  constraints?: DateConstraints;
}

export function CalendarGrid({
  currentMonth,
  selection,
  onDateSelect,
  constraints,
}: CalendarGridProps) {
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const rows = Math.ceil((daysInMonth + firstDay) / 7);

  const handleDateSelect = (row: number, col: number) => {
    const dayIndex = row * 7 + col - firstDay;
    if (dayIndex >= 0 && dayIndex < daysInMonth) {
      const date = new Date(year, month, dayIndex + 1);
      onDateSelect(date);
    }
  };

  const { focusedCell, gridRef, handleKeyDown } = useCalendarKeyboard(
    { rows, cols: 7 },
    handleDateSelect
  );

  const getCellDate = (row: number, col: number): Date | null => {
    const dayIndex = row * 7 + col - firstDay;
    if (dayIndex >= 0 && dayIndex < daysInMonth) {
      return new Date(year, month, dayIndex + 1);
    }
    return null;
  };

  const getCellState = (date: Date | null) => {
    if (!date) return { isEmpty: true, isDisabled: false, isSelected: false, isInRange: false };

    const validation = validateDate(date, constraints);
    const isDisabled = !validation.valid;
    const isStart = selection.start && isSameDay(date, selection.start);
    const isEnd = selection.end && isSameDay(date, selection.end);
    const isInRange = isDateInRange(date, selection.start, selection.end);

    return {
      isEmpty: false,
      isDisabled,
      isSelected: isStart || isEnd,
      isInRange,
      isStart,
      isEnd,
    };
  };

  return (
    <div
      ref={gridRef}
      role="grid"
      aria-label={`Calendar for ${currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`}
      onKeyDown={handleKeyDown}
      className="w-full"
    >
      <div role="row" className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day) => (
          <div
            key={day}
            role="columnheader"
            className="text-center text-sm font-medium text-neutral-600 p-2"
          >
            {day}
          </div>
        ))}
      </div>

      {Array.from({ length: rows }, (_, rowIndex) => (
        <div key={rowIndex} role="row" className="grid grid-cols-7 gap-1">
          {Array.from({ length: 7 }, (_, colIndex) => {
            const date = getCellDate(rowIndex, colIndex);
            const state = getCellState(date);
            const isFocused = focusedCell.row === rowIndex && focusedCell.col === colIndex;

            return (
              <button
                key={colIndex}
                role="gridcell"
                data-row={rowIndex}
                data-col={colIndex}
                tabIndex={isFocused ? 0 : -1}
                disabled={state.isEmpty || state.isDisabled}
                onClick={() => date && onDateSelect(date)}
                aria-label={date ? date.toLocaleDateString() : undefined}
                aria-selected={state.isSelected || undefined}
                aria-disabled={state.isDisabled || undefined}
                className={`
                  p-2 text-sm rounded-md transition-colors relative
                  ${state.isEmpty ? 'invisible' : ''}
                  ${state.isDisabled ? 'text-neutral-300 cursor-not-allowed' : 'text-neutral-900'}
                  ${state.isSelected ? 'bg-primary-600 text-white font-semibold' : ''}
                  ${state.isInRange && !state.isSelected ? 'bg-primary-100' : ''}
                  ${!state.isDisabled && !state.isSelected ? 'hover:bg-neutral-100' : ''}
                  ${isFocused ? 'ring-2 ring-primary-500 ring-offset-1' : ''}
                `}
              >
                {date?.getDate()}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
