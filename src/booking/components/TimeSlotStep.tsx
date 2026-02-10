import { useLanguage } from '../../i18n/LanguageContext.tsx';
import { useBookingDispatch } from '../BookingContext.tsx';
import { defaultConfig } from '../../config/restaurant.ts';
import './TimeSlotStep.css';

export function TimeSlotStep() {
  const { translations } = useLanguage();
  const dispatch = useBookingDispatch();

  return (
    <div className="time-slot-step">
      <h2 className="time-slot-step__title">{translations.timeSlot.title}</h2>
      <div className="time-slot-step__grid">
        {defaultConfig.timeSlots.map((slot) => (
          <button
            key={slot.time}
            className={`time-slot-step__slot-btn ${slot.available ? '' : 'time-slot-step__slot-btn--disabled'}`}
            disabled={!slot.available}
            onClick={() => dispatch({ type: 'SET_TIME_SLOT', payload: slot.time })}
          >
            <span className="time-slot-step__time">{slot.time}</span>
            {!slot.available && (
              <span className="time-slot-step__waitlist">{translations.timeSlot.waitlist}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
