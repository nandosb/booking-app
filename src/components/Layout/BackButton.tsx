import { useBookingState, useBookingDispatch } from '../../booking/BookingContext.tsx';
import { Step } from '../../booking/types.ts';
import './BackButton.css';

export function BackButton() {
  const { step } = useBookingState();
  const dispatch = useBookingDispatch();

  if (step === Step.Welcome) {
    return null;
  }

  return (
    <button className="back-button" onClick={() => dispatch({ type: 'PREV_STEP' })} aria-label="Go back">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M12 4l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
