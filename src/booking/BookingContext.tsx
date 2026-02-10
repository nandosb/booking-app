import { createContext, useContext, useReducer, type ReactNode, type Dispatch } from 'react';
import { Step, type BookingState, type BookingAction } from './types.ts';

const initialState: BookingState = {
  step: Step.Welcome,
  direction: 1,
  guestCount: 2,
  selectedDate: null,
  selectedService: null,
  selectedTime: null,
};

function bookingReducer(state: BookingState, action: BookingAction): BookingState {
  switch (action.type) {
    case 'NEXT_STEP':
      return {
        ...state,
        step: Math.min(state.step + 1, Step.Confirmation) as Step,
        direction: 1,
      };
    case 'PREV_STEP':
      return {
        ...state,
        step: Math.max(state.step - 1, Step.Welcome) as Step,
        direction: -1,
      };
    case 'GO_TO_STEP':
      return {
        ...state,
        step: action.payload,
        direction: action.payload > state.step ? 1 : -1,
      };
    case 'SET_GUEST_COUNT':
      return {
        ...state,
        guestCount: action.payload,
        step: Math.min(state.step + 1, Step.Confirmation) as Step,
        direction: 1,
      };
    case 'SET_DATE':
      return {
        ...state,
        selectedDate: action.payload,
        step: Math.min(state.step + 1, Step.Confirmation) as Step,
        direction: 1,
      };
    case 'SET_SERVICE':
      return {
        ...state,
        selectedService: action.payload,
        step: Math.min(state.step + 1, Step.Confirmation) as Step,
        direction: 1,
      };
    case 'SET_TIME_SLOT':
      return {
        ...state,
        selectedTime: action.payload,
        step: Math.min(state.step + 1, Step.Confirmation) as Step,
        direction: 1,
      };
    case 'RESET':
      return initialState;
    default: {
      const _exhaustive: never = action;
      return _exhaustive;
    }
  }
}

const BookingStateContext = createContext<BookingState | null>(null);
const BookingDispatchContext = createContext<Dispatch<BookingAction> | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(bookingReducer, initialState);

  return (
    <BookingStateContext value={state}>
      <BookingDispatchContext value={dispatch}>
        {children}
      </BookingDispatchContext>
    </BookingStateContext>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBookingState(): BookingState {
  const context = useContext(BookingStateContext);
  if (context === null) {
    throw new Error('useBookingState must be used within a BookingProvider');
  }
  return context;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBookingDispatch(): Dispatch<BookingAction> {
  const context = useContext(BookingDispatchContext);
  if (context === null) {
    throw new Error('useBookingDispatch must be used within a BookingProvider');
  }
  return context;
}
