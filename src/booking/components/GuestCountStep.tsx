import { useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext.tsx';
import { useBookingDispatch } from '../BookingContext.tsx';
import { defaultConfig } from '../../config/restaurant.ts';
import './GuestCountStep.css';

export function GuestCountStep() {
  const { translations } = useLanguage();
  const dispatch = useBookingDispatch();
  const { min, max, quickSelectMax } = defaultConfig.guestLimits;
  const [customCount, setCustomCount] = useState<number>(quickSelectMax + 1);
  const [showCustom, setShowCustom] = useState(false);

  const quickOptions: number[] = [];
  for (let i = min; i <= quickSelectMax; i++) {
    quickOptions.push(i);
  }

  const selectGuests = (count: number) => {
    dispatch({ type: 'SET_GUEST_COUNT', payload: count });
  };

  return (
    <div className="guest-count-step">
      <h2 className="guest-count-step__title">
        {translations.guestCount.title} <strong>{translations.guestCount.titleBold}</strong>
      </h2>
      <div className="guest-count-step__quick-select">
        {quickOptions.map((n) => (
          <button
            key={n}
            className="guest-count-step__option-btn"
            onClick={() => selectGuests(n)}
          >
            {n} {translations.common.persons}
          </button>
        ))}
      </div>
      {quickSelectMax < max && !showCustom && (
        <button
          className="guest-count-step__more-btn"
          onClick={() => setShowCustom(true)}
        >
          {quickSelectMax + 1}–{max} {translations.common.persons}
        </button>
      )}
      {showCustom && (
        <div className="guest-count-step__custom">
          <div className="guest-count-step__stepper">
            <button
              className="guest-count-step__stepper-btn"
              onClick={() => setCustomCount((c) => Math.max(quickSelectMax + 1, c - 1))}
              disabled={customCount <= quickSelectMax + 1}
            >
              −
            </button>
            <span className="guest-count-step__stepper-value">
              {customCount} {translations.common.persons}
            </span>
            <button
              className="guest-count-step__stepper-btn"
              onClick={() => setCustomCount((c) => Math.min(max, c + 1))}
              disabled={customCount >= max}
            >
              +
            </button>
          </div>
          <button
            className="guest-count-step__confirm-btn"
            onClick={() => selectGuests(customCount)}
          >
            {translations.common.next}
          </button>
        </div>
      )}
    </div>
  );
}
