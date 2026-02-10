import { useBooking } from './BookingContext.tsx'
import { Step } from './types.ts'
import { WelcomeStep } from './steps/WelcomeStep.tsx'
import { GuestCountStep } from './steps/GuestCountStep.tsx'
import { DateSelectionStep } from './steps/DateSelectionStep.tsx'
import { ServicePreferenceStep } from './steps/ServicePreferenceStep.tsx'
import { TimeSlotStep } from './steps/TimeSlotStep.tsx'
import './BookingFlow.css'

function StepContent({ step }: { step: Step }) {
  switch (step) {
    case Step.Welcome:
      return <WelcomeStep />
    case Step.GuestCount:
      return <GuestCountStep />
    case Step.DateSelection:
      return <DateSelectionStep />
    case Step.ServicePreference:
      return <ServicePreferenceStep />
    case Step.TimeSlot:
      return <TimeSlotStep />
  }
}

export function BookingFlow() {
  const { state } = useBooking()

  return (
    <div className="booking-flow">
      <div className="booking-flow__card">
        <div
          className={`booking-flow__step booking-flow__step--${state.direction}`}
          key={state.currentStep}
        >
          <StepContent step={state.currentStep} />
        </div>
      </div>
    </div>
  )
}
