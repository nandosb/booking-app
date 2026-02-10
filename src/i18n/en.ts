import type { Translations } from './types.ts'

export const en: Translations = {
  locale: 'en',
  welcome: {
    greeting: 'Welcome',
    subtitle: 'Book your dining experience',
    cta: 'Make a reservation',
  },
  guestCount: {
    title: 'How many guests?',
    person: 'person',
    people: 'people',
    custom: 'Other number',
    confirm: 'Confirm',
  },
  dateSelection: {
    title: 'Which day?',
    moreDates: 'More dates',
    closed: 'Closed',
  },
  servicePreference: {
    title: 'Which experience do you prefer?',
  },
  timeSlot: {
    title: 'Available reservations',
    available: 'available',
    waitlist: 'Waitlist',
    waitlistLabel: 'Join the waitlist',
    noSlots: 'No time slots available for this day',
  },
  common: {
    back: 'Back',
    next: 'Next',
    guests: 'guests',
    personLabel: (n: number) => n === 1 ? '1 GUEST' : `${n} GUESTS`,
  },
  days: {
    short: ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'],
    long: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  },
  months: {
    short: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
  },
  header: {
    language: 'ES',
  },
}
