import { useI18n } from '../../i18n/I18nContext.tsx'
import { useBooking } from '../BookingContext.tsx'
import { Step } from '../types.ts'
import { restaurant } from '../../config/restaurant.ts'
import { PillBadge } from './PillBadge.tsx'
import { ArrowBackIcon, GlobeIcon, UserIcon } from './Icons.tsx'
import './Header.css'

export function Header() {
  const { t } = useI18n()
  const { state, dispatch } = useBooking()
  const { toggleLocale } = useI18n()

  const showBack = state.currentStep > Step.Welcome

  const pills: string[] = []
  if (state.guestCount !== null) {
    pills.push(t.common.personLabel(state.guestCount))
  }
  if (state.selectedDate) {
    const d = new Date(state.selectedDate + 'T00:00:00')
    const day = t.days.short[d.getDay()]
    const num = d.getDate()
    const month = t.months.short[d.getMonth()]
    pills.push(`${day}. ${num}, ${month}.`)
  }
  if (state.selectedService) {
    pills.push(state.selectedService.toUpperCase())
  }

  return (
    <header className="header">
      <div className="header__left">
        {showBack ? (
          <button
            className="header__back-btn"
            onClick={() => dispatch({ type: 'GO_BACK' })}
            aria-label={t.common.back}
          >
            <ArrowBackIcon size={20} />
          </button>
        ) : (
          <img
            src={restaurant.logoUrl}
            alt={restaurant.name}
            className="header__logo"
          />
        )}
      </div>

      <div className="header__center">
        {pills.map((pill) => (
          <PillBadge key={pill} text={pill} />
        ))}
      </div>

      <div className="header__right">
        <button
          className="header__lang-btn"
          onClick={toggleLocale}
          aria-label="Toggle language"
        >
          <GlobeIcon size={16} />
          <span>{t.header.language}</span>
        </button>
        <UserIcon size={20} />
      </div>
    </header>
  )
}
