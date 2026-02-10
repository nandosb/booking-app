import { useBooking } from '../BookingContext.tsx'
import { Step, TOTAL_STEPS } from '../types.ts'
import './ProgressBar.css'

export function ProgressBar() {
  const { state } = useBooking()

  if (state.currentStep === Step.Welcome) return null

  const progress = (state.currentStep / (TOTAL_STEPS - 1)) * 100

  return (
    <div className="progress-bar">
      <div
        className="progress-bar__fill"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}
