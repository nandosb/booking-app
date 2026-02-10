export const Step = {
  Welcome: 0,
  GuestCount: 1,
  DateSelection: 2,
  ServicePreference: 3,
  TimeSlot: 4,
  Confirmation: 5,
} as const;

export type Step = (typeof Step)[keyof typeof Step];

export const TOTAL_STEPS = 6;

export interface BookingState {
  step: Step;
  direction: 1 | -1;
  guestCount: number;
  selectedDate: string | null;
  selectedService: string | null;
  selectedTime: string | null;
}

export type BookingAction =
  | { type: 'GO_TO_STEP'; payload: Step }
  | { type: 'NEXT_STEP' }
  | { type: 'PREV_STEP' }
  | { type: 'SET_GUEST_COUNT'; payload: number }
  | { type: 'SET_DATE'; payload: string }
  | { type: 'SET_SERVICE'; payload: string }
  | { type: 'SET_TIME_SLOT'; payload: string }
  | { type: 'RESET' };
