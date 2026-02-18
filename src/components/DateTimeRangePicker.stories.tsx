import type { Meta, StoryObj } from '@storybook/react';
import { DateTimeRangePicker } from './DateTimeRangePicker';

const meta = {
  title: 'Components/DateTimeRangePicker',
  component: DateTimeRangePicker,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DateTimeRangePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const WithMinMaxConstraints: Story = {
  args: {
    constraints: {
      minDate: new Date(2026, 1, 1),
      maxDate: new Date(2026, 11, 31),
    },
  },
};

export const WithBlackoutDates: Story = {
  args: {
    constraints: {
      blackoutDates: [
        new Date(2026, 1, 14),
        new Date(2026, 1, 15),
        new Date(2026, 1, 16),
        new Date(2026, 1, 21),
        new Date(2026, 1, 22),
      ],
    },
  },
};

export const WithDurationConstraints: Story = {
  args: {
    constraints: {
      minDuration: 2 * 24 * 60 * 60 * 1000,
      maxDuration: 7 * 24 * 60 * 60 * 1000,
    },
  },
};

export const DSTTransition: Story = {
  args: {
    constraints: {
      minDate: new Date(2026, 2, 1),
      maxDate: new Date(2026, 2, 31),
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'Test DST transition (US: March 8, 2026). Selected dates should maintain their exact instant across timezone changes.',
      },
    },
  },
};

export const KeyboardNavigation: Story = {
  args: {},
  parameters: {
    docs: {
      description: {
        story: 'Use arrow keys to navigate, Enter/Space to select, Tab to move between components.',
      },
    },
  },
};

export const EdgeCaseMonthBoundaries: Story = {
  args: {
    constraints: {
      minDate: new Date(2026, 0, 28),
      maxDate: new Date(2026, 2, 5),
    },
  },
};

export const ScreenReaderTest: Story = {
  args: {},
  parameters: {
    docs: {
      description: {
        story: 'All interactive elements have proper ARIA labels and roles. Calendar uses grid pattern with proper announcements.',
      },
    },
  },
};

export const HighContrast: Story = {
  args: {},
  parameters: {
    backgrounds: {
      default: 'dark',
    },
    docs: {
      description: {
        story: 'Component maintains visibility and contrast in high contrast mode.',
      },
    },
  },
};
