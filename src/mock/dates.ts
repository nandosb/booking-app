import { restaurant } from '../config/restaurant.ts'

export interface AvailableDate {
  iso: string
  dayOfWeek: number
  dayNumber: number
  month: number
  isClosed: boolean
}

export function generateAvailableDates(count: number = restaurant.daysToShow): AvailableDate[] {
  const dates: AvailableDate[] = []
  const today = new Date()

  for (let i = 0; i < count; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)

    dates.push({
      iso: d.toISOString().split('T')[0],
      dayOfWeek: d.getDay(),
      dayNumber: d.getDate(),
      month: d.getMonth(),
      isClosed: restaurant.closedDays.includes(d.getDay()),
    })
  }

  return dates
}
