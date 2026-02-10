export const restaurant = {
  name: 'Pausa del Porvenir',
  logoUrl: '/logo.svg',
  maxGuests: 20,
  quickSelectGuests: [1, 2, 3, 4],
  customGuestMin: 5,
  daysToShow: 14,
  closedDays: [0] as number[], // 0 = Sunday
} as const
