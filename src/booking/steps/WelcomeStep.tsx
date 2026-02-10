import { useI18n } from '../../i18n/I18nContext.tsx'
import { useBooking } from '../BookingContext.tsx'
import { restaurant } from '../../config/restaurant.ts'
import { GlobeIcon, UserIcon } from '../components/Icons.tsx'
import './WelcomeStep.css'

export function WelcomeStep() {
  const { t } = useI18n()
  const { dispatch } = useBooking()
  const { toggleLocale } = useI18n()

  return (
    <div className="welcome">
      <div className="welcome__header">
        <button
          className="welcome__lang-btn"
          onClick={toggleLocale}
          aria-label="Toggle language"
        >
          <GlobeIcon size={16} />
          <span>{t.header.language}</span>
        </button>
        <UserIcon size={20} />
      </div>

      <div className="welcome__body">
        <img
          src={restaurant.logoUrl}
          alt={restaurant.name}
          className="welcome__logo"
        />
        <h1 className="welcome__name">{restaurant.name}</h1>
        <p className="welcome__greeting">{t.welcome.greeting}</p>
        <p className="welcome__subtitle">{t.welcome.subtitle}</p>
      </div>

      <div className="welcome__actions">
        <button
          className="welcome__cta"
          onClick={() => dispatch({ type: 'START_BOOKING' })}
        >
          {t.welcome.cta}
        </button>
      </div>
    </div>
  )
}
