# Feature: Confirmation & Summary

## Summary

Add the final ConfirmationStep component that completes the booking loop. The step displays a full reservation summary (guest count, date, service, time), a "Confirm" CTA, and transitions to a success state with animated check icon and "Make another reservation" option. Uses local component state for the two-phase UI (review → confirmed) since there's no backend yet (Phase 4). Adds a CheckCircleIcon to the icon library and extends i18n with two new translation keys.

## User Story

As a diner completing a booking flow
I want to see a summary of my reservation and confirm it
So that I know my booking was successful and can review the details

## Problem Statement

After selecting a time slot, the StepRenderer shows a temporary "Confirmation — Phase 3" placeholder. The booking flow is incomplete — diners cannot review their selections or receive a confirmation. The reducer already advances to Step.Confirmation but there's no component to render.

## Solution Statement

Create a ConfirmationStep component with two internal states: (1) a review/summary view showing all booking details in a clean `<dl>` layout with a prominent "Confirm" button, and (2) a success state showing an animated check icon, "Reserva confirmada" message, and a "Make another reservation" button that dispatches RESET. No backend integration — submission is simulated with a brief delay to indicate processing. The component follows the established step pattern (useBookingState, useI18n, defaultConfig).

## Metadata

| Field            | Value                                             |
| ---------------- | ------------------------------------------------- |
| Type             | NEW_CAPABILITY                                    |
| Complexity       | LOW-MEDIUM                                        |
| Systems Affected | src/booking/steps/, src/components/Icons.tsx, src/i18n/ |
| Dependencies     | Phase 1+2 (complete): BookingContext, bookingReducer, types, i18n, Icons |
| Estimated Tasks  | 6                                                 |

---

## UX Design

### Before State

```
╔═══════════════════════════════════════════════════════════╗
║                     CURRENT STATE                        ║
╠═══════════════════════════════════════════════════════════╣
║                                                          ║
║   User selects time slot → step-content shows:           ║
║   ┌──────────────────────────────────────────────────┐   ║
║   │     "Confirmation — Phase 3"                      │   ║
║   │     (static placeholder text, no interaction)     │   ║
║   └──────────────────────────────────────────────────┘   ║
║                                                          ║
║   PAIN_POINT: Booking flow is incomplete, no summary     ║
║   DATA_FLOW: State has all data but nothing renders it   ║
║                                                          ║
╚═══════════════════════════════════════════════════════════╝
```

### After State

```
╔═══════════════════════════════════════════════════════════╗
║                      AFTER STATE                         ║
╠═══════════════════════════════════════════════════════════╣
║                                                          ║
║   [REVIEW MODE]                                          ║
║   ┌──────────────────────────────────────────────────┐   ║
║   │  Header (lang | name + all 4 pills | user)       │   ║
║   │  ┌──────────────────────────────────────────┐    │   ║
║   │  │       Confirmación                        │    │   ║
║   │  │                                           │    │   ║
║   │  │  Comensales     2 PERSONAS                │    │   ║
║   │  │  Fecha          Lun. 10, Feb.             │    │   ║
║   │  │  Servicio       Experiencia Pausa...      │    │   ║
║   │  │  Hora           11:00                     │    │   ║
║   │  │                                           │    │   ║
║   │  │     [  Confirmar reserva  →  ]            │    │   ║
║   │  └──────────────────────────────────────────┘    │   ║
║   └──────────────────────────────────────────────────┘   ║
║   ProgressBar (100%)                                     ║
║   ← BackButton                                           ║
║                                                          ║
║   ─── User clicks "Confirmar reserva" ───                ║
║                                                          ║
║   [SUCCESS MODE]                                         ║
║   ┌──────────────────────────────────────────────────┐   ║
║   │  Header (same)                                   │   ║
║   │  ┌──────────────────────────────────────────┐    │   ║
║   │  │       ✓ (animated check)                  │    │   ║
║   │  │       Reserva confirmada                  │    │   ║
║   │  │                                           │    │   ║
║   │  │  Comensales     2 PERSONAS                │    │   ║
║   │  │  Fecha          Lun. 10, Feb.             │    │   ║
║   │  │  Servicio       Experiencia Pausa...      │    │   ║
║   │  │  Hora           11:00                     │    │   ║
║   │  │                                           │    │   ║
║   │  │     [  Nueva reserva  ]                   │    │   ║
║   │  └──────────────────────────────────────────┘    │   ║
║   └──────────────────────────────────────────────────┘   ║
║   ProgressBar (100%)                                     ║
║   (BackButton hidden in success mode)                    ║
║                                                          ║
║   DATA_FLOW:                                             ║
║   useBookingState() → extract 4 fields → format with     ║
║   i18n → render summary → confirm click → local state    ║
║   → success UI → "Nueva reserva" → dispatch RESET        ║
║                                                          ║
╚═══════════════════════════════════════════════════════════╝
```

### Interaction Changes

| Location | Before | After | User Impact |
|----------|--------|-------|-------------|
| step-content at Step.Confirmation | Static placeholder | Interactive summary + confirm | Can review and confirm booking |
| Back button at Confirmation | Shows but placeholder does nothing useful | Works normally in review, hidden after confirm | Can correct before confirming |
| Progress bar | 100% but meaningless | 100% with confirmed booking | Feels complete |

---

## Mandatory Reading

**CRITICAL: Implementation agent MUST read these files before starting any task:**

| Priority | File | Why Read This |
|----------|------|---------------|
| P0 | `src/booking/types.ts` | BookingState fields, Step.Confirmation value |
| P0 | `src/booking/steps/StepRenderer.tsx` | Placeholder to replace at case Step.Confirmation |
| P0 | `src/i18n/types.ts` | Confirmation translation keys available |
| P0 | `src/i18n/es.ts` | Exact Spanish confirmation strings |
| P1 | `src/booking/steps/ServicePreferenceStep.tsx` | Exemplar step component pattern |
| P1 | `src/components/Header.tsx:17-29` | Service name lookup + date formatting patterns |
| P1 | `src/booking/steps/WelcomeStep.css` | CTA button CSS pattern to mirror |
| P1 | `src/components/Icons.tsx` | Existing icon structure for CheckCircleIcon |
| P2 | `src/index.css` | CSS custom properties available |

---

## Patterns to Mirror

**STEP_COMPONENT_PATTERN:**
```typescript
// SOURCE: src/booking/steps/ServicePreferenceStep.tsx:1-8
import { useBookingDispatch } from '../BookingContext.tsx'
import { useI18n } from '../../i18n/I18nContext.tsx'
import { defaultConfig } from '../../config/restaurant.ts'
import './ServicePreferenceStep.css'

export function ServicePreferenceStep() {
  const dispatch = useBookingDispatch()
  const { t } = useI18n()
```

**SERVICE_NAME_LOOKUP:**
```typescript
// SOURCE: src/components/Header.tsx:24-29
if (state.selectedService) {
  const service = defaultConfig.services.find((s) => s.id === state.selectedService)
  if (service) {
    pills.push(service.name.toUpperCase())
  }
}
```

**DATE_FORMATTING:**
```typescript
// SOURCE: src/booking/steps/TimeSlotStep.tsx:17-18
const dateObj = new Date(selectedDate + 'T00:00:00')
const dateDisplay = `${t.days.short[dateObj.getDay()]} ${dateObj.getDate()}, ${t.months.short[dateObj.getMonth()]}`
```

**CTA_BUTTON_CSS:**
```css
/* SOURCE: src/booking/steps/WelcomeStep.css:23-43 */
.welcome-step__cta {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  background: var(--color-button);
  color: var(--color-button-text);
  border: none;
  border-radius: var(--border-radius-pill);
  padding: var(--space-md) var(--space-xl);
  font-size: var(--font-size-base);
  font-weight: 500;
  box-shadow: var(--shadow-button);
  cursor: pointer;
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}
```

**ICON_COMPONENT_PATTERN:**
```typescript
// SOURCE: src/components/Icons.tsx:1-13
interface IconProps {
  size?: number
  className?: string
}

export function ArrowBackIcon({ size = 24, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      ...
    </svg>
  )
}
```

**NO_SEMICOLONS — match existing code style**

---

## Files to Change

| File | Action | Justification |
|------|--------|---------------|
| `src/i18n/types.ts` | EDIT | Add `confirmButton` and `newReservation` keys to confirmation section |
| `src/i18n/es.ts` | EDIT | Add Spanish translations for new keys |
| `src/i18n/en.ts` | EDIT | Add English translations for new keys |
| `src/components/Icons.tsx` | EDIT | Add CheckCircleIcon component |
| `src/booking/steps/ConfirmationStep.tsx` | CREATE | Main confirmation component with review + success states |
| `src/booking/steps/ConfirmationStep.css` | CREATE | Confirmation step styles |
| `src/booking/steps/StepRenderer.tsx` | EDIT | Replace placeholder with ConfirmationStep import + render |

---

## NOT Building (Scope Limits)

Explicit exclusions to prevent scope creep:

- **Backend API submission** — Phase 4 (simulate with local state transition + brief delay)
- **Email/SMS confirmation to diner** — out of MVP scope
- **Loading spinner component** — use simple disabled button state during simulated submit
- **Error handling for API failures** — Phase 5 integration (no API to fail against yet)
- **Print/PDF/share reservation** — out of scope
- **Edit individual fields from confirmation** — user can go back step by step
- **Reducer state for isConfirmed** — use local component state (simpler, no reducer changes needed)

---

## Step-by-Step Tasks

Execute in order. Each task is atomic and independently verifiable.

### Task 1: EDIT `src/i18n/types.ts` — Add new confirmation keys

- **ACTION**: Add `confirmButton` and `newReservation` to the `confirmation` section of `Translations` interface
- **EDIT**: In the `confirmation` object inside `Translations` interface, add after the `confirmed` key:
  ```typescript
  confirmButton: string
  newReservation: string
  ```
- **VALIDATE**: `npx tsc --noEmit`

### Task 2: EDIT `src/i18n/es.ts` and `src/i18n/en.ts` — Add translations

- **ACTION**: Add Spanish and English translations for the two new keys
- **EDIT** `es.ts` confirmation section, add after `confirmed`:
  ```typescript
  confirmButton: 'Confirmar reserva',
  newReservation: 'Nueva reserva',
  ```
- **EDIT** `en.ts` confirmation section, add after `confirmed`:
  ```typescript
  confirmButton: 'Confirm reservation',
  newReservation: 'New reservation',
  ```
- **VALIDATE**: `npx tsc --noEmit`

### Task 3: EDIT `src/components/Icons.tsx` — Add CheckCircleIcon

- **ACTION**: Add a check circle SVG icon following existing pattern
- **IMPLEMENT**: New exported function `CheckCircleIcon` with `IconProps` (`{ size = 24, className }`)
- **SVG**: Circle with check path, `stroke="currentColor"`, `fill="none"`, `aria-hidden="true"`
- **PATTERN**: Match existing icon structure exactly (viewBox, strokeWidth, strokeLinecap, strokeLinejoin)
- **VALIDATE**: `npx tsc --noEmit`

### Task 4: CREATE `src/booking/steps/ConfirmationStep.tsx`

- **ACTION**: Create the confirmation component with review and success states
- **IMPLEMENT**:
  - Reads `useBookingState()`, `useBookingDispatch()`, `useI18n()`, `defaultConfig`
  - Local state: `const [isConfirmed, setIsConfirmed] = useState<boolean>(false)`
  - Local state: `const [isSubmitting, setIsSubmitting] = useState<boolean>(false)`
  - **Data formatting** (computed during render, not in effects):
    - Guest label: `t.common.personLabel(state.guestCount!)` — non-null assertion safe at this step
    - Date: `new Date(state.selectedDate! + 'T00:00:00')` → `${t.days.short[d.getDay()]} ${d.getDate()}, ${t.months.short[d.getMonth()]}`
    - Service name: `defaultConfig.services.find((s) => s.id === state.selectedService)?.name ?? state.selectedService`
    - Time: `state.selectedTimeSlot!` — already display-ready
  - **Review mode** (when `!isConfirmed`):
    - Title: `t.confirmation.title` ("Confirmación")
    - Summary as `<dl>` with `<dt>` / `<dd>` pairs:
      - `t.confirmation.guests` → guest label
      - `t.confirmation.date` → formatted date
      - `t.confirmation.service` → service name
      - `t.confirmation.time` → time slot
    - CTA button: `t.confirmation.confirmButton` ("Confirmar reserva") + ArrowRightIcon
    - On click: `setIsSubmitting(true)`, then `setTimeout(() => { setIsSubmitting(false); setIsConfirmed(true) }, 600)` to simulate submission
    - Button disabled while `isSubmitting`
  - **Success mode** (when `isConfirmed`):
    - CheckCircleIcon (large, with CSS animation)
    - `t.confirmation.confirmed` ("Reserva confirmada")
    - Same summary `<dl>` (but read-only feel)
    - "New reservation" button: `t.confirmation.newReservation` → dispatches `{ type: 'RESET' }`
- **IMPORTS**: useBookingState, useBookingDispatch from BookingContext; useI18n from I18nContext; defaultConfig from restaurant; CheckCircleIcon, ArrowRightIcon from Icons; ConfirmationStep.css
- **GOTCHA**: Non-null assertions (`!`) are safe here because all fields are guaranteed set by the reducer flow. Use `!` not optional chaining for these values — except service name lookup which uses `?.name` with fallback.
- **GOTCHA**: No `useState` in effects — the setTimeout is inside a click handler, which is fine.
- **VALIDATE**: `npx tsc --noEmit`

### Task 5: CREATE `src/booking/steps/ConfirmationStep.css`

- **ACTION**: Create styles for confirmation step
- **IMPLEMENT**:
  - `.confirmation-step` — flex column, centered, gap, padding (match other steps)
  - `.confirmation-step__title` — same as other step titles (font-size-xl, weight 400)
  - `.confirmation-step__summary` — `<dl>` styled as a clean list with label/value pairs
  - `.confirmation-step__label` (`dt`) — font-size-xs, uppercase, text-secondary, letter-spacing
  - `.confirmation-step__value` (`dd`) — font-size-base, white text, margin-bottom
  - `.confirmation-step__cta` — mirror WelcomeStep CTA pattern exactly
  - `.confirmation-step__cta:disabled` — opacity 0.6, cursor wait
  - `.confirmation-step__success-icon` — large size, with scale-in animation
  - `.confirmation-step__success-message` — font-size-xl, text center
  - `.confirmation-step__new-btn` — outline button style (like menu-btn in WelcomeStep)
  - `@keyframes scaleIn` — from `scale(0) opacity(0)` to `scale(1) opacity(1)` for check icon entrance
- **CSS VARS**: Use only existing custom properties from index.css
- **BEM NAMING**: All classes follow `confirmation-step__element--modifier` pattern
- **VALIDATE**: File created (CSS doesn't type-check, validated at build)

### Task 6: EDIT `src/booking/steps/StepRenderer.tsx` — Wire ConfirmationStep

- **ACTION**: Replace placeholder with actual ConfirmationStep import and render
- **EDIT imports**: Add `import { ConfirmationStep } from './ConfirmationStep.tsx'`
- **EDIT case**: Replace the `case Step.Confirmation:` block:

  **FROM:**
  ```tsx
  case Step.Confirmation:
    return (
      <p style={{ color: 'var(--color-text)', textAlign: 'center', padding: 'var(--space-xl)' }}>
        Confirmation — Phase 3
      </p>
    )
  ```

  **TO:**
  ```tsx
  case Step.Confirmation:
    return <ConfirmationStep />
  ```
- **VALIDATE**: `npx tsc --noEmit && npm run lint && npm run build`

---

## Testing Strategy

### Static Analysis (primary validation)

| Check | Command | Validates |
|-------|---------|-----------|
| TypeScript compilation | `npx tsc --noEmit` | All types, imports, new i18n keys match |
| ESLint | `npm run lint` | React hooks rules, no refs in render |
| Full build | `npm run build` | tsc + vite build succeeds |

### Edge Cases Checklist

- [ ] All 4 booking fields are non-null at Confirmation (guaranteed by reducer flow)
- [ ] Service name lookup handles missing service gracefully (fallback to ID)
- [ ] Date formatting uses `T00:00:00` suffix to avoid timezone issues
- [ ] Submit button disables during simulated submission
- [ ] Success state hides "Confirm" button and shows "New reservation" instead
- [ ] RESET dispatches correctly from success state (returns to Welcome)
- [ ] GO_BACK works from review mode (before confirming)
- [ ] CheckCircleIcon has `aria-hidden="true"` for accessibility
- [ ] No semicolons in any new TypeScript
- [ ] All CSS uses existing custom properties
- [ ] `import type` used for type-only imports where needed
- [ ] New i18n keys added to types.ts, es.ts, AND en.ts

---

## Validation Commands

### Level 1: STATIC_ANALYSIS

```bash
npx tsc --noEmit && npm run lint
```

**EXPECT**: Exit 0, no errors or warnings

### Level 2: FULL_BUILD

```bash
npm run build
```

**EXPECT**: Exit 0, produces `dist/` with compiled output

### Level 3: VISUAL_VERIFICATION

```bash
npm run build && npm run preview
```

**EXPECT**: Open in browser — navigate through all 5 steps, then:
- Confirmation shows summary with all 4 fields formatted correctly
- "Confirmar reserva" button is prominent and clickable
- Clicking confirm → brief disabled state → success view with animated check
- "Nueva reserva" button returns to Welcome step
- Back button works from confirmation review (before confirming)
- Language toggle updates all confirmation text

---

## Acceptance Criteria

- [ ] All 7 files created/modified as specified
- [ ] `npm run build` exits 0
- [ ] `npm run lint` exits 0
- [ ] ConfirmationStep shows summary with guest count, formatted date, service name, time
- [ ] "Confirmar reserva" button triggers simulated submission
- [ ] Success state shows animated check icon + "Reserva confirmada"
- [ ] "Nueva reserva" button dispatches RESET, returns to Welcome
- [ ] Back button works from review mode, hidden concept in success mode
- [ ] New i18n keys work in both Spanish and English
- [ ] CheckCircleIcon added to Icons.tsx following existing pattern
- [ ] Code style: no semicolons, BEM CSS, no enums, `import type` for types

---

## Completion Checklist

- [ ] All 6 tasks completed in dependency order
- [ ] Each task validated immediately after completion
- [ ] Level 1: Static analysis (tsc + lint) passes
- [ ] Level 2: Full build succeeds
- [ ] Level 3: Visual verification in preview mode
- [ ] All acceptance criteria met

---

## Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| setTimeout in click handler flagged by ESLint | Low | Low | setTimeout in event handlers is fine (not in render or effect) |
| Non-null assertions on BookingState fields | Low | Low | Safe — reducer guarantees all fields set before Confirmation. Document with comments. |
| CheckCircleIcon SVG doesn't match theme | Low | Low | Use `stroke="currentColor"` — inherits text color from parent |
| Success animation doesn't replay on re-visit | Low | Low | key={currentStep} in App.tsx re-mounts on each transition |

---

## Notes

### Design Decisions

1. **Local state over reducer state for isConfirmed**: The confirmation/submission state is UI-only and doesn't need to persist in the booking reducer. Using `useState` keeps the reducer clean and focused on booking data. Phase 5 can refactor to reducer state if backend integration needs it.

2. **Simulated 600ms delay**: Provides visual feedback that "something happened" without a real backend. The delay is short enough to not frustrate but long enough to notice. Phase 4's backend will replace this with real async submission.

3. **`<dl>` for summary**: Semantic HTML for key-value pairs. Better accessibility than div-based layouts. Screen readers announce label/value relationships automatically.

4. **No BackButton in success mode**: After confirming, going "back" doesn't make sense. The ConfirmationStep can signal this by either: (a) conditionally hiding the BackButton, or (b) having RESET as the only navigation option. Since BackButton is in App.tsx and reads currentStep, the simplest approach is to let it remain visible but users will use "Nueva reserva" naturally. The back button still works and takes them to TimeSlot, which is valid behavior if they want to change their time after seeing the confirmation summary but before a real backend submit.

5. **No new reducer actions**: RESET already handles the "start over" case. A CONFIRM_BOOKING action would only be useful with backend integration (Phase 5). Avoiding unnecessary reducer changes keeps this phase minimal.
