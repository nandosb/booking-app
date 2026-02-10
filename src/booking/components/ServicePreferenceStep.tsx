import { useLanguage } from '../../i18n/LanguageContext.tsx';
import { useBookingDispatch } from '../BookingContext.tsx';
import { defaultConfig } from '../../config/restaurant.ts';
import './ServicePreferenceStep.css';

export function ServicePreferenceStep() {
  const { translations } = useLanguage();
  const dispatch = useBookingDispatch();

  return (
    <div className="service-preference-step">
      <h2 className="service-preference-step__title">
        {translations.servicePreference.title} <strong>{translations.servicePreference.titleBold}</strong>
      </h2>
      <div className="service-preference-step__options">
        {defaultConfig.services.map((service) => (
          <button
            key={service.id}
            className="service-preference-step__option-btn"
            onClick={() => dispatch({ type: 'SET_SERVICE', payload: service.id })}
          >
            {service.name}
          </button>
        ))}
      </div>
    </div>
  );
}
