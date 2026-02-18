import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import { DateTimeRangePicker } from '../components/DateTimeRangePicker';

expect.extend(toHaveNoViolations);

describe('DateTimeRangePicker', () => {
  it('renders without crashing', () => {
    render(<DateTimeRangePicker />);
    expect(screen.getByRole('grid')).toBeInTheDocument();
  });

  it('should have no accessibility violations', async () => {
    const { container } = render(<DateTimeRangePicker />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('allows keyboard navigation with arrow keys', async () => {
    const user = userEvent.setup();
    render(<DateTimeRangePicker />);

    const cells = screen.getAllByRole('gridcell');
    const firstCell = cells[0];

    if (firstCell) {
      firstCell.focus();
      await user.keyboard('{ArrowRight}');
      
      await waitFor(() => {
        expect(document.activeElement).not.toBe(firstCell);
      });
    }
  });

  it('selects date range correctly', async () => {
    const user = userEvent.setup();
    const onRangeChange = vi.fn();
    
    render(<DateTimeRangePicker onRangeChange={onRangeChange} />);

    const cells = screen.getAllByRole('gridcell').filter(
      (cell) => !cell.hasAttribute('disabled')
    );

    if (cells[10] && cells[15]) {
      await user.click(cells[10]);
      await user.click(cells[15]);

      expect(onRangeChange).toHaveBeenCalled();
    }
  });

  it('respects date constraints', () => {
    const minDate = new Date(2026, 1, 10);
    const maxDate = new Date(2026, 1, 20);

    render(
      <DateTimeRangePicker
        constraints={{ minDate, maxDate }}
      />
    );

    const cells = screen.getAllByRole('gridcell');
    const disabledCells = cells.filter((cell) =>
      cell.hasAttribute('aria-disabled')
    );

    expect(disabledCells.length).toBeGreaterThan(0);
  });

  it('handles preset selection', async () => {
    const user = userEvent.setup();
    render(<DateTimeRangePicker />);

    const todayButton = screen.getByText('Today');
    await user.click(todayButton);

    expect(screen.getByText(/Selected Range/i)).toBeInTheDocument();
  });

  it('clears selection on reset', async () => {
    const user = userEvent.setup();
    render(<DateTimeRangePicker />);

    const cells = screen.getAllByRole('gridcell').filter(
      (cell) => !cell.hasAttribute('disabled')
    );

    if (cells[10]) {
      await user.click(cells[10]);
      
      const clearButton = screen.getByText('Clear Selection');
      await user.click(clearButton);

      expect(screen.getByText('No dates selected')).toBeInTheDocument();
    }
  });

  it('changes timezone correctly', async () => {
    const user = userEvent.setup();
    render(<DateTimeRangePicker />);

    const timezoneSelect = screen.getByLabelText('Timezone');
    await user.selectOptions(timezoneSelect, 'UTC');

    expect(screen.getByText(/UTC/i)).toBeInTheDocument();
  });
});
