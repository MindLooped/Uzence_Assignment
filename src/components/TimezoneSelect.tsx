import type { TimeZoneInfo } from '../types';

interface TimezoneSelectProps {
  value: TimeZoneInfo;
  timezones: TimeZoneInfo[];
  onChange: (timezone: TimeZoneInfo) => void;
}

export function TimezoneSelect({ value, timezones, onChange }: TimezoneSelectProps) {
  return (
    <div className="w-full">
      <label htmlFor="timezone-select" className="block text-sm font-medium text-neutral-700 mb-1">
        Timezone
      </label>
      <select
        id="timezone-select"
        value={value.id}
        onChange={(e) => {
          const selected = timezones.find((tz) => tz.id === e.target.value);
          if (selected) {
            onChange(selected);
          }
        }}
        className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
      >
        {timezones.map((tz) => (
          <option key={tz.id} value={tz.id}>
            {tz.label}
          </option>
        ))}
      </select>
    </div>
  );
}
