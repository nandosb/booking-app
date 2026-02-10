import type { Translations } from './types.ts'

export const es: Translations = {
  locale: 'es',
  welcome: {
    greeting: 'Bienvenido',
    subtitle: 'Reserva tu experiencia gastronómica',
    cta: 'Hacer una reserva',
  },
  guestCount: {
    title: '¿Cuántas personas?',
    person: 'persona',
    people: 'personas',
    custom: 'Otro número',
    confirm: 'Confirmar',
  },
  dateSelection: {
    title: '¿Qué día?',
    moreDates: 'Más fechas',
    closed: 'Cerrado',
  },
  servicePreference: {
    title: '¿Qué experiencia prefieres?',
  },
  timeSlot: {
    title: 'Reservas disponibles',
    available: 'disponible',
    waitlist: 'Lista de espera',
    waitlistLabel: 'Apuntarme a la lista de espera',
    noSlots: 'No hay horarios disponibles para este día',
  },
  common: {
    back: 'Volver',
    next: 'Siguiente',
    guests: 'personas',
    personLabel: (n: number) => n === 1 ? '1 PERSONA' : `${n} PERSONAS`,
  },
  days: {
    short: ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'],
    long: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
  },
  months: {
    short: ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'],
  },
  header: {
    language: 'EN',
  },
}
