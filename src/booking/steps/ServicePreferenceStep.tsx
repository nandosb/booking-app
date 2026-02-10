import { useI18n } from '../../i18n/I18nContext.tsx'
import { useBooking } from '../BookingContext.tsx'
import { StepLayout } from '../components/StepLayout.tsx'
import { services } from '../../mock/services.ts'
import './ServicePreferenceStep.css'

export function ServicePreferenceStep() {
  const { t } = useI18n()
  const { dispatch } = useBooking()

  const handleSelect = (serviceId: string) => {
    dispatch({ type: 'SET_SERVICE', payload: serviceId })
  }

  return (
    <StepLayout title={t.servicePreference.title}>
      <div className="service-preference">
        {services.map((service) => (
          <button
            key={service.id}
            className="service-preference__option"
            onClick={() => handleSelect(service.id)}
          >
            {t.locale === 'es' ? service.nameEs : service.nameEn}
          </button>
        ))}
      </div>
    </StepLayout>
  )
}
