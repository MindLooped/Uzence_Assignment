# DateTime Range Picker

A fully accessible, timezone-aware date and time range picker built from scratch with React, TypeScript, and Tailwind CSS.

## 🎯 Features

- ✅ **Timezone-aware**: Proper DST handling without silent coercion
- ✅ **Fully Accessible**: WCAG 2.1 AA compliant with complete keyboard navigation
- ✅ **Constraint System**: Min/max dates, blackout dates, duration limits
- ✅ **Smart Presets**: Relative and absolute date ranges with deterministic rounding
- ✅ **Zero Dependencies**: No date libraries, no component libraries
- ✅ **TypeScript Strict Mode**: Full type safety with strict null checks

## 🚀 Tech Stack

- **React 18** with TypeScript (strict mode)
- **Vite** for fast development
- **Tailwind CSS** with design tokens
- **Storybook** for component documentation
- **Testing Library** + Vitest for testing
- **axe-core** for accessibility validation

## 📦 Installation

```bash
npm install
```

## 🛠️ Development

```bash
# Start dev server
npm run dev

# Start Storybook
npm run storybook

# Run tests
npm test

# Run linter
npm run lint

# Format code
npm run format
```

## 🎨 Building for Production

```bash
# Build app
npm run build

# Build Storybook
npm run build-storybook
```

## 📖 Component API

### DateTimeRangePicker

Main component for selecting date and time ranges.

#### Props

| Prop | Type | Description |
|------|------|-------------|
| `constraints` | `DateConstraints` | Optional constraints for date selection |
| `onRangeChange` | `(start: Date \| null, end: Date \| null) => void` | Callback when range changes |

#### DateConstraints

```typescript
interface DateConstraints {
  minDate?: Date;           // Earliest selectable date
  maxDate?: Date;           // Latest selectable date
  blackoutDates?: Date[];   // Array of unavailable dates
  minDuration?: number;     // Minimum range duration in ms
  maxDuration?: number;     // Maximum range duration in ms
}
```

### Usage Example

```tsx
import { DateTimeRangePicker } from './components/DateTimeRangePicker';

function App() {
  const handleRangeChange = (start: Date | null, end: Date | null) => {
    console.log('Range selected:', { start, end });
  };

  return (
    <DateTimeRangePicker
      constraints={{
        minDate: new Date(2026, 0, 1),
        maxDate: new Date(2026, 11, 31),
        minDuration: 2 * 24 * 60 * 60 * 1000, // 2 days
      }}
      onRangeChange={handleRangeChange}
    />
  );
}
```

## ⌨️ Keyboard Navigation

- **Arrow Keys**: Navigate calendar grid
- **Home/End**: Jump to start/end of row
- **Enter/Space**: Select focused date
- **Tab**: Move between components
- **Shift + Tab**: Move backwards

## ♿ Accessibility

- Full ARIA grid implementation
- Semantic HTML structure
- Keyboard-only operation support
- Screen reader announcements
- High contrast mode support
- Focus management
- Clear visual indicators

## 🧪 Testing

Run the test suite:

```bash
npm test
```

Tests cover:
- Keyboard interactions
- Accessibility (axe-core)
- Date selection logic
- Constraint validation
- Timezone handling
- DST transitions

## 📚 Storybook

View all component variants and edge cases:

```bash
npm run storybook
```

Stories include:
- Default behavior
- Min/max constraints
- Blackout dates
- Duration limits
- DST transitions
- Keyboard navigation
- Screen reader testing
- High contrast mode

## 🌍 Timezone Support

Built-in support for major timezones:
- Eastern Time (ET)
- Central Time (CT)
- Mountain Time (MT)
- Pacific Time (PT)
- UTC
- London (GMT)
- Paris (CET)
- Tokyo (JST)
- Sydney (AEDT)

### DST Handling

The picker correctly handles Daylight Saving Time transitions:
- Selected instants are preserved during timezone changes
- No silent coercion of invalid times
- Explicit validation feedback for DST gaps

## 🎨 Design Tokens

Customizable via CSS variables in `src/index.css`:

```css
:root {
  /* Colors */
  --color-primary-500: #3b82f6;
  --color-neutral-700: #374151;
  
  /* Spacing */
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  
  /* Border Radius */
  --radius-md: 0.375rem;
}
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── CalendarGrid.tsx
│   ├── DateTimeRangePicker.tsx
│   ├── PresetList.tsx
│   ├── SelectionDisplay.tsx
│   └── TimezoneSelect.tsx
├── hooks/              # Custom React hooks
│   ├── useCalendarKeyboard.ts
│   └── useDateRangePicker.ts
├── utils/              # Utility functions
│   ├── date.ts
│   ├── presets.ts
│   ├── timezone.ts
│   └── validation.ts
├── types/              # TypeScript types
│   └── index.ts
└── test/               # Test files
    ├── setup.ts
    └── DateTimeRangePicker.test.tsx
```

## 🚫 What's NOT Included

Following assignment constraints, this project does NOT use:
- Material UI, Chakra, Radix, or any component library
- date-fns, moment, day.js, or any date library
- Floating UI, Popper, or positioning libraries
- Pre-built calendar components
- AI-generated boilerplate code

## 🔒 TypeScript Configuration

Strict mode enabled with:
- `noImplicitAny`: true
- `strictNullChecks`: true
- `noUncheckedIndexedAccess`: true
- All other strict flags enabled

## 📄 License

MIT

## 👥 Author

Created for Uzence internship assignment.

## 🤝 Contributing

This is an assignment project, but suggestions are welcome!

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
