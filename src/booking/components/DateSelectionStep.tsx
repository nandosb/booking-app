import { useLanguage } from '../../i18n/LanguageContext.tsx';
import { useBookingDispatch } from '../BookingContext.tsx';
import './DateSelectionStep.css';

function generateDates(count: number): Date[] {
  const dates: Date[] = [];
  const today = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push(d);
  }
  return dates;
}

function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function DateSelectionStep() {
  const { language, translations } = useLanguage();
  const dispatch = useBookingDispatch();
  const dates = generateDates(7);

  const dayFormatter = new Intl.DateTimeFormat(language, { weekday: 'short' });
  const dayNumFormatter = new Intl.DateTimeFormat(language, { day: 'numeric', month: 'short' });

  return (
    <div className="date-selection-step">
      <h2 className="date-selection-step__title">
        {translations.dateSelection.title} <strong>{translations.dateSelection.titleBold}</strong>
      </h2>
      <div className="date-selection-step__grid">
        {dates.map((date) => (
          <button
            key={toISODate(date)}
            className="date-selection-step__date-btn"
            onClick={() => dispatch({ type: 'SET_DATE', payload: toISODate(date) })}
          >
            <span className="date-selection-step__day-name">{dayFormatter.format(date)}</span>
            <span className="date-selection-step__day-num">{dayNumFormatter.format(date)}</span>
          </button>
        ))}
      </div>
      <button className="date-selection-step__more-btn" type="button">
        {translations.dateSelection.moreDates}
      </button>
    </div>
  );
}
