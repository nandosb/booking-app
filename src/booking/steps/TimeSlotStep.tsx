import { useMemo } from 'react'
import { useI18n } from '../../i18n/I18nContext.tsx'
import { useBooking } from '../BookingContext.tsx'
import { StepLayout } from '../components/StepLayout.tsx'
import { ClockIcon } from '../components/Icons.tsx'
import { getTimeSlotsForDate, getAdjacentDaySlots } from '../../mock/timeSlots.ts'
import './TimeSlotStep.css'

export function TimeSlotStep() {
  const { t } = useI18n()
  const { state, dispatch } = useBooking()

  const slots = useMemo(() => {
    if (!state.selectedDate || !state.selectedService) return []
    return getTimeSlotsForDate(state.selectedDate, state.selectedService)
  }, [state.selectedDate, state.selectedService])

  const adjacentSlots = useMemo(() => {
    if (!state.selectedDate || !state.selectedService) return []
    return getAdjacentDaySlots(state.selectedDate, state.selectedService)
  }, [state.selectedDate, state.selectedService])

  const availableSlots = slots.filter((s) => s.available)
  const hasAvailable = availableSlots.length > 0

  const handleSelect = (slotId: string) => {
    dispatch({ type: 'SET_TIME_SLOT', payload: slotId })
  }

  const formatAdjacentDate = (iso: string) => {
    const d = new Date(iso + 'T00:00:00')
    return `${t.days.short[d.getDay()]}. ${d.getDate()}`
  }

  return (
    <StepLayout title={t.timeSlot.title}>
      <div className="time-slot">
        {hasAvailable ? (
          <div className="time-slot__grid">
            {availableSlots.map((slot) => (
              <button
                key={slot.id}
                className={`time-slot__option ${state.selectedTimeSlot === slot.id ? 'time-slot__option--selected' : ''}`}
                onClick={() => handleSelect(slot.id)}
              >
                <ClockIcon size={16} />
                <span>{slot.time}</span>
              </button>
            ))}
          </div>
        ) : (
          <p className="time-slot__empty">{t.timeSlot.noSlots}</p>
        )}

        {adjacentSlots.length > 0 && (
          <div className="time-slot__waitlist">
            <h3 className="time-slot__waitlist-title">{t.timeSlot.waitlist}</h3>
            {adjacentSlots.map((adj) => (
              <div key={adj.date} className="time-slot__adjacent">
                <span className="time-slot__adjacent-date">
                  {formatAdjacentDate(adj.date)}
                </span>
                <div className="time-slot__adjacent-slots">
                  {adj.slots.slice(0, 3).map((slot) => (
                    <button
                      key={slot.id}
                      className="time-slot__adjacent-option"
                      onClick={() => handleSelect(slot.id)}
                    >
                      {slot.time}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </StepLayout>
  )
}
