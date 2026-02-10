import { useLanguage } from '../../i18n/LanguageContext.tsx';
import { useBookingDispatch } from '../BookingContext.tsx';
import { defaultConfig } from '../../config/restaurant.ts';
import './WelcomeStep.css';

export function WelcomeStep() {
  const { translations } = useLanguage();
  const dispatch = useBookingDispatch();

  return (
    <div className="welcome-step">
      <h1 className="welcome-step__greeting">{translations.welcome.greeting}</h1>
      <div className="welcome-step__actions">
        <button
          className="welcome-step__reserve-btn"
          onClick={() => dispatch({ type: 'NEXT_STEP' })}
        >
          {translations.welcome.makeReservation}
        </button>
        {defaultConfig.menuUrl && (
          <a href={defaultConfig.menuUrl} className="welcome-step__menu-btn">
            {translations.welcome.viewMenu}
          </a>
        )}
      </div>
    </div>
  );
}
