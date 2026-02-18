import type { PresetRange } from '../types';

interface PresetListProps {
  presets: PresetRange[];
  onSelect: (preset: PresetRange) => void;
}

export function PresetList({ presets, onSelect }: PresetListProps) {
  return (
    <div className="space-y-1">
      <div className="text-sm font-medium text-neutral-700 mb-2">Quick Presets</div>
      {presets.map((preset) => (
        <button
          key={preset.label}
          onClick={() => onSelect(preset)}
          className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
        >
          {preset.label}
        </button>
      ))}
    </div>
  );
}
