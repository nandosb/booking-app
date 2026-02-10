import { useLanguage } from '../../i18n/LanguageContext.tsx';
import { useBookingState, useBookingDispatch } from '../BookingContext.tsx';
import { defaultConfig } from '../../config/restaurant.ts';
import './ConfirmationStep.css';

export function ConfirmationStep() {
  const { language, translations } = useLanguage();
  const { guestCount, selectedDate, selectedService, selectedTime } = useBookingState();
  const dispatch = useBookingDispatch();

  const serviceName = defaultConfig.services.find((s) => s.id === selectedService)?.name ?? '—';

  const formattedDate = selectedDate
    ? new Intl.DateTimeFormat(language, { day: 'numeric', month: 'long', year: 'numeric' }).format(
        new Date(selectedDate + 'T12:00:00'),
      )
    : '—';

  return (
    <div className="confirmation-step">
      <h2 className="confirmation-step__title">{translations.confirmation.title}</h2>
      <dl className="confirmation-step__summary">
        <div className="confirmation-step__row">
          <dt>{translations.confirmation.guests}</dt>
          <dd>{guestCount}</dd>
        </div>
        <div className="confirmation-step__row">
          <dt>{translations.confirmation.date}</dt>
          <dd>{formattedDate}</dd>
        </div>
        <div className="confirmation-step__row">
          <dt>{translations.confirmation.service}</dt>
          <dd>{serviceName}</dd>
        </div>
        <div className="confirmation-step__row">
          <dt>{translations.confirmation.time}</dt>
          <dd>{selectedTime ?? '—'}</dd>
        </div>
      </dl>
      <button
        className="confirmation-step__confirm-btn"
        onClick={() => dispatch({ type: 'RESET' })}
      >
        {translations.confirmation.confirmed}
      </button>
    </div>
  );
}
