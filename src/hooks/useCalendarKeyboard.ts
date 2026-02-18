import { useState, useCallback, useRef, useEffect, type KeyboardEvent } from 'react';

interface GridPosition {
  row: number;
  col: number;
}

export function useCalendarKeyboard(
  gridSize: { rows: number; cols: number },
  onDateSelect: (row: number, col: number) => void
) {
  const [focusedCell, setFocusedCell] = useState<GridPosition>({ row: 0, col: 0 });
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentCell = gridRef.current?.querySelector(
      `[data-row="${focusedCell.row}"][data-col="${focusedCell.col}"]`
    ) as HTMLElement;
    
    currentCell?.focus();
  }, [focusedCell]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      const { key } = event;
      const { row, col } = focusedCell;

      switch (key) {
        case 'ArrowLeft':
          event.preventDefault();
          if (col > 0) {
            setFocusedCell({ row, col: col - 1 });
          }
          break;

        case 'ArrowRight':
          event.preventDefault();
          if (col < gridSize.cols - 1) {
            setFocusedCell({ row, col: col + 1 });
          }
          break;

        case 'ArrowUp':
          event.preventDefault();
          if (row > 0) {
            setFocusedCell({ row: row - 1, col });
          }
          break;

        case 'ArrowDown':
          event.preventDefault();
          if (row < gridSize.rows - 1) {
            setFocusedCell({ row: row + 1, col });
          }
          break;

        case 'Home':
          event.preventDefault();
          setFocusedCell({ row, col: 0 });
          break;

        case 'End':
          event.preventDefault();
          setFocusedCell({ row, col: gridSize.cols - 1 });
          break;

        case 'Enter':
        case ' ':
          event.preventDefault();
          onDateSelect(row, col);
          break;

        default:
          break;
      }
    },
    [focusedCell, gridSize, onDateSelect]
  );

  return {
    focusedCell,
    gridRef,
    handleKeyDown,
    setFocusedCell,
  };
}
