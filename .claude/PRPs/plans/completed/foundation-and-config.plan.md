# Feature: Foundation & Config (Phase 1)

## Summary

Establish the data layer and theming infrastructure for the white-label booking flow widget. This phase creates the restaurant configuration types, runtime CSS custom property theming, lightweight i18n context with Spanish/English translations, and a useReducer + Context state machine for the 6-step booking flow. Everything else builds on this foundation.

## User Story

As a diner visiting a restaurant's website
I want the booking widget to load with the restaurant's branding and my preferred language
So that the experience feels native to the restaurant and I can navigate it in my language

## Problem Statement

The codebase is a fresh React 19 + TypeScript + Vite 7 scaffold with no booking logic, theming, state management, or i18n. All downstream components (layout, steps, interactions) depend on these foundational systems existing first.

## Solution Statement

Create four independent subsystems that compose together:
1. **Restaurant config** — typed config object defining restaurant identity, services, time slots, and theme colors
2. **Theme system** — maps config colors to CSS custom properties on `document.documentElement` at runtime
3. **i18n** — lightweight typed context with ES/EN translation objects and an in-app language toggle
4. **Booking state** — useReducer + dual Context (state + dispatch) managing the 6-step flow, guest count, date, service, time slot, and animation direction

## Metadata

| Field            | Value                                                           |
| ---------------- | --------------------------------------------------------------- |
| Type             | NEW_CAPABILITY                                                  |
| Complexity       | MEDIUM                                                          |
| Systems Affected | config, theming, i18n, state management, global CSS             |
| Dependencies     | React 19.2.0, TypeScript 5.9.3 (no external libs)              |
| Estimated Tasks  | 9                                                               |

---

## UX Design

### Before State

```
╔═══════════════════════════════════════════════════════════╗
║                       BEFORE STATE                        ║
╠═══════════════════════════════════════════════════════════╣
║                                                           ║
║   ┌───────────────────────────────────────────┐           ║
║   │         Vite + React Counter Demo         │           ║
║   │                                           │           ║
║   │  [Vite Logo]  [React Logo]                │           ║
║   │  "count is 0"  [click to increment]       │           ║
║   │                                           │           ║
║   └───────────────────────────────────────────┘           ║
║                                                           ║
║   USER_FLOW: Visit page → see demo counter                ║
║   PAIN_POINT: No booking functionality exists             ║
║   DATA_FLOW: None — static demo component                 ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
```

### After State

```
╔═══════════════════════════════════════════════════════════╗
║                       AFTER STATE                         ║
╠═══════════════════════════════════════════════════════════╣
║                                                           ║
║   ┌─ RestaurantConfig ─────────────────────┐              ║
║   │  name, logo, services[], timeSlots[],  │              ║
║   │  theme { colors }, guestLimits         │              ║
║   └────────────┬──────────────┬────────────┘              ║
║                │              │                            ║
║                ▼              ▼                            ║
║   ┌─ ThemeProvider ─┐  ┌─ LanguageProvider ─┐             ║
║   │  CSS vars on    │  │  ES/EN toggle      │             ║
║   │  :root at mount │  │  typed translations│             ║
║   └────────┬────────┘  └────────┬───────────┘             ║
║            │                    │                          ║
║            └────────┬───────────┘                          ║
║                     ▼                                      ║
║   ┌─ BookingProvider ──────────────────────┐               ║
║   │  BookingStateContext (step, direction,  │               ║
║   │    guestCount, date, service, time)    │               ║
║   │  BookingDispatchContext (dispatch fn)   │               ║
║   └────────────────┬───────────────────────┘               ║
║                    ▼                                       ║
║   ┌─ App ──────────────────────────────────┐               ║
║   │  Renders "Foundation ready" placeholder │               ║
║   │  Theme colors applied via CSS vars     │               ║
║   │  Language context available            │               ║
║   │  Booking state available               │               ║
║   └────────────────────────────────────────┘               ║
║                                                           ║
║   DATA_FLOW: Config → Theme CSS vars + Providers → App    ║
║   VALUE_ADD: All subsystems ready for layout/components   ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
```

### Interaction Changes

| Location | Before | After | User Impact |
|----------|--------|-------|-------------|
| `index.html` | "booking-app" title | Restaurant name from config | Branded page title |
| `:root` CSS | Dark theme, demo styles | Theme CSS variables (colors, spacing, radii) | Branded color scheme |
| App.tsx | Counter demo | Provider tree with placeholder | Foundation for step components |

---

## Mandatory Reading

**CRITICAL: Implementation agent MUST read these files before starting any task:**

| Priority | File | Lines | Why Read This |
|----------|------|-------|---------------|
| P0 | `src/main.tsx` | all | Entry point — will wrap App with providers |
| P0 | `src/App.tsx` | all | Root component — will be rewritten |
| P0 | `src/index.css` | all | Global styles — will be replaced with theme variables |
| P1 | `tsconfig.app.json` | all | Compiler constraints (erasableSyntaxOnly, verbatimModuleSyntax) |
| P1 | `eslint.config.js` | all | Lint rules (react-hooks/refs, set-state-in-effect, react-refresh) |
| P2 | `package.json` | all | Dependencies and scripts |

---

## Patterns to Mirror

Since this is a greenfield project, these are the **patterns we establish** that all future phases must follow.

**CONST_OBJECT_ENUM (replaces TypeScript enum):**
```typescript
// PATTERN: const object + type extraction (erasableSyntaxOnly requires this)
export const Step = {
  Welcome: 0,
  GuestCount: 1,
  DateSelection: 2,
  ServicePreference: 3,
  TimeSlot: 4,
  Confirmation: 5,
} as const;

export type Step = (typeof Step)[keyof typeof Step];
// Result: 0 | 1 | 2 | 3 | 4 | 5
```

**IMPORT_TYPE (verbatimModuleSyntax requires explicit type imports):**
```typescript
// PATTERN: use `import type` for type-only imports, inline `type` for mixed
import { createContext, useContext, useReducer, type ReactNode, type Dispatch } from 'react';
import type { Step } from './types';
```

**REACT_19_CONTEXT (new syntax, no .Provider):**
```typescript
// PATTERN: <Context value={...}> not <Context.Provider value={...}>
<BookingStateContext value={state}>
  <BookingDispatchContext value={dispatch}>
    {children}
  </BookingDispatchContext>
</BookingStateContext>
```

**DUAL_CONTEXT (separate state and dispatch for performance):**
```typescript
// PATTERN: two contexts — state consumers don't re-render dispatch-only consumers
const BookingStateContext = createContext<BookingState | null>(null);
const BookingDispatchContext = createContext<Dispatch<BookingAction> | null>(null);
```

**ESLINT_DISABLE_REACT_REFRESH (for hooks exported from context files):**
```typescript
// PATTERN: needed when a file exports both a Provider component and a hook
// eslint-disable-next-line react-refresh/only-export-components
export function useBookingState(): BookingState {
```

**DIRECTION_IN_REDUCER (not in ref — avoids react-hooks/refs violation):**
```typescript
// PATTERN: track animation direction as reducer state, not via ref
case 'NEXT_STEP':
  return { ...state, step: (state.step + 1) as Step, direction: 1 };
case 'PREV_STEP':
  return { ...state, step: (state.step - 1) as Step, direction: -1 };
```

**DISCRIMINATED_UNION_ACTIONS (type-safe reducer actions):**
```typescript
// PATTERN: discriminated union with exhaustive check
type BookingAction =
  | { type: 'NEXT_STEP' }
  | { type: 'SET_GUEST_COUNT'; payload: number };

// In reducer default branch:
default: {
  const _exhaustive: never = action;
  return _exhaustive;
}
```

**CSS_CUSTOM_PROPERTIES (runtime theming):**
```css
/* PATTERN: define defaults in :root, override via JS */
:root {
  --color-primary: #c4a08a;
  --color-surface: rgba(196, 160, 138, 0.85);
  --color-text: #ffffff;
  --border-radius-card: 24px;
}
```

---

## Files to Change

| File | Action | Justification |
|------|--------|---------------|
| `src/config/restaurant.ts` | CREATE | Restaurant config type + default "Pausa del Porvenir" config |
| `src/config/theme.ts` | CREATE | Function to apply theme config as CSS custom properties |
| `src/i18n/types.ts` | CREATE | Translations interface — typed keys for all UI strings |
| `src/i18n/es.ts` | CREATE | Spanish translations |
| `src/i18n/en.ts` | CREATE | English translations |
| `src/i18n/LanguageContext.tsx` | CREATE | Language context, provider, and useLanguage hook |
| `src/booking/types.ts` | CREATE | BookingState, BookingAction, Step const object |
| `src/booking/BookingContext.tsx` | CREATE | Reducer, dual contexts, provider, useBookingState/useBookingDispatch hooks |
| `src/App.tsx` | UPDATE | Replace counter demo with provider tree + placeholder |
| `src/App.css` | UPDATE | Remove demo styles, add minimal app-level styles |
| `src/main.tsx` | UPDATE | Minimal — may stay as-is if providers go in App.tsx |
| `src/index.css` | UPDATE | Replace demo styles with CSS custom properties for theming |

---

## NOT Building (Scope Limits)

- **No UI components** — no layout shell, step screens, buttons, or visual elements beyond a placeholder
- **No animations** — direction tracking is in the reducer but CSS transitions come in Phase 4
- **No date logic** — date utilities come in Phase 3 with DateSelection component
- **No mock data for time slots/services** — the config defines the structure, Phase 3 fills it
- **No tests** — this is a prototype; Phase 5 validates via build/lint

---

## Step-by-Step Tasks

### Task 1: CREATE `src/config/restaurant.ts`

- **ACTION**: Create the restaurant configuration type and default config
- **IMPLEMENT**:
  - `RestaurantConfig` interface with: `name`, `logoUrl`, `services[]` (up to 10), `timeSlots[]`, `guestLimits` (`{ min, max, quickSelectMax }`), `theme` object, `menuUrl` (optional, for "Ver carta")
  - `ServiceOption` type with `id` and `name` (i18n key)
  - `TimeSlotOption` type with `time` string and `available` boolean
  - Default config for "Pausa del Porvenir" matching the screenshots
  - Use `as const` where appropriate for literal types
- **TYPES**: All exported, used by booking context and future step components
- **GOTCHA**: `guestLimits.max` is 16. `quickSelectMax` is 4 (buttons 1-4), after which the +/- stepper appears. Values from config use `as const` — consumer components may need to widen with explicit type annotations like `useState<number>(...)`.
- **GOTCHA**: `verbatimModuleSyntax` — if this file is imported elsewhere for types only, consumers must use `import type`.
- **VALIDATE**: `npx tsc -b --noEmit`

### Task 2: CREATE `src/index.css` (replace)

- **ACTION**: Replace the Vite demo CSS with theme-ready CSS custom properties
- **IMPLEMENT**:
  - `:root` block with CSS custom properties for all theme values:
    - Colors: `--color-primary`, `--color-surface`, `--color-surface-alpha`, `--color-text`, `--color-text-secondary`, `--color-background`, `--color-button`, `--color-button-text`, `--color-button-outline`, `--color-disabled`
    - Spacing: `--spacing-xs`, `--spacing-sm`, `--spacing-md`, `--spacing-lg`, `--spacing-xl`
    - Typography: `--font-family`, `--font-size-sm`, `--font-size-md`, `--font-size-lg`, `--font-size-xl`
    - Borders: `--border-radius-sm`, `--border-radius-md`, `--border-radius-lg`, `--border-radius-card`, `--border-radius-pill`
    - Shadows: `--shadow-card`, `--shadow-button`
  - Default values matching the dusty rose palette from the Meitre screenshots
  - Global reset: `*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }`
  - Body: flex centering, `min-height: 100vh`, background color from variable, font family from variable
  - Remove all Vite demo styles (dark theme, link colors, button styles)
  - Remove `@media (prefers-color-scheme: light)` block
- **GOTCHA**: Keep `min-width: 320px` on body for mobile constraint.
- **VALIDATE**: `npx tsc -b --noEmit` (CSS isn't type-checked, but ensure no imports break)

### Task 3: CREATE `src/config/theme.ts`

- **ACTION**: Create the theme application function that maps config to CSS variables
- **IMPLEMENT**:
  - `ThemeConfig` type extracted from `RestaurantConfig['theme']`
  - `applyTheme(theme: ThemeConfig): void` function that:
    - Iterates over theme config keys
    - Calls `document.documentElement.style.setProperty()` for each
    - Maps camelCase config keys to kebab-case CSS variable names
  - `camelToKebab` helper function (private/unexported)
  - The theme config keys must map exactly to the CSS custom property names in `index.css`
- **IMPORTS**: `import type { RestaurantConfig } from './restaurant'`
- **GOTCHA**: This function has a DOM side effect — call it once at app initialization, not during render (avoids react-hooks/set-state-in-effect issues). Best place: inside the provider's initial setup or in main.tsx before render.
- **VALIDATE**: `npx tsc -b --noEmit`

### Task 4: CREATE `src/i18n/types.ts`

- **ACTION**: Create the Translations interface
- **IMPLEMENT**:
  - `Translations` interface with all UI string keys organized by screen:
    - `welcome`: `{ greeting, makeReservation, viewMenu }`
    - `guestCount`: `{ title, titleBold }`
    - `dateSelection`: `{ title, titleBold, moreDates }`
    - `servicePreference`: `{ title, titleBold }`
    - `timeSlot`: `{ title, availableReservations, previousDay, nextDay, waitlist }`
    - `confirmation`: `{ title, guests, date, service, time, confirmed }`
    - `common`: `{ back, next, persons, poweredBy, privacyPolicy }`
  - `Language` const object: `{ ES: 'es', EN: 'en' } as const`
  - `Language` type extracted from the const object
- **GOTCHA**: Keep the interface flat per screen section. Nested objects beyond one level add complexity without benefit.
- **VALIDATE**: `npx tsc -b --noEmit`

### Task 5: CREATE `src/i18n/es.ts`

- **ACTION**: Create Spanish translations
- **IMPLEMENT**:
  - Object satisfying the `Translations` interface
  - Values matching the screenshot text:
    - "Bienvenido", "Hacer una reserva", "Ver carta"
    - "Escoja cantidad de", "comensales"
    - "Seleccionar", "fecha", "Más fechas"
    - "Preferencia del", "servicio"
    - "Reservas disponibles", "Día anterior", "Día siguiente", "Lista de espera"
    - Confirmation strings
    - "Atrás", "Siguiente", "personas", "Política de privacidad"
- **IMPORTS**: `import type { Translations } from './types'`
- **VALIDATE**: `npx tsc -b --noEmit` — TypeScript will error if any keys are missing

### Task 6: CREATE `src/i18n/en.ts`

- **ACTION**: Create English translations
- **IMPLEMENT**:
  - Object satisfying the `Translations` interface
  - English equivalents of all Spanish strings:
    - "Welcome", "Make a reservation", "View menu"
    - "Choose number of", "guests"
    - "Select", "date", "More dates"
    - "Service", "preference"
    - "Available reservations", "Previous day", "Next day", "Waitlist"
    - Confirmation strings
    - "Back", "Next", "persons", "Privacy policy"
- **IMPORTS**: `import type { Translations } from './types'`
- **VALIDATE**: `npx tsc -b --noEmit`

### Task 7: CREATE `src/i18n/LanguageContext.tsx`

- **ACTION**: Create language context with provider and hook
- **IMPLEMENT**:
  - `LanguageContextValue` type: `{ language: Language; translations: Translations; setLanguage: (lang: Language) => void }`
  - `LanguageContext` created with `createContext<LanguageContextValue | null>(null)`
  - `LanguageProvider` component:
    - Uses `useState<Language>` initialized to `Language.ES` (Spanish default)
    - Imports both translation objects (`es`, `en`)
    - Computes `translations` during render based on current language (no effect needed — derived value)
    - Renders `<LanguageContext value={...}>`
  - `useLanguage()` custom hook with null check and error message
  - Add `// eslint-disable-next-line react-refresh/only-export-components` above the hook export
- **IMPORTS**: `import { createContext, useContext, useState, type ReactNode } from 'react'`
- **GOTCHA**: Do NOT use useEffect + setState to derive translations from language. Compute it directly during render: `const translations = language === Language.ES ? es : en`. This avoids the `react-hooks/set-state-in-effect` rule.
- **GOTCHA**: The translations lookup should use a record/map pattern for cleanliness: `const translationMap: Record<Language, Translations> = { es, en }` and then `translationMap[language]`.
- **VALIDATE**: `npx tsc -b --noEmit`

### Task 8: CREATE `src/booking/types.ts` and `src/booking/BookingContext.tsx`

- **ACTION**: Create booking state types, reducer, and dual context
- **IMPLEMENT in `types.ts`**:
  - `Step` const object (0–5 for Welcome through Confirmation) + `Step` type
  - `TOTAL_STEPS` constant = 6
  - `BookingState` interface:
    - `step: Step`
    - `direction: 1 | -1` (for animation, tracked in reducer)
    - `guestCount: number`
    - `selectedDate: string | null` (ISO date string)
    - `selectedService: string | null` (service id)
    - `selectedTime: string | null` (time string like "11:00")
  - `BookingAction` discriminated union:
    - `{ type: 'GO_TO_STEP'; payload: Step }`
    - `{ type: 'NEXT_STEP' }`
    - `{ type: 'PREV_STEP' }`
    - `{ type: 'SET_GUEST_COUNT'; payload: number }`
    - `{ type: 'SET_DATE'; payload: string }`
    - `{ type: 'SET_SERVICE'; payload: string }`
    - `{ type: 'SET_TIME_SLOT'; payload: string }`
    - `{ type: 'RESET' }`
- **IMPLEMENT in `BookingContext.tsx`**:
  - `initialState` constant
  - `bookingReducer` function with exhaustive switch:
    - `NEXT_STEP`: increment step (clamp at Confirmation), direction = 1
    - `PREV_STEP`: decrement step (clamp at Welcome), direction = -1
    - `GO_TO_STEP`: set step + compute direction from comparison
    - `SET_GUEST_COUNT`: set guestCount, auto-advance to next step (direction = 1)
    - `SET_DATE`: set selectedDate, auto-advance
    - `SET_SERVICE`: set selectedService, auto-advance
    - `SET_TIME_SLOT`: set selectedTime, auto-advance
    - `RESET`: return initialState
    - `default`: exhaustive check (`const _exhaustive: never = action; return _exhaustive;`)
  - Two contexts: `BookingStateContext` and `BookingDispatchContext`
  - `BookingProvider` component using `useReducer(bookingReducer, initialState)`
  - `useBookingState()` hook with null check
  - `useBookingDispatch()` hook with null check
  - Both hooks have `// eslint-disable-next-line react-refresh/only-export-components`
- **GOTCHA**: The `SET_GUEST_COUNT`, `SET_DATE`, `SET_SERVICE`, `SET_TIME_SLOT` actions should set the value AND advance to the next step in one reducer call. This avoids needing two dispatches or an effect to auto-advance. Set `direction: 1` on all auto-advancing actions.
- **GOTCHA**: For `NEXT_STEP`/`PREV_STEP`, clamp using `Math.min`/`Math.max` with `Step.Confirmation` (5) and `Step.Welcome` (0). Cast result back to `Step` type with `as Step`.
- **VALIDATE**: `npx tsc -b --noEmit`

### Task 9: UPDATE `src/App.tsx` and `src/App.css` and `src/main.tsx`

- **ACTION**: Replace demo app with provider tree and placeholder
- **IMPLEMENT in `App.tsx`**:
  - Import and render the provider tree: `LanguageProvider` → `BookingProvider` → placeholder content
  - Call `applyTheme(defaultConfig.theme)` once. Since we can't use useEffect with setState, and this is a DOM side effect (not state), calling it in a `useEffect` with empty deps is fine (it's not calling setState). Alternatively, call it in `main.tsx` before `createRoot`.
  - Placeholder content: a `<div>` showing "Foundation ready" (to be replaced in Phase 2)
  - Remove all counter demo code, Vite/React logos, and imports
- **IMPLEMENT in `App.css`**:
  - Remove all demo styles (logo animations, card padding, read-the-docs)
  - Leave the file mostly empty or with minimal app-level styles
- **IMPLEMENT in `main.tsx`**:
  - Call `applyTheme(defaultConfig.theme)` before `createRoot` — this ensures CSS vars are set before first paint
  - Keep `StrictMode` wrapping
- **GOTCHA**: Calling `applyTheme` in `main.tsx` (outside React) is the cleanest approach — it's a one-time DOM mutation that sets CSS vars before React even mounts. No hooks, no effects, no lint issues.
- **VALIDATE**: `npm run build && npm run lint`

---

## Testing Strategy

### Validation Approach (Prototype — No Unit Tests)

This is a frontend-only prototype. Validation is via:
1. TypeScript compilation (`tsc -b`)
2. ESLint (`eslint .`)
3. Vite build (`vite build`)
4. Manual verification of provider tree rendering

### Edge Cases Checklist

- [ ] TypeScript compiles with `erasableSyntaxOnly` and `verbatimModuleSyntax`
- [ ] No `enum` usage anywhere
- [ ] All type-only imports use `import type` or inline `type` modifier
- [ ] React 19 context uses `<Context value={...}>` not `<Context.Provider>`
- [ ] No ref reads during render
- [ ] No synchronous setState in effects
- [ ] `react-refresh/only-export-components` suppressed on hook exports
- [ ] Reducer exhaustive check covers all action types
- [ ] Step values 0–5 map correctly to Welcome–Confirmation
- [ ] `noUnusedLocals` and `noUnusedParameters` pass (no dead code)

---

## Validation Commands

### Level 1: STATIC_ANALYSIS

```bash
npx tsc -b --noEmit && npm run lint
```

**EXPECT**: Exit 0, no errors or warnings

### Level 3: FULL_SUITE

```bash
npm run build
```

**EXPECT**: Exit 0, `tsc -b && vite build` succeeds, output in `dist/`

### Level 6: MANUAL_VALIDATION

1. Run `npm run build` — must pass clean
2. Run `npm run lint` — must pass clean
3. Verify `dist/` output is generated
4. Inspect built HTML to confirm CSS variables are present in the output

---

## Acceptance Criteria

- [ ] `src/config/restaurant.ts` exports `RestaurantConfig` type and `defaultConfig` object
- [ ] `src/config/theme.ts` exports `applyTheme()` function
- [ ] `src/i18n/types.ts` exports `Translations` interface and `Language` type
- [ ] `src/i18n/es.ts` and `src/i18n/en.ts` satisfy the `Translations` interface
- [ ] `src/i18n/LanguageContext.tsx` exports `LanguageProvider` and `useLanguage()`
- [ ] `src/booking/types.ts` exports `Step`, `BookingState`, `BookingAction`
- [ ] `src/booking/BookingContext.tsx` exports `BookingProvider`, `useBookingState()`, `useBookingDispatch()`
- [ ] `src/index.css` defines all CSS custom properties with dusty rose defaults
- [ ] `src/App.tsx` renders provider tree (Language → Booking → placeholder)
- [ ] `src/main.tsx` calls `applyTheme()` before render
- [ ] `npm run build` passes with exit 0
- [ ] `npm run lint` passes with exit 0
- [ ] No `enum` usage, all type imports use `import type`

---

## Completion Checklist

- [ ] All 9 tasks completed in dependency order
- [ ] Each task validated with `npx tsc -b --noEmit` after completion
- [ ] Level 1: `npx tsc -b --noEmit && npm run lint` passes
- [ ] Level 3: `npm run build` succeeds
- [ ] All acceptance criteria met

---

## Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| `verbatimModuleSyntax` import errors | HIGH | LOW | Always use `import type` for type-only imports; use inline `type` modifier for mixed imports |
| `react-refresh/only-export-components` on context files | HIGH | LOW | Add eslint-disable comment above every exported hook in context files |
| `noUnusedLocals` flagging temporarily unused exports | MEDIUM | LOW | Ensure App.tsx imports and uses all providers/hooks so nothing is "unused" |
| CSS custom property names drift between theme.ts and index.css | MEDIUM | MEDIUM | Theme config key names map 1:1 to CSS variable names via camelToKebab; document the mapping |
| `as const` literal types causing type mismatches in consumers | LOW | MEDIUM | Document that `useState<number>(config.guestLimits.min)` needs explicit type widening |

---

## Notes

- **Theme application strategy**: `applyTheme()` is called in `main.tsx` before `createRoot()`. This is a synchronous DOM mutation that sets CSS variables on `:root` before React mounts. No useEffect, no hooks, no lint issues. If the theme needs to change at runtime (e.g., switching restaurant configs), a future phase can call `applyTheme()` again.

- **Auto-advancing actions**: `SET_GUEST_COUNT`, `SET_DATE`, `SET_SERVICE`, `SET_TIME_SLOT` all advance to the next step automatically in the reducer. This means a single dispatch both stores the selection and navigates forward. If a user goes back and changes a selection, the auto-advance takes them forward again. This matches the Meitre UX where selecting a value immediately progresses.

- **i18n translations structure**: Translations are split by screen section (welcome, guestCount, dateSelection, etc.) with a shared `common` section. Some screens have a two-line title pattern (e.g., "Escoja cantidad de" / "comensales") where the second line is bold — these are split into `title` and `titleBold` keys.

- **Future phases depend on**: `Step` type, `useBookingState()`, `useBookingDispatch()`, `useLanguage()`, CSS custom properties, `RestaurantConfig` type.
