import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { DateTimeRangePicker } from './components/DateTimeRangePicker';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className="min-h-screen bg-neutral-100 p-8 flex items-center justify-center">
      <DateTimeRangePicker />
    </div>
  </StrictMode>
);
