export type Locale = 'es' | 'en'

export interface Translations {
  locale: Locale
  welcome: {
    greeting: string
    subtitle: string
    cta: string
  }
  guestCount: {
    title: string
    person: string
    people: string
    custom: string
    confirm: string
  }
  dateSelection: {
    title: string
    moreDates: string
    closed: string
  }
  servicePreference: {
    title: string
  }
  timeSlot: {
    title: string
    available: string
    waitlist: string
    waitlistLabel: string
    noSlots: string
  }
  common: {
    back: string
    next: string
    guests: string
    personLabel: (n: number) => string
  }
  days: {
    short: string[]
    long: string[]
  }
  months: {
    short: string[]
  }
  header: {
    language: string
  }
}
