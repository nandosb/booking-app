export const Language = {
  ES: 'es',
  EN: 'en',
} as const;

export type Language = (typeof Language)[keyof typeof Language];

export interface Translations {
  welcome: {
    greeting: string;
    makeReservation: string;
    viewMenu: string;
  };
  guestCount: {
    title: string;
    titleBold: string;
  };
  dateSelection: {
    title: string;
    titleBold: string;
    moreDates: string;
  };
  servicePreference: {
    title: string;
    titleBold: string;
  };
  timeSlot: {
    title: string;
    availableReservations: string;
    previousDay: string;
    nextDay: string;
    waitlist: string;
  };
  confirmation: {
    title: string;
    guests: string;
    date: string;
    service: string;
    time: string;
    confirmed: string;
  };
  common: {
    back: string;
    next: string;
    persons: string;
    poweredBy: string;
    privacyPolicy: string;
  };
}
