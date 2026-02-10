import { useRef } from 'react'
import { useI18n } from '../../i18n/I18nContext.tsx'
import { useBooking } from '../BookingContext.tsx'
import { StepLayout } from '../components/StepLayout.tsx'
import { ChevronLeftIcon, ChevronRightIcon } from '../components/Icons.tsx'
import { generateAvailableDates } from '../../mock/dates.ts'
import './DateSelectionStep.css'

const dates = generateAvailableDates()

export function DateSelectionStep() {
  const { t } = useI18n()
  const { dispatch } = useBooking()
  const scrollRef = useRef<HTMLDivElement>(null)

  const handleSelect = (iso: string) => {
    dispatch({ type: 'SET_DATE', payload: iso })
  }

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return
    const amount = 200
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    })
  }

  return (
    <StepLayout title={t.dateSelection.title}>
      <div className="date-selection">
        <button
          className="date-selection__arrow date-selection__arrow--left"
          onClick={() => scroll('left')}
          aria-label="Scroll left"
        >
          <ChevronLeftIcon />
        </button>

        <div className="date-selection__scroller" ref={scrollRef}>
          {dates.map((date) => (
            <button
              key={date.iso}
              className={`date-selection__card ${date.isClosed ? 'date-selection__card--closed' : ''}`}
              disabled={date.isClosed}
              onClick={() => handleSelect(date.iso)}
            >
              <span className="date-selection__day">
                {t.days.short[date.dayOfWeek]}
              </span>
              <span className="date-selection__number">
                {date.dayNumber}
              </span>
              <span className="date-selection__month">
                {t.months.short[date.month]}
              </span>
            </button>
          ))}
        </div>

        <button
          className="date-selection__arrow date-selection__arrow--right"
          onClick={() => scroll('right')}
          aria-label="Scroll right"
        >
          <ChevronRightIcon />
        </button>
      </div>
    </StepLayout>
  )
}
