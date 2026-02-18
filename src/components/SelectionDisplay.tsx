import { formatDateTime } from '../utils/date';
import type { DateRange } from '../types';

interface SelectionDisplayProps {
  selection: DateRange;
  timezone: string;
}

export function SelectionDisplay({ selection, timezone }: SelectionDisplayProps) {
  if (!selection.start && !selection.end) {
    return (
      <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-md">
        <p className="text-sm text-neutral-500">No dates selected</p>
      </div>
    );
  }

  return (
    <div className="p-4 bg-primary-50 border border-primary-200 rounded-md space-y-2">
      <div className="text-sm font-medium text-neutral-700">Selected Range</div>
      {selection.start && (
        <div>
          <span className="text-xs text-neutral-600">Start: </span>
          <span className="text-sm font-medium">{formatDateTime(selection.start)}</span>
        </div>
      )}
      {selection.end && (
        <div>
          <span className="text-xs text-neutral-600">End: </span>
          <span className="text-sm font-medium">{formatDateTime(selection.end)}</span>
        </div>
      )}
      <div className="text-xs text-neutral-500">Timezone: {timezone}</div>
    </div>
  );
}
