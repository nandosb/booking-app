# Feature: Booking Flow Steps

## Summary

Implement the core 5-step booking wizard: WelcomeStep, GuestCountStep, DateSelectionStep, ServicePreferenceStep, and TimeSlotStep, plus a StepRenderer switch and mock data utilities. The user will be able to navigate through all steps, make selections, go back, and see their choices persist. Step transitions animate with directional slide (forward/back). This phase fills in the `step-content` placeholder from Phase 1 with real interactive content.

## User Story

As a diner visiting a restaurant's website
I want to select my guest count, preferred date, service type, and time slot through a guided flow
So that I can build my reservation step by step with clear progress and the ability to go back

## Problem Statement

Phase 1 created the booking card shell with Header, ProgressBar, BackButton, and Footer — but the `step-content` area is a static placeholder. The reducer and context exist but nothing dispatches actions. Diners cannot interact with the widget. Phase 2 turns the skeleton into a functional 5-step wizard.

## Solution Statement

Build 5 step components that read booking state via `useBookingState()` and dispatch actions via `useBookingDispatch()`. A `StepRenderer` component switches on `currentStep` to render the active step. Mock data utilities generate available dates and time slots deterministically. App.tsx is updated to use `key={currentStep}` on the step-content wrapper so CSS animations replay on each step transition.

## Metadata

| Field            | Value                                             |
| ---------------- | ------------------------------------------------- |
| Type             | NEW_CAPABILITY                                    |
| Complexity       | MEDIUM-HIGH                                       |
| Systems Affected | src/booking/steps/, src/mock/, src/App.tsx, src/App.css |
| Dependencies     | Phase 1 (complete): BookingContext, bookingReducer, types, i18n, Icons, restaurant config |
| Estimated Tasks  | 10                                                |

---

## UX Design

### Before State

```
╔═══════════════════════════════════════════════════════════╗
║                     CURRENT STATE                        ║
╠═══════════════════════════════════════════════════════════╣
║                                                          ║
║   ┌──────────────────────────────────────────────────┐   ║
║   │  Header (lang | Pausa del Porvenir | user)       │   ║
║   │  ┌──────────────────────────────────────────┐    │   ║
║   │  │     "Step content placeholder"            │    │   ║
║   │  │     (static text, no interaction)         │    │   ║
║   │  └──────────────────────────────────────────┘    │   ║
║   └──────────────────────────────────────────────────┘   ║
║   ProgressBar (hidden on Welcome)                        ║
║   BackButton (hidden on Welcome)                         ║
║   Footer                                                 ║
║                                                          ║
║   PAIN_POINT: No steps rendered, no user interaction     ║
║                                                          ║
╚═══════════════════════════════════════════════════════════╝
```

### After State

```
╔═══════════════════════════════════════════════════════════╗
║                      AFTER STATE                         ║
╠═══════════════════════════════════════════════════════════╣
║                                                          ║
║   ┌──────────────────────────────────────────────────┐   ║
║   │  Header (lang | name + pills accumulate | user)  │   ║
║   │  ┌──────────────────────────────────────────┐    │   ║
║   │  │  StepRenderer (key={currentStep})         │    │   ║
║   │  │  ┌────────────────────────────────────┐   │    │   ║
║   │  │  │  Step 0: WelcomeStep               │   │    │   ║
║   │  │  │  "Bienvenido" + [Hacer una reserva]│   │    │   ║
║   │  │  │  ─── OR ───                        │   │    │   ║
║   │  │  │  Step 1: GuestCountStep            │   │    │   ║
║   │  │  │  [1] [2] [3] [4]  5+ [- 5 +]      │   │    │   ║
║   │  │  │  ─── OR ───                        │   │    │   ║
║   │  │  │  Step 2: DateSelectionStep         │   │    │   ║
║   │  │  │  ◄ [Mar.10] [Mié.11] [Jue.12] ►   │   │    │   ║
║   │  │  │  ─── OR ───                        │   │    │   ║
║   │  │  │  Step 3: ServicePreferenceStep     │   │    │   ║
║   │  │  │  [Experiencia...] [Degustaciones]  │   │    │   ║
║   │  │  │  ─── OR ───                        │   │    │   ║
║   │  │  │  Step 4: TimeSlotStep              │   │    │   ║
║   │  │  │  [11:00] [13:00] [14:00]           │   │    │   ║
║   │  │  │  ◄ Día anterior  Día siguiente ►   │   │    │   ║
║   │  │  └────────────────────────────────────┘   │    │   ║
║   │  └──────────────────────────────────────────┘    │   ║
║   └──────────────────────────────────────────────────┘   ║
║   ProgressBar (fills as steps advance)                   ║
║   ← BackButton (navigates back)                          ║
║   Footer                                                 ║
║                                                          ║
║   DATA_FLOW:                                             ║
║   User click → dispatch(action) → reducer updates state  ║
║   → StepRenderer re-renders next step                    ║
║   → Header pills update → ProgressBar advances           ║
║   → CSS animation plays (slideIn from direction)         ║
║                                                          ║
╚═══════════════════════════════════════════════════════════╝
```

### Interaction Changes

| Location | Before | After | User Impact |
|----------|--------|-------|-------------|
| step-content | Static placeholder text | Interactive step components | Full booking flow |
| Header pills | Always empty (no state) | Accumulate as selections are made | Sees selections at a glance |
| ProgressBar | Stuck at 0% | Advances with each step | Sees progress |
| BackButton | No effect (step never changes) | Navigates to previous step with animation | Can correct mistakes |
| Transitions | None | Slide left/right on step change | Smooth directional feedback |

---

## Mandatory Reading

**CRITICAL: Implementation agent MUST read these files before starting any task:**

| Priority | File | Why Read This |
|----------|------|---------------|
| P0 | `src/booking/types.ts` | Step values, BookingState shape, BookingAction union |
| P0 | `src/booking/bookingReducer.ts` | How each action advances steps and clears state |
| P0 | `src/booking/BookingContext.tsx` | `useBookingState()` and `useBookingDispatch()` API |
| P0 | `src/config/restaurant.ts` | `defaultConfig`: guestLimits, services, timeSlots, closedDays |
| P0 | `src/i18n/types.ts` | Translation keys available per step |
| P0 | `src/i18n/es.ts` | Exact Spanish text to render |
| P1 | `src/components/Icons.tsx` | Available icon components and their props |
| P1 | `src/index.css` | CSS custom properties to use in step CSS |
| P1 | `src/App.tsx` | Where StepRenderer will be inserted |
| P1 | `src/App.css` | Animation classes already defined |

---

## Patterns to Mirror

**STEP_COMPONENT_PATTERN (each step is a self-contained component):**
```typescript
// Each step reads state and dispatches actions:
import { useBookingState, useBookingDispatch } from '../BookingContext.tsx'
import { useI18n } from '../../i18n/I18nContext.tsx'
import { defaultConfig } from '../../config/restaurant.ts'
import './StepName.css'

export function StepName() {
  const state = useBookingState()
  const dispatch = useBookingDispatch()
  const { t } = useI18n()
  // ... render UI, handle clicks via dispatch
}
```

**STEP_TITLE_PATTERN (title + bold word from translations):**
```tsx
<h2 className="step-title">
  {t.guestCount.title} <strong>{t.guestCount.titleBold}</strong>
</h2>
```

**STEP_RENDERER_PATTERN (switch with exhaustive check):**
```typescript
switch (currentStep) {
  case Step.Welcome: return <WelcomeStep />
  case Step.GuestCount: return <GuestCountStep />
  // ...
  case Step.Confirmation: return <p>Confirmation placeholder</p>
  default: {
    const _exhaustive: never = currentStep
    return _exhaustive
  }
}
```

**KEY_ANIMATION_PATTERN (re-mount triggers CSS animation):**
```tsx
// In App.tsx — key changes = React unmounts/remounts = animation replays
<div
  key={state.currentStep}
  className={`step-content step-content--${state.direction}`}
>
  <StepRenderer />
</div>
```

**DISPATCH_ON_CLICK_PATTERN (immediate dispatch, no intermediate state):**
```tsx
// For quick-select options: dispatch directly on click
<button onClick={() => dispatch({ type: 'SET_GUEST_COUNT', payload: n })}>
  {n}
</button>
```

**CUSTOM_COUNTER_PATTERN (local state for 5+ guests):**
```tsx
// GuestCountStep uses local useState for custom counter
const [customCount, setCustomCount] = useState<number>(defaultConfig.guestLimits.quickSelectMax + 1)
// Must widen type with useState<number>(...) because quickSelectMax is literal type 4
```

**HORIZONTAL_SCROLL_PATTERN (date strip with refs):**
```tsx
// DateSelectionStep scrolls horizontally with useRef
const scrollRef = useRef<HTMLDivElement>(null)
const scrollBy = (amount: number) => scrollRef.current?.scrollBy({ left: amount, behavior: 'smooth' })
// NOTE: Only read ref.current in event handlers, NOT during render (ESLint rule)
```

**CSS_BEM_NAMING:**
```css
.welcome-step { }
.welcome-step__greeting { }
.welcome-step__button { }
.guest-count-step { }
.guest-count-step__quick-select { }
.guest-count-step__counter { }
.date-selection-step { }
.date-selection-step__strip { }
.date-selection-step__day { }
.date-selection-step__day--closed { }
.date-selection-step__day--selected { }
```

**NO_SEMICOLONS — match existing code style**

---

## Files to Change

| File | Action | Justification |
|------|--------|---------------|
| `src/mock/dates.ts` | CREATE | Date generation utility for DateSelectionStep |
| `src/mock/timeSlots.ts` | CREATE | Time slot generation with deterministic availability |
| `src/booking/steps/WelcomeStep.tsx` | CREATE | Welcome screen with greeting + CTA button |
| `src/booking/steps/WelcomeStep.css` | CREATE | Welcome step styles |
| `src/booking/steps/GuestCountStep.tsx` | CREATE | Quick-select (1-4) + custom counter (5+) |
| `src/booking/steps/GuestCountStep.css` | CREATE | Guest count step styles |
| `src/booking/steps/DateSelectionStep.tsx` | CREATE | Horizontal scrollable date strip |
| `src/booking/steps/DateSelectionStep.css` | CREATE | Date selection styles |
| `src/booking/steps/ServicePreferenceStep.tsx` | CREATE | Service option buttons from config |
| `src/booking/steps/ServicePreferenceStep.css` | CREATE | Service preference styles |
| `src/booking/steps/TimeSlotStep.tsx` | CREATE | Time grid + day navigation |
| `src/booking/steps/TimeSlotStep.css` | CREATE | Time slot styles |
| `src/booking/steps/StepRenderer.tsx` | CREATE | Switch component mapping step to component |
| `src/App.tsx` | EDIT | Replace placeholder with StepRenderer + key animation |
| `src/App.css` | EDIT | Add step-specific layout tweaks if needed |

---

## NOT Building (Scope Limits)

Explicit exclusions to prevent scope creep:

- **ConfirmationStep** — Phase 3 (StepRenderer returns placeholder for step 5)
- **Backend API calls** — Phase 4 (all data is mock/config-driven)
- **Email/SMS confirmation** — out of MVP scope
- **Real capacity/availability checks** — assume infinite capacity, mock availability
- **Mobile responsive breakpoints** — Phase 5 polish
- **Waitlist enrollment** — out of scope (render waitlist slots as visual-only in TimeSlot)
- **Calendar picker modal** ("More dates") — render button but no modal implementation in v1
- **View menu button** — render on Welcome but link to `menuUrl` if defined, no special handling

---

## Step-by-Step Tasks

Execute in order. Each task is atomic and independently verifiable.

### Task 1: CREATE `src/mock/dates.ts`

- **ACTION**: Create date generation utility
- **IMPLEMENT**:
  - `generateAvailableDates(startDate: Date, count: number, closedDays: number[]): DateInfo[]`
  - `DateInfo` type: `{ date: string, dayOfWeek: number, dayNumber: number, monthIndex: number, isClosed: boolean }`
  - `date` is ISO date string (`YYYY-MM-DD`) for use as reducer payload
  - `dayOfWeek` is 0-6 (Sunday-Saturday) for translation lookup: `t.days.short[dayOfWeek]`
  - `closedDays` is array of day numbers (0=Sunday) matching `defaultConfig.closedDays`
  - Generates `count` calendar days starting from `startDate`, marking closed days
  - All days are generated (including closed), so the strip shows "Cerrado" on closed days
- **PATTERN**: Pure function, no side effects, no React imports
- **VALIDATE**: `npx tsc --noEmit`

### Task 2: CREATE `src/mock/timeSlots.ts`

- **ACTION**: Create time slot generation utility with deterministic mock availability
- **IMPLEMENT**:
  - `TimeSlotInfo` type: `{ time: string, available: boolean, waitlist: boolean }`
  - `getTimeSlotsForDate(date: string, slots: TimeSlotOption[]): TimeSlotInfo[]`
    - Takes a date string and the restaurant's configured time slots
    - Uses a seeded hash of the date string to deterministically vary availability
    - Some slots are `available: true`, some `available: false`, some `waitlist: true`
    - Ensures at least 1 slot is always available for any open day
  - `getAdjacentDaySlots(date: string, slots: TimeSlotOption[], closedDays: number[]): { prevDate: string | null, prevSlots: TimeSlotInfo[], nextDate: string | null, nextSlots: TimeSlotInfo[] }`
    - Finds the previous and next open days (skipping closed days)
    - Returns their time slots for the adjacent-day preview in TimeSlotStep
  - Seeded PRNG: `function hashDate(date: string): number` — simple string hash for deterministic results
- **PATTERN**: Pure functions, deterministic output for same input
- **GOTCHA**: Import `TimeSlotOption` from `../../config/restaurant.ts` using `import type`
- **VALIDATE**: `npx tsc --noEmit`

### Task 3: CREATE `src/booking/steps/StepRenderer.tsx`

- **ACTION**: Create the step routing component
- **IMPLEMENT**:
  - Reads `useBookingState()` for `currentStep`
  - Switch statement mapping each `Step` value to its component
  - `Step.Welcome` → `<WelcomeStep />`
  - `Step.GuestCount` → `<GuestCountStep />`
  - `Step.DateSelection` → `<DateSelectionStep />`
  - `Step.ServicePreference` → `<ServicePreferenceStep />`
  - `Step.TimeSlot` → `<TimeSlotStep />`
  - `Step.Confirmation` → `<p style={{ color: 'var(--color-text)', textAlign: 'center', padding: 'var(--space-xl)' }}>Confirmation — Phase 3</p>` (temporary placeholder)
  - Exhaustive `never` check in default case
- **NOTE**: Create this BEFORE step components — it will have import errors until steps exist. That's OK; we validate after all steps are created.
- **NO CSS FILE**: This component is purely a switch, no markup of its own

### Task 4: CREATE `src/booking/steps/WelcomeStep.tsx` + `WelcomeStep.css`

- **ACTION**: Create the welcome/landing screen
- **IMPLEMENT**:
  - Reads `useI18n()` for translations, `useBookingDispatch()` for dispatch
  - Layout:
    - Greeting text: `t.welcome.greeting` ("Bienvenido") — large, centered
    - Subtitle: `t.welcome.subtitle` — smaller, secondary color
    - Primary CTA button: `t.welcome.makeReservation` ("Hacer una reserva") → dispatches `{ type: 'START_BOOKING' }`
    - Secondary button: `t.welcome.viewMenu` ("Ver carta") → links to `defaultConfig.menuUrl` if defined, otherwise hidden
  - CTA button styling: white background, dark text, pill-shaped, prominent shadow
  - Secondary button: outline style, same pill shape
- **CSS**: `.welcome-step`, `.welcome-step__greeting`, `.welcome-step__subtitle`, `.welcome-step__cta`, `.welcome-step__menu-btn`
- **VALIDATE**: `npx tsc --noEmit` (after Task 3 exists)

### Task 5: CREATE `src/booking/steps/GuestCountStep.tsx` + `GuestCountStep.css`

- **ACTION**: Create guest count selection with quick-select and custom counter
- **IMPLEMENT**:
  - Reads `useBookingState()`, `useBookingDispatch()`, `useI18n()`, `defaultConfig`
  - Step title: `t.guestCount.title` + `<strong>{t.guestCount.titleBold}</strong>`
  - **Quick-select grid** (1 through `defaultConfig.guestLimits.quickSelectMax`):
    - Circular buttons displaying the number
    - Clicking dispatches `{ type: 'SET_GUEST_COUNT', payload: n }` immediately
    - If `state.guestCount === n`, show as selected (white bg, dark text)
  - **"More" button** to expand custom counter (label: `${quickSelectMax}+`)
  - **Custom counter** (shown when "More" is expanded or guestCount > quickSelectMax):
    - `useState<number>(defaultConfig.guestLimits.quickSelectMax + 1)` — **must widen type with `<number>`**
    - MinusIcon button (disabled at `quickSelectMax + 1`), count display, PlusIcon button (disabled at max)
    - Confirm button that dispatches `{ type: 'SET_GUEST_COUNT', payload: customCount }`
  - **State management**: `useState<boolean>(false)` for `showCustom` toggle
- **CSS**: `.guest-count-step`, `.guest-count-step__title`, `.guest-count-step__grid`, `.guest-count-step__circle`, `.guest-count-step__circle--selected`, `.guest-count-step__more`, `.guest-count-step__counter`, `.guest-count-step__counter-btn`, `.guest-count-step__counter-value`, `.guest-count-step__confirm`
- **GOTCHA**: `quickSelectMax` from config is literal type `4` due to `as const` — widen with `useState<number>(...)` not `useState(config.value)`
- **VALIDATE**: `npx tsc --noEmit`

### Task 6: CREATE `src/booking/steps/DateSelectionStep.tsx` + `DateSelectionStep.css`

- **ACTION**: Create horizontal scrollable date strip
- **IMPLEMENT**:
  - Reads `useBookingState()`, `useBookingDispatch()`, `useI18n()`, `defaultConfig`
  - Step title: `t.dateSelection.title` + `<strong>{t.dateSelection.titleBold}</strong>`
  - **Date generation**: Call `generateAvailableDates(new Date(), 30, defaultConfig.closedDays)` — generate 30 days from today
  - **Horizontal scroll strip**:
    - Container with `overflow-x: auto`, `display: flex`, `gap`
    - Each date is a button showing: day name (short), day number, month name (short)
    - Use `t.days.short[date.dayOfWeek]` and `t.months.short[date.monthIndex]` for i18n
    - Closed days: show "Cerrado" text, visually dimmed, `pointer-events: none`
    - Selected date: white bg, dark text (`--color-selected-bg`, `--color-selected-text`)
    - Open dates: transparent bg with hover effect
    - Clicking an open date dispatches `{ type: 'SET_DATE', payload: date.date }`
  - **Scroll arrows**: ChevronLeftIcon / ChevronRightIcon buttons on the sides
    - `useRef<HTMLDivElement>(null)` for scroll container
    - `scrollRef.current?.scrollBy({ left: ±200, behavior: 'smooth' })` in click handler
    - **IMPORTANT**: Only access `ref.current` in event handlers, NOT during render (ESLint rule)
  - **"More dates" button**: rendered at end of strip using `t.dateSelection.moreDates` — visual only in v1 (no calendar modal)
- **CSS**: `.date-selection-step`, `.date-selection-step__title`, `.date-selection-step__strip-container`, `.date-selection-step__strip`, `.date-selection-step__arrow`, `.date-selection-step__day`, `.date-selection-step__day--closed`, `.date-selection-step__day--selected`, `.date-selection-step__day-name`, `.date-selection-step__day-number`, `.date-selection-step__day-month`, `.date-selection-step__more-dates`
  - Strip: `overflow-x: auto`, `scrollbar-width: none`, `-webkit-overflow-scrolling: touch`
  - Hide scrollbar: `.date-selection-step__strip::-webkit-scrollbar { display: none }`
- **VALIDATE**: `npx tsc --noEmit`

### Task 7: CREATE `src/booking/steps/ServicePreferenceStep.tsx` + `ServicePreferenceStep.css`

- **ACTION**: Create service type selection
- **IMPLEMENT**:
  - Reads `useBookingDispatch()`, `useI18n()`, `defaultConfig`
  - Step title: `t.servicePreference.title` + `<strong>{t.servicePreference.titleBold}</strong>`
  - **Service buttons**: Map over `defaultConfig.services` to render large, full-width buttons
    - Each shows `service.name`
    - Clicking dispatches `{ type: 'SET_SERVICE', payload: service.id }` immediately (no confirm needed)
    - Outline style: transparent bg, white border, white text
    - Hover: `var(--color-hover-bg)` background
  - This is the simplest step — just a title + list of buttons
- **CSS**: `.service-preference-step`, `.service-preference-step__title`, `.service-preference-step__options`, `.service-preference-step__option`
  - Option buttons: full width, large padding, outlined style, pill-rounded
- **VALIDATE**: `npx tsc --noEmit`

### Task 8: CREATE `src/booking/steps/TimeSlotStep.tsx` + `TimeSlotStep.css`

- **ACTION**: Create time slot grid with adjacent day navigation
- **IMPLEMENT**:
  - Reads `useBookingState()`, `useBookingDispatch()`, `useI18n()`, `defaultConfig`
  - Step title: `t.timeSlot.title` ("Reservas disponibles")
  - **Current date display**: Format `state.selectedDate` using `Intl.DateTimeFormat` or manual format with translation arrays. Show the selected date prominently.
  - **Time slot grid**:
    - Call `getTimeSlotsForDate(state.selectedDate!, defaultConfig.timeSlots)` to get slots
    - Grid of buttons, each showing the time string
    - Available slots: white outline, clickable → dispatches `{ type: 'SET_TIME_SLOT', payload: slot.time }`
    - Unavailable slots: dimmed, `pointer-events: none`
    - Waitlist slots: show with `t.timeSlot.waitlist` label, different visual treatment (`--color-waitlist-bg`), visual-only (not clickable in v1)
  - **Adjacent day navigation**:
    - Call `getAdjacentDaySlots(state.selectedDate!, defaultConfig.timeSlots, defaultConfig.closedDays)`
    - Show previous day section (if exists): `t.timeSlot.previousDay` header + mini slot preview
    - Show next day section (if exists): `t.timeSlot.nextDay` header + mini slot preview
    - Clicking a slot in adjacent day sections: first dispatch `SET_DATE` with new date, then `SET_SERVICE` with current service to re-advance to TimeSlot (OR simpler: dispatch `SET_TIME_SLOT` directly since the adjacent slot includes the date). **DECISION**: Keep it simple — adjacent day slots dispatch `SET_TIME_SLOT` with the time, but we also need to update the date. Add a compound handler: `dispatch({ type: 'SET_DATE', payload: adjDate })` then on next render the user lands back at ServicePreference. **SIMPLIFICATION**: For v1, adjacent day sections are visual-only previews, not interactive. Just show the times to inform the user that other days have availability. The user can go back to DateSelection to pick a different day.
  - **No slots message**: If `getTimeSlotsForDate` returns all unavailable, show `t.timeSlot.noSlots`
- **CSS**: `.time-slot-step`, `.time-slot-step__title`, `.time-slot-step__date-display`, `.time-slot-step__grid`, `.time-slot-step__slot`, `.time-slot-step__slot--available`, `.time-slot-step__slot--unavailable`, `.time-slot-step__slot--waitlist`, `.time-slot-step__adjacent`, `.time-slot-step__adjacent-title`, `.time-slot-step__adjacent-slots`, `.time-slot-step__no-slots`
  - Grid: `display: grid`, `grid-template-columns: repeat(3, 1fr)`, `gap`
  - Adjacent sections: subtler styling, smaller text
- **VALIDATE**: `npx tsc --noEmit`

### Task 9: EDIT `src/App.tsx` — Wire in StepRenderer with animation

- **ACTION**: Replace the placeholder content with StepRenderer and add animation key
- **EDIT**: Replace the `<div className="step-content">` block:

**FROM:**
```tsx
<div className="step-content">
  <p style={{ color: 'var(--color-text)', textAlign: 'center', padding: 'var(--space-xl)' }}>
    Step content placeholder
  </p>
</div>
```

**TO:**
```tsx
<div
  key={state.currentStep}
  className={`step-content step-content--${state.direction}`}
>
  <StepRenderer />
</div>
```

- Also need to import `useBookingState` at top and destructure in App body:
  - `const state = useBookingState()`
- Import `StepRenderer` from `./booking/steps/StepRenderer.tsx`
- **GOTCHA**: App is inside `BookingProvider` so it CAN call `useBookingState()`
- **VALIDATE**: `npx tsc --noEmit && npm run lint`

### Task 10: BUILD verification + full validation

- **ACTION**: Run complete build and lint to verify all files compile together
- **VALIDATE**:
  - `npx tsc --noEmit` — 0 type errors
  - `npm run lint` — 0 lint errors
  - `npm run build` — successful production build
- **MANUAL CHECK**: Review that:
  - All step imports resolve
  - No circular dependencies
  - StepRenderer covers all Step values
  - CSS class names are consistent with BEM convention
  - No trailing semicolons in any new file

---

## Testing Strategy

### Static Analysis (primary validation)

| Check | Command | Validates |
|-------|---------|-----------|
| TypeScript compilation | `npx tsc --noEmit` | All types, imports, step props match |
| ESLint | `npm run lint` | React hooks rules, no refs in render, react-refresh compliance |
| Full build | `npm run build` | tsc + vite build succeeds, CSS imports resolve |

### Edge Cases Checklist

- [ ] `erasableSyntaxOnly` — no enums used anywhere
- [ ] `useState<number>(...)` used to widen literal types from `defaultConfig.guestLimits`
- [ ] `useRef` only accessed in event handlers, never during render
- [ ] No `setState` calls inside `useEffect` — compute during render instead
- [ ] Step title pattern: `{t.step.title} <strong>{t.step.titleBold}</strong>`
- [ ] Quick-select circles show 1 through `quickSelectMax` (driven by config, not hardcoded 4)
- [ ] Custom counter min = `quickSelectMax + 1`, max = `guestLimits.max`
- [ ] Closed days rendered in date strip but dimmed and not clickable
- [ ] Date string format is `YYYY-MM-DD` (ISO) for reducer payload
- [ ] `key={state.currentStep}` on step-content div for animation remount
- [ ] Direction class: `step-content--forward` or `step-content--back`
- [ ] StepRenderer has exhaustive `never` check for Step type
- [ ] Confirmation placeholder renders for Step.Confirmation (Phase 3 will replace)
- [ ] No semicolons in any TypeScript file
- [ ] All CSS uses existing custom properties from `index.css`
- [ ] `import type` used for type-only imports
- [ ] All `eslint-disable-next-line` comments where needed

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

**EXPECT**: Open in browser — should show:
- Welcome screen with "Bienvenido" greeting and "Hacer una reserva" button
- Clicking CTA → slides to guest count with circular buttons [1] [2] [3] [4] and 5+ option
- Selecting count → slides to date strip with scrollable days, closed Sundays dimmed
- Selecting date → slides to service options ("Experiencia...", "Degustaciones")
- Selecting service → slides to time slot grid with availability indicators
- Back button works at every step, animations reverse direction
- Header pills accumulate as selections are made
- Progress bar fills progressively

---

## Acceptance Criteria

- [ ] All 15 files created/modified as specified
- [ ] `npm run build` exits 0
- [ ] `npm run lint` exits 0
- [ ] WelcomeStep renders greeting + CTA, dispatches START_BOOKING
- [ ] GuestCountStep shows quick-select (1-4) + expandable custom counter (5-20)
- [ ] DateSelectionStep shows scrollable 30-day strip with closed day handling
- [ ] ServicePreferenceStep shows service options from restaurant config
- [ ] TimeSlotStep shows time grid with availability, adjacent day preview
- [ ] StepRenderer maps all Step values to components (Confirmation is placeholder)
- [ ] Step transitions animate with directional slide (forward/back)
- [ ] Header pills accumulate selections, progress bar advances
- [ ] Back navigation works from every step, clearing downstream state
- [ ] Code style: no semicolons, BEM CSS, no enums, `import type` for types

---

## Completion Checklist

- [ ] All 10 tasks completed in dependency order
- [ ] Each task validated immediately after completion
- [ ] Level 1: Static analysis (tsc + lint) passes
- [ ] Level 2: Full build succeeds
- [ ] Level 3: Visual verification in preview mode
- [ ] All acceptance criteria met

---

## Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| `ref.current` access triggers ESLint error | Medium | Medium | Only access refs in event handlers (`onClick`), never during render. Wrap scroll logic in handler functions. |
| Literal type widening for `guestLimits` values | Medium | Low | Always use `useState<number>(...)` when initializing from config. Documented in MEMORY.md. |
| Date timezone issues with `new Date(string)` | Medium | Medium | Always append `T00:00:00` when constructing dates from `YYYY-MM-DD` strings to avoid UTC offset shifting. |
| CSS custom property names mismatch | Low | Medium | Reference `index.css` for exact var names. All components use existing vars only. |
| Adjacent day time slots add complexity | Low | Medium | Simplified: adjacent sections are visual-only previews in v1, not interactive. |

---

## Notes

### Design Decisions

1. **Step files in `src/booking/steps/`**: Grouping step components together (not in `src/components/`) because they are booking-specific, not shared UI. The `steps/` directory is nested under `booking/` to colocate with the reducer and context.

2. **Mock data in `src/mock/`**: Separate from components so mock data can be easily replaced by real API calls in Phase 4 without touching step components.

3. **StepRenderer as switch component**: A dedicated switch component is cleaner than inline conditionals in App.tsx. The exhaustive `never` check ensures new steps are handled at compile time.

4. **Adjacent day slots are visual-only**: Making them interactive would require a compound dispatch (update date + service + re-navigate) that complicates the state machine. For v1, they serve as informational previews. Users can go back to DateSelection to change their day.

5. **"More dates" button is visual-only**: A full calendar picker modal is out of scope. The button is rendered for visual fidelity with the screenshots but has no handler in v1.

6. **Custom counter starts at quickSelectMax + 1**: This avoids overlap with quick-select buttons and matches the Meitre UX where 5+ opens the custom counter starting at 5.

7. **Seeded PRNG for time slots**: Using a deterministic hash of the date string ensures the same date always shows the same availability pattern, which is important for the back-navigation UX (going back and forward should show the same data).
