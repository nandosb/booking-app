import { createContext, useContext, useReducer } from 'react'
import type { ReactNode } from 'react'
import type { BookingState, BookingAction } from './types.ts'
import { bookingReducer, initialBookingState } from './bookingReducer.ts'

interface BookingContextValue {
  state: BookingState
  dispatch: React.Dispatch<BookingAction>
}

const BookingContext = createContext<BookingContextValue | null>(null)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(bookingReducer, initialBookingState)

  return (
    <BookingContext value={{ state, dispatch }}>
      {children}
    </BookingContext>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used within BookingProvider')
  return ctx
}
