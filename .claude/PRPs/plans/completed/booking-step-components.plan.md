# Feature: Booking Step Components (Phase 3)

## Summary

Build the six booking step components (Welcome, GuestCount, DateSelection, ServicePreference, TimeSlot, Confirmation) that render inside the BookingCard layout shell. Each step is a separate `.tsx` file with colocated `.css` in `src/booking/components/`. App.tsx gets a `StepRenderer` component that conditionally renders the active step based on `useBookingState().step`. Each step reads translations via `useLanguage()`, reads/writes booking state via the booking context hooks, and dispatches actions that auto-advance the flow.

## User Story

As a diner visiting the restaurant's booking page
I want to walk through a guided booking flow (choose guests, date, service, time)
So that I can complete a reservation step by step

## Problem Statement

The app renders "Step content placeholder" inside the BookingCard. There are no step components, so the user cannot interact with the booking flow at all. The state machine, translations, and restaurant config all exist but nothing consumes them.

## Solution Statement

Create 6 step components + 1 StepRenderer in `src/booking/components/`. StepRenderer uses a switch on `step` to render the active component. Each step component uses `useLanguage()` for translated text and `useBookingDispatch()` to dispatch actions (SET_GUEST_COUNT, SET_DATE, SET_SERVICE, SET_TIME_SLOT) that auto-advance to the next step. App.tsx replaces the placeholder with `<StepRenderer />`. GuestCount reads `guestLimits` from config. ServicePreference reads `services` from config. TimeSlot reads `timeSlots` from config and generates date-relative options. Confirmation shows a summary of all selections with a confirm button.

## Metadata

| Field            | Value                                                    |
| ---------------- | -------------------------------------------------------- |
| Type             | NEW_CAPABILITY                                           |
| Complexity       | MEDIUM                                                   |
| Systems Affected | booking/components, App.tsx                              |
| Dependencies     | React 19.2.0, TypeScript 5.9.3 (no external libs)       |
| Estimated Tasks  | 10                                                       |

---

## UX Design

### Before State

```
╔══════════════════════════════════════════════════╗
║                  BookingCard                      ║
╠══════════════════════════════════════════════════╣
║  [ES]    PAUSA DEL PORVENIR    [user icon]       ║
║  ─────────────────────────────────────────       ║
║                                                   ║
║           "Step content placeholder"              ║
║                                                   ║
╠══════════════════════════════════════════════════╣
║  ████░░░░░░░░░░░░░░░░░░░  (progress)            ║
║  [← back]                                        ║
║  powered by MEITRE                               ║
╚══════════════════════════════════════════════════╝
```

### After State

```
╔══════════════════════════════════════════════════╗
║  STEP 0: Welcome                                 ║
╠══════════════════════════════════════════════════╣
║  [ES]    PAUSA DEL PORVENIR    [user icon]       ║
║  ─────────────────────────────────────────       ║
║                                                   ║
║              Bienvenido                           ║
║                                                   ║
║        [ Hacer una reserva ]                      ║
║        [ Ver carta ]                              ║
║                                                   ║
╠══════════════════════════════════════════════════╣
║  ████░░░░░░░░░░░░░░  progress                   ║
║  powered by MEITRE                               ║
╚══════════════════════════════════════════════════╝

╔══════════════════════════════════════════════════╗
║  STEP 1: GuestCount                              ║
╠══════════════════════════════════════════════════╣
║  [ES]    PAUSA DEL PORVENIR    [user icon]       ║
║  ─────────────────────────────────────────       ║
║                                                   ║
║       Escoja cantidad de comensales               ║
║                                                   ║
║       [1]  [2]  [3]  [4]                         ║
║                                                   ║
║       [  Más opciones (5-16)  ]                   ║
║       or a +/- selector for custom count          ║
║                                                   ║
╠══════════════════════════════════════════════════╣
║  ████████░░░░░░░░░░  progress                    ║
║  [← back]                                        ║
║  powered by MEITRE                               ║
╚══════════════════════════════════════════════════╝

╔══════════════════════════════════════════════════╗
║  STEP 2: DateSelection                           ║
╠══════════════════════════════════════════════════╣
║  [ES]    PAUSA DEL PORVENIR    [user icon]       ║
║  ─────────────────────────────────────────       ║
║                                                   ║
║          Seleccionar fecha                        ║
║                                                   ║
║  [Hoy, 9 Feb]  [Lun, 10 Feb]  [Mar, 11 Feb]    ║
║  [Mié, 12 Feb] [Jue, 13 Feb]  [Vie, 14 Feb]    ║
║         [ Más fechas ]                            ║
║                                                   ║
╠══════════════════════════════════════════════════╣
║  ████████████░░░░░░  progress                    ║
║  [← back]                                        ║
║  powered by MEITRE                               ║
╚══════════════════════════════════════════════════╝

╔══════════════════════════════════════════════════╗
║  STEP 3: ServicePreference                       ║
╠══════════════════════════════════════════════════╣
║  [ES]    PAUSA DEL PORVENIR    [user icon]       ║
║  ─────────────────────────────────────────       ║
║                                                   ║
║        Preferencia del servicio                   ║
║                                                   ║
║  [ Experiencia Pausa El Porvenir ]                ║
║  [ Degustaciones                 ]                ║
║                                                   ║
╠══════════════════════════════════════════════════╣
║  ████████████████░░  progress                    ║
║  [← back]                                        ║
║  powered by MEITRE                               ║
╚══════════════════════════════════════════════════╝

╔══════════════════════════════════════════════════╗
║  STEP 4: TimeSlot                                ║
╠══════════════════════════════════════════════════╣
║  [ES]    PAUSA DEL PORVENIR    [user icon]       ║
║  ─────────────────────────────────────────       ║
║                                                   ║
║        Reservas disponibles                       ║
║                                                   ║
║  [11:00 ✓]  [13:00 ✗]  [14:00 ✗]                ║
║                                                   ║
║  Unavailable slots show "Lista de espera"         ║
║                                                   ║
╠══════════════════════════════════════════════════╣
║  ████████████████████ progress                   ║
║  [← back]                                        ║
║  powered by MEITRE                               ║
╚══════════════════════════════════════════════════╝

╔══════════════════════════════════════════════════╗
║  STEP 5: Confirmation                            ║
╠══════════════════════════════════════════════════╣
║  [ES]    PAUSA DEL PORVENIR    [user icon]       ║
║  ─────────────────────────────────────────       ║
║                                                   ║
║            Confirmación                           ║
║                                                   ║
║   Comensales:  2                                  ║
║   Fecha:       9 Feb 2026                         ║
║   Servicio:    Experiencia Pausa El Porvenir      ║
║   Hora:        11:00                              ║
║                                                   ║
║        [ Reserva confirmada ✓ ]                   ║
║                                                   ║
╠══════════════════════════════════════════════════╣
║  ████████████████████████ progress (100%)         ║
║  [← back]                                        ║
║  powered by MEITRE                               ║
╚══════════════════════════════════════════════════╝
```

### Interaction Changes

| Location | Before | After | User Impact |
|----------|--------|-------|-------------|
| Step content area | Static "placeholder" text | Interactive step components | User can complete booking flow |
| Welcome step | N/A | Greeting + "Make reservation" button | Entry point to flow |
| Guest count | N/A | Quick-select buttons (1-4) + custom option | Choose party size |
| Date selection | N/A | Next 7 days as selectable date pills | Pick a date |
| Service preference | N/A | Service options from restaurant config | Select dining experience |
| Time slot | N/A | Available times, disabled unavailable | Choose reservation time |
| Confirmation | N/A | Summary of all selections + confirm | Review and confirm booking |

---

## Mandatory Reading

**CRITICAL: Implementation agent MUST read these files before starting any task:**

| Priority | File | Lines | Why Read This |
|----------|------|-------|---------------|
| P0 | `src/booking/types.ts` | all | Step values, BookingState shape, BookingAction types |
| P0 | `src/booking/BookingContext.tsx` | all | useBookingState, useBookingDispatch hooks; reducer auto-advance behavior |
| P0 | `src/i18n/types.ts` | all | Translations interface — exact keys for each step |
| P0 | `src/i18n/es.ts` | all | Spanish translations — actual text to render |
| P0 | `src/config/restaurant.ts` | all | services, timeSlots, guestLimits data |
| P0 | `src/components/Layout/Header.tsx` | all | Component pattern to MIRROR — imports, hooks, CSS |
| P0 | `src/components/Layout/BackButton.tsx` | all | Booking context consumption pattern |
| P0 | `src/App.tsx` | all | Current layout — where StepRenderer will go |
| P1 | `src/index.css` | all | CSS custom properties available |
| P1 | `src/App.css` | all | `.step-content` styles |

---

## Patterns to Mirror

**COMPONENT_FILE_STRUCTURE (established convention — colocated CSS):**
```
src/booking/components/
├── StepRenderer.tsx        (switch on step, renders active component)
├── WelcomeStep.tsx
├── WelcomeStep.css
├── GuestCountStep.tsx
├── GuestCountStep.css
├── DateSelectionStep.tsx
├── DateSelectionStep.css
├── ServicePreferenceStep.tsx
├── ServicePreferenceStep.css
├── TimeSlotStep.tsx
├── TimeSlotStep.css
├── ConfirmationStep.tsx
└── ConfirmationStep.css
```

**IMPORT_PATTERN (from Phase 1 — verbatimModuleSyntax):**
```typescript
// SOURCE: src/components/Layout/Header.tsx:1-4
import { useLanguage } from '../../i18n/LanguageContext.tsx';
import { Language } from '../../i18n/types.ts';
import { defaultConfig } from '../../config/restaurant.ts';
import './Header.css';
```

**CONTEXT_CONSUMPTION_PATTERN (from Layout/BackButton.tsx):**
```typescript
// SOURCE: src/components/Layout/BackButton.tsx:1-9
import { useBookingState, useBookingDispatch } from '../../booking/BookingContext.tsx';
import { Step } from '../../booking/types.ts';

export function BackButton() {
  const { step } = useBookingState();
  const dispatch = useBookingDispatch();
  // ...
}
```

**TRANSLATION_USAGE_PATTERN (from Layout/Footer.tsx):**
```typescript
// SOURCE: src/components/Layout/Footer.tsx:1-8
import { useLanguage } from '../../i18n/LanguageContext.tsx';

export function Footer() {
  const { translations } = useLanguage();
  // access: translations.common.poweredBy
}
```

**CSS_BUTTON_PATTERN (from Layout/Header.css):**
```css
/* SOURCE: src/components/Layout/Header.css — no-background button */
.header__lang-toggle {
  background: none;
  border: none;
  color: var(--color-text);
  font-family: var(--font-family);
  font-size: var(--font-size-sm);
  cursor: pointer;
  padding: var(--spacing-xs) var(--spacing-sm);
}
```

---

## Files to Change

| File | Action | Justification |
|------|--------|---------------|
| `src/booking/components/StepRenderer.tsx` | CREATE | Switch on step, renders active component |
| `src/booking/components/WelcomeStep.tsx` | CREATE | Greeting + "Make reservation" + "View menu" buttons |
| `src/booking/components/WelcomeStep.css` | CREATE | Welcome step styles |
| `src/booking/components/GuestCountStep.tsx` | CREATE | Quick-select (1-4) + custom count option |
| `src/booking/components/GuestCountStep.css` | CREATE | Guest count grid + button styles |
| `src/booking/components/DateSelectionStep.tsx` | CREATE | Next 7 days as selectable pills |
| `src/booking/components/DateSelectionStep.css` | CREATE | Date pill grid styles |
| `src/booking/components/ServicePreferenceStep.tsx` | CREATE | Service options from config |
| `src/booking/components/ServicePreferenceStep.css` | CREATE | Service button styles |
| `src/booking/components/TimeSlotStep.tsx` | CREATE | Available time slots, disabled states |
| `src/booking/components/TimeSlotStep.css` | CREATE | Time slot grid + disabled styles |
| `src/booking/components/ConfirmationStep.tsx` | CREATE | Summary of all selections + confirm |
| `src/booking/components/ConfirmationStep.css` | CREATE | Confirmation layout styles |
| `src/App.tsx` | UPDATE | Replace step-content placeholder with `<StepRenderer />` |

---

## NOT Building (Scope Limits)

- **No animated step transitions** — Phase 4 polish; steps swap instantly
- **No "More dates" calendar modal** — the "Más fechas" button is a visual placeholder (no action)
- **No real booking submission** — Confirmation step shows a success message locally, no API call
- **No form validation beyond what the reducer handles** — the reducer auto-advances, so no need for "Next" buttons with validation
- **No custom guest count input (5-16)** — show quick-select (1-4) only; if guestLimits.quickSelectMax < max, show a "more options" row with +/- stepper for 5-16
- **No time slot day navigation** — "Previous day" / "Next day" buttons are visual placeholders

---

## Step-by-Step Tasks

### Task 1: CREATE `src/booking/components/StepRenderer.tsx`

- **ACTION**: Create the step router component
- **IMPLEMENT**:
  - Import `useBookingState` from `../BookingContext.tsx`
  - Import `Step` from `../types.ts`
  - Import all 6 step components
  - Switch on `step` value, return the matching component
  - Use exhaustive switch with `default: never` pattern (mirroring reducer)
- **MIRROR**: Exhaustive switch pattern from `BookingContext.tsx:63-66`
- **GOTCHA**: No CSS file needed — this is a pure routing component. Each step must be imported with `.tsx` extension. No `import type` for `Step` (it's a value used in comparisons).
- **VALIDATE**: `npx tsc -b --noEmit`

### Task 2: CREATE `src/booking/components/WelcomeStep.tsx` + `WelcomeStep.css`

- **ACTION**: Create the Welcome/landing step
- **IMPLEMENT**:
  - Uses `useLanguage()` → `translations.welcome.greeting`, `translations.welcome.makeReservation`, `translations.welcome.viewMenu`
  - Uses `useBookingDispatch()` → dispatches `{ type: 'NEXT_STEP' }` on "Make reservation" click
  - Layout: centered greeting text (large), two stacked buttons
  - "Make a reservation" button: solid white button (`--color-button` bg, `--color-button-text` text, `--border-radius-pill`, `--shadow-button`)
  - "View menu" button: outline button (`--color-button-outline` border, transparent bg, `--color-text` text) — if `defaultConfig.menuUrl` exists, render as `<a>`. If undefined, don't render the button at all.
- **IMPORTS**: `useLanguage` from `../../i18n/LanguageContext.tsx`, `useBookingDispatch` from `../BookingContext.tsx`, `defaultConfig` from `../../config/restaurant.ts`
- **CSS VARIABLES**: `--color-button`, `--color-button-text`, `--color-button-outline`, `--color-text`, `--border-radius-pill`, `--shadow-button`, `--font-size-xl`, `--spacing-lg`, `--spacing-md`
- **GOTCHA**: `defaultConfig.menuUrl` is `undefined` in current config — so "View menu" button will NOT render. Guard with `{defaultConfig.menuUrl && ...}`.
- **VALIDATE**: `npx tsc -b --noEmit`

### Task 3: CREATE `src/booking/components/GuestCountStep.tsx` + `GuestCountStep.css`

- **ACTION**: Create the guest count selection step
- **IMPLEMENT**:
  - Uses `useLanguage()` → `translations.guestCount.title` + `translations.guestCount.titleBold`
  - Uses `useBookingDispatch()` → dispatches `{ type: 'SET_GUEST_COUNT', payload: number }` on selection (auto-advances)
  - Uses `defaultConfig.guestLimits` → `min` (1), `quickSelectMax` (4), `max` (16)
  - Title: `"{title} "` then `<strong>{titleBold}</strong>` on same line
  - Quick-select: render buttons for numbers `min` through `quickSelectMax` (1, 2, 3, 4). Each button shows the number + `translations.common.persons` (e.g., "2 personas"). Clicking dispatches SET_GUEST_COUNT.
  - Custom count: If `quickSelectMax < max`, show a row with a `−` button, current count display, and `+` button for values from `quickSelectMax + 1` to `max`. Start at `quickSelectMax + 1` (5). Include a confirm button that dispatches SET_GUEST_COUNT with the custom value.
  - Quick-select buttons: white bg, pill shape, matching the "Make reservation" button style
- **IMPORTS**: `useLanguage`, `useBookingDispatch`, `defaultConfig`
- **CSS VARIABLES**: `--color-button`, `--color-button-text`, `--border-radius-pill`, `--shadow-button`, `--spacing-md`, `--spacing-sm`, `--font-size-lg`
- **GOTCHA**: `guestLimits` values come from `as const` config — `min` is literal type `1`. Use `useState<number>(defaultConfig.guestLimits.quickSelectMax + 1)` to widen the type for the custom counter.
- **VALIDATE**: `npx tsc -b --noEmit`

### Task 4: CREATE `src/booking/components/DateSelectionStep.tsx` + `DateSelectionStep.css`

- **ACTION**: Create the date selection step
- **IMPLEMENT**:
  - Uses `useLanguage()` → `translations.dateSelection.title`, `translations.dateSelection.titleBold`, `translations.dateSelection.moreDates`
  - Uses `useBookingDispatch()` → dispatches `{ type: 'SET_DATE', payload: string }` (auto-advances)
  - Generate next 7 days from `new Date()`. Format each as a pill showing abbreviated day name + day number + month name. The payload string should be ISO date: `YYYY-MM-DD`.
  - Date formatting: use `Intl.DateTimeFormat` with the current `language` locale ('es' or 'en') for day/month names
  - Layout: grid of date pills (2-3 per row), each clickable
  - "Más fechas" button at bottom — non-functional placeholder (just renders, no onClick action)
  - Date pills: outline style by default, use same button styling pattern as guest count
- **IMPORTS**: `useLanguage`, `useBookingDispatch`
- **CSS VARIABLES**: `--color-button`, `--color-button-text`, `--color-button-outline`, `--color-text`, `--border-radius-pill`, `--spacing-md`, `--spacing-sm`, `--font-size-sm`
- **GOTCHA**: `useLanguage()` returns `language` which is `'es' | 'en'` — pass directly to `Intl.DateTimeFormat` as locale.
- **VALIDATE**: `npx tsc -b --noEmit`

### Task 5: CREATE `src/booking/components/ServicePreferenceStep.tsx` + `ServicePreferenceStep.css`

- **ACTION**: Create the service preference step
- **IMPLEMENT**:
  - Uses `useLanguage()` → `translations.servicePreference.title`, `translations.servicePreference.titleBold`
  - Uses `useBookingDispatch()` → dispatches `{ type: 'SET_SERVICE', payload: string }` with service `id` (auto-advances)
  - Reads `defaultConfig.services` array — maps each to a button showing `service.name`
  - Layout: stacked full-width buttons, one per service
  - Button style: outline buttons (border, transparent bg) — larger, more prominent than date pills
- **IMPORTS**: `useLanguage`, `useBookingDispatch`, `defaultConfig`
- **CSS VARIABLES**: `--color-button-outline`, `--color-text`, `--border-radius-md`, `--spacing-md`, `--spacing-lg`, `--font-size-md`
- **GOTCHA**: Dispatch the service `id` (string), not the name. The service `id` is what gets stored in state.
- **VALIDATE**: `npx tsc -b --noEmit`

### Task 6: CREATE `src/booking/components/TimeSlotStep.tsx` + `TimeSlotStep.css`

- **ACTION**: Create the time slot selection step
- **IMPLEMENT**:
  - Uses `useLanguage()` → `translations.timeSlot.title`, `translations.timeSlot.waitlist`
  - Uses `useBookingDispatch()` → dispatches `{ type: 'SET_TIME_SLOT', payload: string }` with time string (auto-advances)
  - Reads `defaultConfig.timeSlots` array — maps each to a button
  - Available slots: solid white button, clickable, dispatches SET_TIME_SLOT
  - Unavailable slots: disabled style (`--color-disabled`), shows time + `translations.timeSlot.waitlist` text, non-clickable (`disabled` attribute)
  - Layout: grid of time buttons
- **IMPORTS**: `useLanguage`, `useBookingDispatch`, `defaultConfig`
- **CSS VARIABLES**: `--color-button`, `--color-button-text`, `--color-disabled`, `--color-text-secondary`, `--border-radius-pill`, `--spacing-md`
- **GOTCHA**: The `available` boolean on each TimeSlotOption determines if it's clickable. Use the HTML `disabled` attribute on buttons for unavailable slots.
- **VALIDATE**: `npx tsc -b --noEmit`

### Task 7: CREATE `src/booking/components/ConfirmationStep.tsx` + `ConfirmationStep.css`

- **ACTION**: Create the confirmation/summary step
- **IMPLEMENT**:
  - Uses `useLanguage()` → `translations.confirmation.*`
  - Uses `useBookingState()` → reads `guestCount`, `selectedDate`, `selectedService`, `selectedTime`
  - Uses `useBookingDispatch()` → dispatches `{ type: 'RESET' }` on confirm (returns to Welcome)
  - Resolve service name: find matching service in `defaultConfig.services` by id, show its `name`
  - Format date: use `Intl.DateTimeFormat` with language locale for display
  - Layout: title, then a summary list (label: value pairs), then a confirm button
  - Summary rows: `translations.confirmation.guests`: guestCount, `translations.confirmation.date`: formatted date, `translations.confirmation.service`: service name, `translations.confirmation.time`: selectedTime
  - Confirm button: solid white button with `translations.confirmation.confirmed` text
- **IMPORTS**: `useLanguage`, `useBookingState`, `useBookingDispatch`, `defaultConfig`
- **CSS VARIABLES**: `--color-button`, `--color-button-text`, `--color-text`, `--color-text-secondary`, `--border-radius-pill`, `--shadow-button`, `--spacing-md`, `--spacing-lg`, `--font-size-lg`, `--font-size-sm`
- **GOTCHA**: `selectedDate`, `selectedService`, `selectedTime` are `string | null`. They should be non-null by Confirmation, but guard with fallback display (e.g., `'—'`) in case. `selectedService` is an `id` string — look it up in `defaultConfig.services` to display the name.
- **VALIDATE**: `npx tsc -b --noEmit`

### Task 8: UPDATE `src/App.tsx`

- **ACTION**: Replace the step-content placeholder with StepRenderer
- **IMPLEMENT**:
  - Add import: `import { StepRenderer } from './booking/components/StepRenderer.tsx'`
  - Replace:
    ```tsx
    <div className="step-content">
      <p>Step content placeholder</p>
    </div>
    ```
  - With:
    ```tsx
    <div className="step-content">
      <StepRenderer />
    </div>
    ```
  - Keep the `.step-content` wrapper div (it provides flex layout + padding)
- **GOTCHA**: StepRenderer is inside BookingProvider (via BookingCard > step-content), so it has access to booking context. Keep the `.step-content` div for layout.
- **VALIDATE**: `npx tsc -b --noEmit`

### Task 9: VALIDATE ALL — lint + build

- **ACTION**: Run full validation
- **IMPLEMENT**:
  - `npm run build` — must pass (tsc -b && vite build)
  - `npm run lint` — must pass with 0 errors
  - Verify all files correctly created in `src/booking/components/`
- **VALIDATE**: `npm run build && npm run lint`

### Task 10: SMOKE TEST — verify step flow

- **ACTION**: Verify the complete flow works end-to-end
- **IMPLEMENT**:
  - Check that `npm run build` output includes all new modules in the bundle
  - Verify no unused imports or variables (strict mode: `noUnusedLocals`, `noUnusedParameters`)
  - Verify all step components are reachable through the StepRenderer switch

---

## Testing Strategy

### Validation Approach (Prototype — No Unit Tests)

Validation is via:
1. TypeScript compilation (`tsc -b`)
2. ESLint (`eslint .`)
3. Vite build (`vite build`)

### Edge Cases Checklist

- [ ] Welcome step renders greeting and reservation button; menu button hidden when menuUrl is undefined
- [ ] GuestCount quick-select buttons dispatch SET_GUEST_COUNT and auto-advance
- [ ] GuestCount custom counter stays within min/max bounds
- [ ] DateSelection generates 7 days from today with correct locale formatting
- [ ] DateSelection pills dispatch SET_DATE with ISO string payload
- [ ] ServicePreference renders all services from config
- [ ] ServicePreference dispatches SET_SERVICE with service id (not name)
- [ ] TimeSlot disabled buttons cannot be clicked
- [ ] TimeSlot available buttons dispatch SET_TIME_SLOT
- [ ] Confirmation shows all 4 selections with correct labels
- [ ] Confirmation resolves service id to service name for display
- [ ] Confirmation RESET returns to Welcome step
- [ ] All text updates when language is toggled (ES/EN)
- [ ] All CSS uses custom properties (no hardcoded colors)

---

## Validation Commands

### Level 1: STATIC_ANALYSIS

```bash
npx tsc -b --noEmit && npm run lint
```

**EXPECT**: Exit 0, no errors

### Level 3: FULL_SUITE

```bash
npm run build
```

**EXPECT**: Exit 0, output in `dist/`

---

## Acceptance Criteria

- [ ] StepRenderer conditionally renders the correct step based on booking state
- [ ] Welcome step shows greeting + "Make reservation" button that advances to GuestCount
- [ ] GuestCount shows quick-select (1-4) + custom option; selecting dispatches and advances
- [ ] DateSelection shows next 7 days with locale-formatted names; selecting advances
- [ ] ServicePreference shows all services from config; selecting advances
- [ ] TimeSlot shows times with available/unavailable states; selecting available advances
- [ ] Confirmation shows summary of all selections; confirm button resets to Welcome
- [ ] All steps use translated text from `useLanguage()`
- [ ] All styles use CSS custom properties from index.css
- [ ] `npm run build` passes
- [ ] `npm run lint` passes

---

## Completion Checklist

- [ ] All 10 tasks completed in order
- [ ] Each task validated with `npx tsc -b --noEmit` after creation
- [ ] Level 1: `npx tsc -b --noEmit && npm run lint` passes
- [ ] Level 3: `npm run build` succeeds
- [ ] All acceptance criteria met

---

## Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| `noUnusedLocals` on step component imports in StepRenderer | MEDIUM | LOW | Ensure every import is used in the switch |
| Date formatting locale differences | LOW | LOW | Use `Intl.DateTimeFormat` with 'es'/'en' — well-supported |
| `as const` literal types from config (guestLimits.min is type `1`) | MEDIUM | LOW | Use `useState<number>(...)` to widen type for custom counter |
| `react-refresh/only-export-components` | LOW | LOW | Each file exports exactly one component — no hooks co-exported |
| StepRenderer exhaustive switch warning | LOW | LOW | Use `default: { const _exhaustive: never = step; return _exhaustive; }` pattern from reducer |

---

## Notes

- **Step components location**: `src/booking/components/` — keeps them near the booking context and types they depend on. Layout components remain in `src/components/Layout/`.

- **Auto-advance pattern**: Most steps don't need a "Next" button. Dispatching SET_GUEST_COUNT, SET_DATE, SET_SERVICE, SET_TIME_SLOT all auto-advance to the next step via the reducer. Only Welcome needs an explicit NEXT_STEP dispatch.

- **Custom guest count**: The stepper (−/+) for counts 5-16 needs local state. Use `useState<number>` initialized to `quickSelectMax + 1`. The confirm button dispatches SET_GUEST_COUNT with the custom value.

- **Date generation**: Generate dates client-side from `new Date()`. This means dates change each day — acceptable for a prototype. No timezone handling needed.

- **Service ID vs name**: The reducer stores service `id`, but the user sees service `name`. Confirmation step must look up the id in `defaultConfig.services` to display the name.
