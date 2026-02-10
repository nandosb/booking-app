import { useBookingState } from '../../booking/BookingContext.tsx';
import { TOTAL_STEPS } from '../../booking/types.ts';
import './ProgressBar.css';

export function ProgressBar() {
  const { step } = useBookingState();
  const progress = ((step + 1) / TOTAL_STEPS) * 100;

  return (
    <div className="progress-bar" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
      <div className="progress-bar__fill" style={{ width: `${progress}%` }} />
    </div>
  );
}
