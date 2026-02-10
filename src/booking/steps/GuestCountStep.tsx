import { useState } from 'react'
import { useI18n } from '../../i18n/I18nContext.tsx'
import { useBooking } from '../BookingContext.tsx'
import { restaurant } from '../../config/restaurant.ts'
import { StepLayout } from '../components/StepLayout.tsx'
import { MinusIcon, PlusIcon } from '../components/Icons.tsx'
import './GuestCountStep.css'

export function GuestCountStep() {
  const { t } = useI18n()
  const { dispatch } = useBooking()
  const [customCount, setCustomCount] = useState<number>(restaurant.customGuestMin)
  const [showCustom, setShowCustom] = useState(false)

  const handleQuickSelect = (count: number) => {
    dispatch({ type: 'SET_GUEST_COUNT', payload: count })
  }

  const handleCustomConfirm = () => {
    dispatch({ type: 'SET_GUEST_COUNT', payload: customCount })
  }

  return (
    <StepLayout title={t.guestCount.title}>
      <div className="guest-count">
        <div className="guest-count__quick">
          {restaurant.quickSelectGuests.map((n) => (
            <button
              key={n}
              className="guest-count__circle"
              onClick={() => handleQuickSelect(n)}
            >
              <span className="guest-count__circle-number">{n}</span>
              <span className="guest-count__circle-label">
                {n === 1 ? t.guestCount.person : t.guestCount.people}
              </span>
            </button>
          ))}
        </div>

        {!showCustom ? (
          <button
            className="guest-count__custom-toggle"
            onClick={() => setShowCustom(true)}
          >
            {t.guestCount.custom}
          </button>
        ) : (
          <div className="guest-count__custom">
            <div className="guest-count__counter">
              <button
                className="guest-count__counter-btn"
                onClick={() => setCustomCount((c) => Math.max(restaurant.customGuestMin, c - 1))}
                disabled={customCount <= restaurant.customGuestMin}
                aria-label="Decrease"
              >
                <MinusIcon size={20} />
              </button>
              <span className="guest-count__counter-value">
                {customCount}
              </span>
              <button
                className="guest-count__counter-btn"
                onClick={() => setCustomCount((c) => Math.min(restaurant.maxGuests, c + 1))}
                disabled={customCount >= restaurant.maxGuests}
                aria-label="Increase"
              >
                <PlusIcon size={20} />
              </button>
            </div>
            <button
              className="guest-count__confirm"
              onClick={handleCustomConfirm}
            >
              {t.guestCount.confirm}
            </button>
          </div>
        )}
      </div>
    </StepLayout>
  )
}
