# Feature: Frontend Foundation

## Summary

Establish the shared infrastructure for a white-label restaurant booking widget: theme system with dynamic CSS custom properties, i18n context (Spanish/English), restaurant configuration types, and all shared UI components (Header, ProgressBar, StepLayout, BackButton, PillBadge, Icons, Footer, BookingCard). This phase creates the foundation that Phase 2 (booking flow steps) will build upon. The approach is a hybrid of the two existing test-branch implementations, taking the best patterns from each.

## User Story

As a diner visiting a restaurant's website
I want to see a polished, branded booking interface with clear navigation
So that I trust the experience and can proceed through the reservation flow

## Problem Statement

The current main branch is a Vite scaffold with demo content. No booking infrastructure exists. All shared UI components, theming, i18n, and state management must be built from scratch to enable rapid step implementation in Phase 2.

## Solution Statement

Build the complete frontend foundation layer: a dynamic theme system driven by `RestaurantConfig`, an i18n context with typed translations, a booking state machine (useReducer with split contexts), and all chrome/layout components. Steps will be pure content — layout (Header, ProgressBar, BackButton, Footer) lives at the App level. The architecture is designed for white-label use where each restaurant provides its own config.

## Metadata

| Field            | Value                                             |
| ---------------- | ------------------------------------------------- |
| Type             | NEW_CAPABILITY                                    |
| Complexity       | MEDIUM                                            |
| Systems Affected | src/config, src/i18n, src/booking, src/components, src/App.tsx, src/main.tsx, src/index.css |
| Dependencies     | react@19.2.0, react-dom@19.2.0, vite@7.3.1, typescript@5.9.3 |
| Estimated Tasks  | 12                                                |

---

## UX Design

### Before State

```
╔═══════════════════════════════════════════════════════════╗
║                     CURRENT STATE                        ║
╠═══════════════════════════════════════════════════════════╣
║                                                          ║
║   ┌──────────────────────────────────────────────────┐   ║
║   │         Vite + React Demo Page                   │   ║
║   │         (counter, logos, docs link)               │   ║
║   └──────────────────────────────────────────────────┘   ║
║                                                          ║
║   USER_FLOW: Visit page → see demo content               ║
║   PAIN_POINT: No booking UI, no theming, no i18n         ║
║   DATA_FLOW: None (static demo)                          ║
║                                                          ║
╚═══════════════════════════════════════════════════════════╝
```

### After State

```
╔═══════════════════════════════════════════════════════════╗
║                      AFTER STATE                         ║
╠═══════════════════════════════════════════════════════════╣
║                                                          ║
║   RestaurantConfig ──► applyTheme() ──► CSS :root vars   ║
║                                                          ║
║   ┌──────────────────────────────────────────────────┐   ║
║   │  .app > .booking-layout                          │   ║
║   │  ┌──────────────────────────────────────────┐    │   ║
║   │  │  BookingCard                              │    │   ║
║   │  │  ┌──────────────────────────────────┐     │    │   ║
║   │  │  │  Header (lang | logo+pills | user)│    │    │   ║
║   │  │  ├──────────────────────────────────┤     │    │   ║
║   │  │  │  .step-content                    │    │    │   ║
║   │  │  │  (placeholder for Phase 2 steps)  │    │    │   ║
║   │  │  └──────────────────────────────────┘     │    │   ║
║   │  └──────────────────────────────────────────┘    │   ║
║   │  ┌──────────────────────────────────────────┐    │   ║
║   │  │  ProgressBar (ARIA, step-driven)          │    │   ║
║   │  └──────────────────────────────────────────┘    │   ║
║   │  ← BackButton          Footer (powered by...)   │   ║
║   └──────────────────────────────────────────────────┘   ║
║                                                          ║
║   I18nProvider ──► useI18n() ──► { t, locale, toggle }   ║
║   BookingProvider ──► useBookingState() / Dispatch()      ║
║                                                          ║
║   USER_FLOW: Visit → see branded card with header        ║
║   VALUE_ADD: White-label ready, i18n working, all        ║
║              chrome rendered, ready for step content      ║
║   DATA_FLOW: Config → theme vars → CSS                   ║
║              Locale → translations → components           ║
║              Reducer → state → Header pills + progress    ║
║                                                          ║
╚═══════════════════════════════════════════════════════════╝
```

### Interaction Changes

| Location | Before | After | User Impact |
|----------|--------|-------|-------------|
| `/` (root page) | Vite demo with counter | Branded booking card with header, progress bar, footer | Sees restaurant branding |
| Header | None | Language toggle, logo, user icon, selection pills | Can switch ES/EN |
| Progress Bar | None | Step indicator (hidden on Welcome) | Sees flow progress |
| Back Button | None | Arrow below card (hidden on Welcome) | Can navigate back |
| Footer | None | "powered by" + privacy link | Sees branding |

---

## Mandatory Reading

**CRITICAL: Implementation agent MUST read these files before starting any task:**

| Priority | File | Lines | Why Read This |
|----------|------|-------|---------------|
| P0 | `test-vanilla-ui-implementation:src/booking/types.ts` | all | Step enum + BookingState + BookingAction patterns to MERGE |
| P0 | `test-prp-ui-implementation:src/booking/types.ts` | all | Step enum with Confirmation + direction as `1 \| -1` |
| P0 | `test-prp-ui-implementation:src/config/restaurant.ts` | all | RestaurantConfig interface to MIRROR |
| P0 | `test-vanilla-ui-implementation:src/i18n/I18nContext.tsx` | all | i18n context pattern with `toggleLocale` |
| P0 | `test-vanilla-ui-implementation:src/booking/bookingReducer.ts` | all | Reducer with downstream clearing on GO_BACK |
| P1 | `test-prp-ui-implementation:src/booking/BookingContext.tsx` | all | Split context pattern (state + dispatch separate) |
| P1 | `test-prp-ui-implementation:src/config/theme.ts` | all | `applyTheme()` function pattern |
| P1 | `test-vanilla-ui-implementation:src/booking/components/Header.tsx` | all | Header with pills logic |
| P1 | `test-vanilla-ui-implementation:src/index.css` | :root block | CSS custom properties organization |
| P2 | `test-prp-ui-implementation:src/App.tsx` | all | Flat layout composition in App |
| P2 | `test-vanilla-ui-implementation:src/booking/components/Icons.tsx` | all | SVG icon components with shared interface |

**Use `git show <branch>:<path>` to read files from test branches.**

**External Documentation:**

| Source | Section | Why Needed |
|--------|---------|------------|
| [React 19 Context](https://react.dev/reference/react/createContext) | Rendering with Context | Confirm `<Context value={...}>` pattern |
| [CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties) | Setting via JS | `style.setProperty()` for dynamic theming |
| [TS erasableSyntaxOnly](https://www.totaltypescript.com/erasable-syntax-only) | Restrictions | No enums, use `as const` pattern |

---

## Patterns to Mirror

**STEP_ENUM_PATTERN (use `as const` objects, not enums):**
```typescript
// SOURCE: test-vanilla-ui-implementation:src/booking/types.ts
// COPY THIS PATTERN:
export const Step = {
  Welcome: 0,
  GuestCount: 1,
  DateSelection: 2,
  ServicePreference: 3,
  TimeSlot: 4,
} as const

export type Step = (typeof Step)[keyof typeof Step]
```

**CONTEXT_PROVIDER_PATTERN (React 19 direct value, eslint-disable on hook export):**
```typescript
// SOURCE: test-vanilla-ui-implementation:src/i18n/I18nContext.tsx
// COPY THIS PATTERN:
const I18nContext = createContext<I18nContextValue | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  // ...
  return <I18nContext value={value}>{children}</I18nContext>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}
```

**SPLIT_CONTEXT_PATTERN (separate state and dispatch for perf):**
```typescript
// SOURCE: test-prp-ui-implementation:src/booking/BookingContext.tsx
// COPY THIS PATTERN:
const BookingStateContext = createContext<BookingState | null>(null)
const BookingDispatchContext = createContext<Dispatch<BookingAction> | null>(null)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(bookingReducer, initialBookingState)
  return (
    <BookingStateContext value={state}>
      <BookingDispatchContext value={dispatch}>
        {children}
      </BookingDispatchContext>
    </BookingStateContext>
  )
}
```

**DYNAMIC_THEME_PATTERN:**
```typescript
// SOURCE: test-prp-ui-implementation:src/config/theme.ts
// COPY THIS PATTERN:
function camelToKebab(str: string): string {
  return str.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`)
}

export function applyTheme(theme: ThemeConfig): void {
  const root = document.documentElement
  for (const [key, value] of Object.entries(theme)) {
    root.style.setProperty(`--${camelToKebab(key)}`, value)
  }
}
```

**EXHAUSTIVE_SWITCH_PATTERN:**
```typescript
// SOURCE: test-prp-ui-implementation:src/booking/BookingContext.tsx
// COPY THIS PATTERN:
default: {
  const _exhaustive: never = action
  return _exhaustive
}
```

**TRANSLATION_TITLE_BOLD_PATTERN:**
```typescript
// SOURCE: test-prp-ui-implementation:src/i18n/es.ts
// COPY THIS PATTERN (matches screenshots):
guestCount: {
  title: 'Escoja cantidad de',
  titleBold: 'comensales',
}
// Rendered as: <h2>{t.guestCount.title} <strong>{t.guestCount.titleBold}</strong></h2>
```

**CSS_BEM_NAMING:**
```css
/* SOURCE: both branches — use component-name__element--modifier */
.header { }
.header__logo { }
.header__lang-btn { }
.progress-bar { }
.progress-bar__fill { }
.booking-card { }
.back-button { }
.pill-badge { }
```

**NO_SEMICOLONS (match vanilla branch style — the main branch uses no trailing semicolons):**
```typescript
// SOURCE: fe-demo-1:src/main.tsx — no semicolons
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
```

---

## Files to Change

| File | Action | Justification |
|------|--------|---------------|
| `src/index.css` | REPLACE | Replace Vite demo CSS with booking app custom properties + base styles |
| `src/App.css` | REPLACE | Replace Vite demo CSS with booking layout styles + animations |
| `src/main.tsx` | REPLACE | Add I18nProvider wrapper + applyTheme() call |
| `src/App.tsx` | REPLACE | Flat layout composition (BookingCard, Header, step area, ProgressBar, BackButton, Footer) |
| `src/config/restaurant.ts` | CREATE | RestaurantConfig interface + defaultConfig with theme, services, guest limits |
| `src/config/theme.ts` | CREATE | applyTheme() function for dynamic CSS custom properties |
| `src/i18n/types.ts` | CREATE | Language const, Translations interface |
| `src/i18n/es.ts` | CREATE | Spanish translations |
| `src/i18n/en.ts` | CREATE | English translations |
| `src/i18n/I18nContext.tsx` | CREATE | I18nProvider + useI18n hook |
| `src/booking/types.ts` | CREATE | Step const, BookingState, BookingAction, Direction |
| `src/booking/bookingReducer.ts` | CREATE | Reducer with downstream clearing + exhaustive switch |
| `src/booking/BookingContext.tsx` | CREATE | Split context (state + dispatch separate) + BookingProvider |
| `src/components/Icons.tsx` | CREATE | SVG icon components (ArrowBack, User, Globe, Plus, Minus, Calendar, Clock, ChevronLeft, ChevronRight) |
| `src/components/Header.tsx` | CREATE | Logo, language toggle, user icon, selection pills |
| `src/components/Header.css` | CREATE | Header styles |
| `src/components/ProgressBar.tsx` | CREATE | Step progress indicator with ARIA |
| `src/components/ProgressBar.css` | CREATE | Progress bar styles |
| `src/components/BackButton.tsx` | CREATE | Back arrow below card |
| `src/components/BackButton.css` | CREATE | Back button styles |
| `src/components/PillBadge.tsx` | CREATE | Selection pill component |
| `src/components/PillBadge.css` | CREATE | Pill badge styles |
| `src/components/BookingCard.tsx` | CREATE | Card container component |
| `src/components/BookingCard.css` | CREATE | Card styles with shadow and border-radius |
| `src/components/Footer.tsx` | CREATE | "powered by" + privacy link |
| `src/components/Footer.css` | CREATE | Footer styles |

**DELETE these scaffold files:**

| File | Action | Justification |
|------|--------|---------------|
| `src/assets/react.svg` | DELETE | Vite scaffold artifact, not needed |

---

## NOT Building (Scope Limits)

Explicit exclusions to prevent scope creep:

- **Step components** (WelcomeStep, GuestCountStep, etc.) — Phase 2
- **Confirmation step** — Phase 3
- **Backend API or data fetching** — Phase 4
- **Mock data utilities** (dates, services, time slots) — Phase 2 (inline with steps)
- **Step transition animations** — Phase 2 (need steps to animate between)
- **Mobile responsive breakpoints** — Phase 5 (polish)
- **Logo SVG asset** — use restaurant name text for now; logo URL in config for future

---

## Step-by-Step Tasks

Execute in order. Each task is atomic and independently verifiable.

### Task 1: CREATE `src/config/restaurant.ts`

- **ACTION**: Create restaurant configuration with full TypeScript interfaces
- **IMPLEMENT**: `ServiceOption`, `TimeSlotOption`, `GuestLimits`, `ThemeConfig`, `RestaurantConfig` interfaces. Export `defaultConfig` with Pausa del Porvenir defaults.
- **MIRROR**: `test-prp-ui-implementation:src/config/restaurant.ts` for interface structure
- **MERGE**: Include `closedDays` from vanilla, `menuUrl` from PRP
- **THEME VALUES**: Use the PRP theme colors (closer to screenshots): `colorPrimary: '#c4a08a'`, `colorSurface: 'rgba(196, 160, 138, 0.85)'`, etc.
- **GUEST LIMITS**: `{ min: 1, max: 20, quickSelectMax: 4 }`
- **SERVICES**: `[{ id: 'experiencia', name: 'Experiencia Pausa El Porvenir' }, { id: 'degustaciones', name: 'Degustaciones' }]`
- **GOTCHA**: Use `as const` only on the `defaultConfig` export, NOT on the interface. The config object must be mutable for white-label overrides. Actually — since it's a `const` binding satisfying an interface, `as const` is optional. Just type it as `RestaurantConfig`.
- **VALIDATE**: `npx tsc --noEmit`

### Task 2: CREATE `src/config/theme.ts`

- **ACTION**: Create dynamic theme application utility
- **IMPLEMENT**: `camelToKebab()` helper + `applyTheme(theme: ThemeConfig)` that sets CSS custom properties on `document.documentElement`
- **MIRROR**: `test-prp-ui-implementation:src/config/theme.ts` exactly
- **IMPORTS**: `import type { ThemeConfig } from './restaurant.ts'`
- **GOTCHA**: Use `import type` for ThemeConfig (verbatimModuleSyntax is enabled)
- **VALIDATE**: `npx tsc --noEmit`

### Task 3: CREATE `src/i18n/types.ts`

- **ACTION**: Create i18n type definitions
- **IMPLEMENT**:
  - `Language` const object (`{ ES: 'es', EN: 'en' } as const`) + extracted type
  - `Translations` interface with sections: `welcome`, `guestCount`, `dateSelection`, `servicePreference`, `timeSlot`, `confirmation`, `common`, `days`, `months`
  - Use `title`/`titleBold` pattern for step titles (matches screenshots)
  - Include `personLabel: (n: number) => string` in `common`
  - Include `days.short: string[]`, `months.short: string[]` for date formatting
- **MERGE**: Combine vanilla's day/month arrays and `personLabel` function with PRP's `title`/`titleBold` pattern and `confirmation` section
- **GOTCHA**: `erasableSyntaxOnly` — use `as const` pattern, not enum
- **VALIDATE**: `npx tsc --noEmit`

### Task 4: CREATE `src/i18n/es.ts` and `src/i18n/en.ts`

- **ACTION**: Create translation files for both languages
- **IMPLEMENT**: Objects satisfying `Translations` interface. Spanish as primary, English as secondary.
- **MIRROR**: Combine content from both branches:
  - Vanilla: `days.short`, `months.short`, `personLabel`, richer welcome/timeSlot text
  - PRP: `title`/`titleBold` pattern, `confirmation` section, `poweredBy`/`privacyPolicy`
- **SPANISH**: `greeting: 'Bienvenido'`, `title: 'Escoja cantidad de'` / `titleBold: 'comensales'`, etc.
- **ENGLISH**: `greeting: 'Welcome'`, `title: 'Choose number of'` / `titleBold: 'guests'`, etc.
- **GOTCHA**: `personLabel` is a function — ensure both files implement it correctly: `(n) => n === 1 ? '1 PERSONA' : \`${n} PERSONAS\`` (es) / `'1 GUEST'` / `'GUESTS'` (en)
- **VALIDATE**: `npx tsc --noEmit`

### Task 5: CREATE `src/i18n/I18nContext.tsx`

- **ACTION**: Create i18n context provider and hook
- **IMPLEMENT**:
  - `I18nProvider` component with `useState<Language>('es')`
  - `useI18n()` hook returning `{ t: Translations, locale: Language, setLocale, toggleLocale }`
  - `t` is the shorthand for current translations (ergonomic)
  - `toggleLocale` toggles between 'es' and 'en'
- **MIRROR**: `test-vanilla-ui-implementation:src/i18n/I18nContext.tsx` for structure
- **PATTERN**: React 19 `<I18nContext value={value}>` (not `.Provider`)
- **GOTCHA**: Add `// eslint-disable-next-line react-refresh/only-export-components` before `useI18n` export
- **VALIDATE**: `npx tsc --noEmit`

### Task 6: CREATE `src/booking/types.ts`

- **ACTION**: Create booking state machine types
- **IMPLEMENT**:
  - `Step` const object: `{ Welcome: 0, GuestCount: 1, DateSelection: 2, ServicePreference: 3, TimeSlot: 4, Confirmation: 5 }` (6 steps including Confirmation for Phase 3)
  - `type Step` extracted from const
  - `TOTAL_STEPS = 6`
  - `type Direction = 'forward' | 'back'` (string-based for CSS class names)
  - `BookingState` interface: `{ currentStep: Step, direction: Direction, guestCount: number | null, selectedDate: string | null, selectedService: string | null, selectedTimeSlot: string | null }`
  - `BookingAction` discriminated union: `START_BOOKING`, `SET_GUEST_COUNT`, `SET_DATE`, `SET_SERVICE`, `SET_TIME_SLOT`, `GO_BACK`, `RESET`
- **MERGE**: Vanilla's `Direction = 'forward' | 'back'` (for CSS) + `currentStep` naming + `GO_BACK` action + PRP's `Confirmation` step (6 total)
- **GOTCHA**: `guestCount: number | null` (vanilla approach — null means not yet selected)
- **VALIDATE**: `npx tsc --noEmit`

### Task 7: CREATE `src/booking/bookingReducer.ts`

- **ACTION**: Create booking state reducer
- **IMPLEMENT**:
  - `initialBookingState` with all nulls, `currentStep: Step.Welcome`, `direction: 'forward'`
  - `bookingReducer` function handling all actions
  - `START_BOOKING`: sets `currentStep` to `GuestCount`, direction `'forward'`
  - `SET_GUEST_COUNT`: clears downstream (date, service, time), advances to DateSelection
  - `SET_DATE`: clears downstream (service, time), advances to ServicePreference
  - `SET_SERVICE`: clears downstream (time), advances to TimeSlot
  - `SET_TIME_SLOT`: sets time, advances to Confirmation
  - `GO_BACK`: decrements step, clears downstream state based on target step
  - `RESET`: returns `initialBookingState`
  - Exhaustive `never` check in default case
- **MIRROR**: Vanilla's reducer logic for clearing + PRP's exhaustive check
- **GOTCHA**: `SET_TIME_SLOT` should advance to Confirmation (step 5) — vanilla didn't have this step
- **VALIDATE**: `npx tsc --noEmit`

### Task 8: CREATE `src/booking/BookingContext.tsx`

- **ACTION**: Create split booking context (state + dispatch separate)
- **IMPLEMENT**:
  - `BookingStateContext` and `BookingDispatchContext` (two separate contexts)
  - `BookingProvider` using `useReducer(bookingReducer, initialBookingState)`
  - `useBookingState()` hook returning `BookingState`
  - `useBookingDispatch()` hook returning `Dispatch<BookingAction>`
  - Both hooks throw if used outside provider
- **MIRROR**: PRP's split context pattern
- **PATTERN**: Two eslint-disable comments (one per hook export)
- **VALIDATE**: `npx tsc --noEmit`

### Task 9: CREATE `src/components/Icons.tsx`

- **ACTION**: Create SVG icon components
- **IMPLEMENT**: Shared `IconProps` interface (`{ size?: number, className?: string }`). Components: `ArrowBackIcon`, `ChevronLeftIcon`, `ChevronRightIcon`, `CalendarIcon`, `ClockIcon`, `UserIcon`, `PlusIcon`, `MinusIcon`, `GlobeIcon`, `ArrowRightIcon`
- **MIRROR**: `test-vanilla-ui-implementation:src/booking/components/Icons.tsx`
- **PATTERN**: Each icon is a named export function returning an SVG element with `width={size}` / `height={size}`, `fill="none"`, `stroke="currentColor"`
- **GOTCHA**: Include `aria-hidden="true"` on decorative icons
- **VALIDATE**: `npx tsc --noEmit`

### Task 10: CREATE shared UI components (Header, ProgressBar, BackButton, PillBadge, BookingCard, Footer)

- **ACTION**: Create all 6 shared components with their CSS files
- **IMPLEMENT each component:**

**`src/components/BookingCard.tsx` + `BookingCard.css`**:
  - Simple wrapper: `<div className="booking-card">{children}</div>`
  - CSS: `background: var(--color-surface)`, `border-radius: var(--border-radius-card)`, `box-shadow: var(--shadow-card)`, `padding`, `max-width`

**`src/components/PillBadge.tsx` + `PillBadge.css`**:
  - Props: `{ text: string }`
  - `<span className="pill-badge">{text}</span>`
  - CSS: pill shape, semi-transparent white bg, uppercase text

**`src/components/Header.tsx` + `Header.css`**:
  - Reads `useI18n()` for locale toggle and translation
  - Reads `useBookingState()` for pills data (guestCount, date, service)
  - Left: language toggle button (shows opposite locale)
  - Center: restaurant name/logo + selection pills computed from booking state
  - Right: UserIcon
  - Pills computed during render (not in effects): `if (state.guestCount !== null) pills.push(t.common.personLabel(state.guestCount))`, etc.
  - Date pill: format using `t.days.short[d.getDay()]` + day number + `t.months.short[d.getMonth()]`
  - CSS: flexbox row, `justify-content: space-between`, sticky top

**`src/components/ProgressBar.tsx` + `ProgressBar.css`**:
  - Reads `useBookingState()` for `currentStep`
  - Hidden on Welcome step (`if (state.currentStep === Step.Welcome) return null`)
  - Progress: `(currentStep / (TOTAL_STEPS - 1)) * 100`
  - ARIA: `role="progressbar"`, `aria-valuenow`, `aria-valuemin={0}`, `aria-valuemax={100}`
  - CSS: thin bar, `var(--color-progress-bg)` track, white fill, positioned outside card

**`src/components/BackButton.tsx` + `BackButton.css`**:
  - Reads `useBookingState()` and `useBookingDispatch()`
  - Hidden on Welcome step
  - Dispatches `{ type: 'GO_BACK' }`
  - Renders left arrow SVG (ArrowBackIcon or inline)
  - CSS: positioned below card, left-aligned

**`src/components/Footer.tsx` + `Footer.css`**:
  - Reads `useI18n()` for `t.common.poweredBy` and `t.common.privacyPolicy`
  - Renders: `powered by MEITRE` + privacy policy link
  - CSS: centered, small text, subtle opacity

- **MIRROR**: Vanilla Header for pills logic, PRP for component separation and flat layout
- **VALIDATE**: `npx tsc --noEmit`

### Task 11: REPLACE `src/index.css`, `src/App.css`, `src/main.tsx`, `src/App.tsx`

- **ACTION**: Replace all scaffold files with booking app infrastructure

**`src/index.css`** — REPLACE entirely:
  - `:root` block with full CSS custom property system (30+ vars)
  - Categories: colors (primary, surface, text, button, pill, progress, selected, hover, disabled, waitlist), spacing (xs through 2xl), border-radius (sm through pill), font sizes (xs through 3xl), transitions (fast, normal), shadows (card, button), layout (card-max-width, header-height)
  - Base element resets: `*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0 }`
  - Body: `font-family: var(--font-family)`, `min-height: 100vh`, `display: flex`, `align-items: center`, `justify-content: center`
  - Background: warm amber gradient matching screenshots (`linear-gradient(135deg, #f5ebe0, #d4a574, #c8a0a0)`)
  - Remove all Vite demo styles (dark mode, link colors, button defaults, etc.)

**`src/App.css`** — REPLACE entirely:
  - `.app` container styles (centered, full viewport)
  - `.booking-layout` container (flex column, gap)
  - `.step-content` wrapper (min-height for consistent card size)
  - Step transition animations:
    ```css
    .step-content--forward { animation: slideInFromRight 300ms ease forwards }
    .step-content--back { animation: slideInFromLeft 300ms ease forwards }
    @keyframes slideInFromRight { from { opacity: 0; transform: translateX(30px) } to { opacity: 1; transform: translateX(0) } }
    @keyframes slideInFromLeft { from { opacity: 0; transform: translateX(-30px) } to { opacity: 1; transform: translateX(0) } }
    ```
  - Remove all Vite demo styles

**`src/main.tsx`** — REPLACE:
  ```tsx
  import { StrictMode } from 'react'
  import { createRoot } from 'react-dom/client'
  import { applyTheme } from './config/theme.ts'
  import { defaultConfig } from './config/restaurant.ts'
  import { I18nProvider } from './i18n/I18nContext.tsx'
  import './index.css'
  import App from './App.tsx'

  applyTheme(defaultConfig.theme)

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <I18nProvider>
        <App />
      </I18nProvider>
    </StrictMode>,
  )
  ```
  - `applyTheme()` called before render (sets CSS vars)
  - `I18nProvider` wraps at top level (consistent with vanilla pattern)

**`src/App.tsx`** — REPLACE:
  - Import `BookingProvider` + all layout components
  - Flat composition:
    ```tsx
    function App() {
      return (
        <BookingProvider>
          <div className="app">
            <div className="booking-layout">
              <BookingCard>
                <Header />
                <div className="step-content">
                  {/* Phase 2 will add StepRenderer here */}
                  <p style={{ color: 'var(--color-text)', textAlign: 'center', padding: 'var(--space-xl)' }}>
                    Step content placeholder
                  </p>
                </div>
              </BookingCard>
              <ProgressBar />
              <BackButton />
              <Footer />
            </div>
          </div>
        </BookingProvider>
      )
    }
    ```
  - Temporary placeholder text where steps will go (Phase 2)

- **GOTCHA**: Ensure `applyTheme()` runs before `createRoot().render()` so CSS vars are available on first paint
- **VALIDATE**: `npx tsc --noEmit && npx eslint .`

### Task 12: DELETE scaffold artifacts + BUILD verification

- **ACTION**: Delete `src/assets/react.svg`. Run full build to verify everything compiles.
- **DELETE**: `src/assets/react.svg` (and `src/assets/` directory if empty)
- **VALIDATE**: `npm run build` (runs `tsc -b && vite build`) — must exit 0
- **VALIDATE**: `npm run lint` — must exit 0 with no errors

---

## Testing Strategy

### Static Analysis (primary validation for this phase)

Since this phase is infrastructure with no user interactions yet, validation is primarily via type-checking and linting:

| Check | Command | Validates |
|-------|---------|-----------|
| TypeScript compilation | `npx tsc --noEmit` | All types, imports, interfaces are correct |
| ESLint | `npm run lint` | React hooks rules, no refs in render, no setState in effects, react-refresh compliance |
| Full build | `npm run build` | tsc + vite build succeeds, CSS imports work |

### Edge Cases Checklist

- [ ] `erasableSyntaxOnly` — no enums used anywhere
- [ ] All context hooks have null-check with descriptive error
- [ ] All context files have `eslint-disable-next-line react-refresh/only-export-components` on hook exports
- [ ] `<Context value={...}>` used everywhere (not `.Provider`)
- [ ] `import type` used for type-only imports (verbatimModuleSyntax)
- [ ] No trailing semicolons (match existing code style)
- [ ] CSS custom properties have fallback values where appropriate
- [ ] ProgressBar has proper ARIA attributes
- [ ] BackButton has aria-label for accessibility
- [ ] `GO_BACK` clears all downstream selections
- [ ] `SET_TIME_SLOT` advances to Confirmation step
- [ ] Exhaustive `never` check in reducer default case
- [ ] `applyTheme()` called before render in main.tsx
- [ ] `guestCount` uses `number | null` (not `number`) to distinguish "not selected"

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
- Warm amber gradient background
- Rounded card with dusty rose surface color
- Header with "ES" language toggle, restaurant name, user icon
- "Step content placeholder" text in white
- No progress bar or back button (Welcome step)
- Footer with "powered by MEITRE" text

---

## Acceptance Criteria

- [ ] All 26 files created/modified as specified
- [ ] `npm run build` exits 0
- [ ] `npm run lint` exits 0
- [ ] Theme CSS custom properties applied to `:root` via `applyTheme()`
- [ ] I18n context provides translations, locale toggle works
- [ ] Booking state machine: reducer handles all actions, split contexts work
- [ ] Header renders with language toggle, restaurant name, user icon
- [ ] Header shows selection pills when booking state has values
- [ ] ProgressBar hidden on Welcome, shows correct progress on other steps
- [ ] BackButton hidden on Welcome, dispatches GO_BACK on other steps
- [ ] Footer renders with powered-by text
- [ ] No Vite scaffold artifacts remain (react.svg, demo styles, counter)
- [ ] Code style: no semicolons, BEM CSS classes, `as const` patterns

---

## Completion Checklist

- [ ] All 12 tasks completed in dependency order
- [ ] Each task validated immediately after completion
- [ ] Level 1: Static analysis (tsc + lint) passes
- [ ] Level 2: Full build succeeds
- [ ] Level 3: Visual verification in preview mode
- [ ] All acceptance criteria met

---

## Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| CSS custom property names don't match between `applyTheme()` and `index.css` | Medium | Medium | Use consistent naming: `ThemeConfig` camelCase keys → kebab-case CSS vars via `camelToKebab()`. Ensure `index.css` defaults use the SAME names that `applyTheme()` generates. |
| ESLint react-hooks rules reject patterns | Low | Medium | Known rules documented in MEMORY.md. No refs in render, no setState in effects, eslint-disable on hook exports. |
| `verbatimModuleSyntax` rejects imports | Low | Low | Use `import type` for all type-only imports. Use `import { X } from` for value imports. |
| Missing CSS vars cause broken styles | Low | Medium | Define ALL custom properties in `:root` as defaults. `applyTheme()` overrides them. Components always use `var(--name)`. |

---

## Notes

### Design Decisions

1. **Hybrid approach**: Taking the best from both test branches rather than copying either one wholesale. Vanilla's downstream-clearing reducer logic is correct UX (changing guest count should reset date/service/time). PRP's split contexts prevent unnecessary re-renders.

2. **Direction as string vs number**: Using `'forward' | 'back'` (vanilla) because it maps directly to CSS class names (`step-content--forward`) without conversion. The PRP `1 | -1` numeric approach requires an extra mapping step.

3. **I18n provider placement**: Wrapping in `main.tsx` (vanilla pattern) rather than `App.tsx` (PRP pattern) because the Header needs translations and it's cleaner to have the provider above everything.

4. **Step count**: 6 steps (including Confirmation) to align with the Phase 3 PRD requirement. Phase 2 implements steps 0-4, Phase 3 adds step 5.

5. **No logo SVG asset**: Using text-based restaurant name for now. The `logoUrl` field exists in `RestaurantConfig` for future use with actual logo images.

6. **Translation functions**: Including `personLabel: (n: number) => string` in translations allows proper singular/plural handling per language (`1 PERSONA` vs `8 PERSONAS`).

### Architecture Decision: Why Flat Layout Over StepLayout Wrapper

The PRP's flat layout (chrome outside steps, steps are pure content) is preferred because:
- Steps don't need to know about Header/ProgressBar/Footer
- Simpler step components (less boilerplate)
- Consistent animation target (only the step-content div animates, not the entire card)
- Easier to refactor chrome without touching every step
