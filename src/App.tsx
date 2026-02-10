import { BookingProvider } from './booking/BookingContext.tsx'
import { BookingFlow } from './booking/BookingFlow.tsx'
import './App.css'

function App() {
  return (
    <BookingProvider>
      <BookingFlow />
    </BookingProvider>
  )
}

export default App
