# Feature: Layout Shell (Phase 2)

## Summary

Build the persistent visual frame that wraps all booking steps: a responsive card with rounded corners over a blurred/warm background, a header (centered logo, language toggle left, user icon right), a footer ("powered by" + privacy link), a progress bar showing step advancement, and a back navigation button. The card fills the viewport on mobile and is centered with max-width on desktop. This phase does NOT build step components — it renders a placeholder where steps will go.

## User Story

As a diner visiting the restaurant's booking page
I want to see a polished, branded card layout with clear navigation indicators
So that I understand I'm in a structured booking flow and can see my progress

## Problem Statement

The app currently renders a flat "Foundation ready" text with no visual structure. There is no card, header, footer, progress bar, or navigation. All visual components from the Meitre screenshots are missing.

## Solution Statement

Create a component hierarchy: `App` → `BookingCard` (the main card container) → `Header` + step content area + `ProgressBar` + `Footer` + `BackButton`. Each component is a separate `.tsx` file with colocated `.css`. The card uses CSS custom properties from Phase 1 for all colors, spacing, and radii. Layout is mobile-first with a `@media` breakpoint at 768px for desktop centering.

## Metadata

| Field            | Value                                                 |
| ---------------- | ----------------------------------------------------- |
| Type             | NEW_CAPABILITY                                        |
| Complexity       | MEDIUM                                                |
| Systems Affected | components, layout, CSS, App.tsx                      |
| Dependencies     | React 19.2.0, TypeScript 5.9.3 (no external libs)    |
| Estimated Tasks  | 8                                                     |

---

## UX Design

### Before State

```
╔═══════════════════════════════════════════════════════════╗
║                       BEFORE STATE                        ║
╠═══════════════════════════════════════════════════════════╣
║                                                           ║
║   ┌───────────────────────────────────────────┐           ║
║   │                                           │           ║
║   │         "Foundation ready"                │           ║
║   │         (plain text, no styling)          │           ║
║   │                                           │           ║
║   └───────────────────────────────────────────┘           ║
║                                                           ║
║   Dark background (#3a2a20), centered text                ║
║   No card, header, footer, progress, or navigation        ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
```

### After State

```
╔═══════════════════════════════════════════════════════════╗
║                       AFTER STATE                         ║
╠═══════════════════════════════════════════════════════════╣
║                                                           ║
║  ┌─── Background (warm blur / gradient) ─────────────┐   ║
║  │                                                    │   ║
║  │  ┌──── BookingCard (rounded, surface color) ────┐  │   ║
║  │  │                                              │  │   ║
║  │  │  ┌── Header ──────────────────────────────┐  │  │   ║
║  │  │  │  [ES]    [🍷 PAUSA DEL PORVENIR]   [👤]│  │  │   ║
║  │  │  │  lang     logo (centered)        user  │  │  │   ║
║  │  │  └────────────────────────────────────────┘  │  │   ║
║  │  │                                              │  │   ║
║  │  │  ┌── SelectionChips ──────────────────────┐  │  │   ║
║  │  │  │  (empty for now — Phase 4)             │  │  │   ║
║  │  │  └────────────────────────────────────────┘  │  │   ║
║  │  │                                              │  │   ║
║  │  │  ┌── Step Content Area ───────────────────┐  │  │   ║
║  │  │  │                                        │  │  │   ║
║  │  │  │   {children} — placeholder for now     │  │  │   ║
║  │  │  │                                        │  │  │   ║
║  │  │  └────────────────────────────────────────┘  │  │   ║
║  │  │                                              │  │   ║
║  │  └──────────────────────────────────────────────┘  │   ║
║  │                                                    │   ║
║  │  ┌── ProgressBar ───────────────────────────────┐  │   ║
║  │  │  ████████████░░░░░░░░░░░░  (step 1 of 6)    │  │   ║
║  │  │  [←]                                         │  │   ║
║  │  └──────────────────────────────────────────────┘  │   ║
║  │                                                    │   ║
║  │  ┌── Footer ────────────────────────────────────┐  │   ║
║  │  │  powered by MEITRE                           │  │   ║
║  │  │  Política de privacidad                      │  │   ║
║  │  └──────────────────────────────────────────────┘  │   ║
║  │                                                    │   ║
║  └────────────────────────────────────────────────────┘   ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
```

### Interaction Changes

| Location | Before | After | User Impact |
|----------|--------|-------|-------------|
| Full page | Plain text on dark bg | Branded card with warm background | Professional booking interface |
| Header | None | Logo + lang toggle + user icon | Can switch language, sees restaurant brand |
| Bottom | None | Progress bar + back arrow | Sees progress, can navigate back |
| Footer | None | "powered by" + privacy link | Trust signals |

---

## Mandatory Reading

**CRITICAL: Implementation agent MUST read these files before starting any task:**

| Priority | File | Lines | Why Read This |
|----------|------|-------|---------------|
| P0 | `src/index.css` | all | CSS custom properties — ALL layout styles must use these variables |
| P0 | `src/App.tsx` | all | Current provider tree — will be updated to render BookingCard |
| P0 | `src/booking/types.ts` | all | Step const, TOTAL_STEPS — needed for progress bar calculation |
| P0 | `src/booking/BookingContext.tsx` | all | useBookingState, useBookingDispatch — needed for back button and progress |
| P0 | `src/i18n/LanguageContext.tsx` | all | useLanguage — needed for lang toggle and translated text |
| P0 | `src/i18n/types.ts` | all | Language const values — needed for toggle logic |
| P1 | `src/config/restaurant.ts` | all | defaultConfig — logo URL, restaurant name |

---

## Patterns to Mirror

**COMPONENT_FILE_STRUCTURE (established convention — colocated CSS):**
```
src/components/Layout/
├── BookingCard.tsx
├── BookingCard.css
├── Header.tsx
├── Header.css
├── ProgressBar.tsx
├── ProgressBar.css
├── BackButton.tsx
├── BackButton.css
├── Footer.tsx
└── Footer.css
```

**IMPORT_PATTERN (from Phase 1 — verbatimModuleSyntax):**
```typescript
// SOURCE: src/i18n/LanguageContext.tsx:1-4
import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Language, Translations } from './types.ts';
```

**CONTEXT_HOOK_USAGE (from Phase 1):**
```typescript
// SOURCE: src/booking/BookingContext.tsx:68-74
// eslint-disable-next-line react-refresh/only-export-components
export function useBookingState(): BookingState {
  const context = useContext(BookingStateContext);
  if (context === null) {
    throw new Error('useBookingState must be used within a BookingProvider');
  }
  return context;
}
```

**CSS_VARIABLE_USAGE (from Phase 1 — src/index.css):**
```css
/* SOURCE: src/index.css:54-67 */
body {
  background-color: var(--color-background);
  font-family: var(--font-family);
  color: var(--color-text);
}
```

**REACT_19_JSX (from Phase 1 — App.tsx):**
```typescript
// SOURCE: src/App.tsx:1-17
import { LanguageProvider } from './i18n/LanguageContext.tsx';
import { BookingProvider } from './booking/BookingContext.tsx';

function App() {
  return (
    <LanguageProvider>
      <BookingProvider>
        {/* children */}
      </BookingProvider>
    </LanguageProvider>
  );
}

export default App;
```

---

## Files to Change

| File | Action | Justification |
|------|--------|---------------|
| `src/components/Layout/BookingCard.tsx` | CREATE | Main card container — rounded surface over background |
| `src/components/Layout/BookingCard.css` | CREATE | Card styles, responsive breakpoints, background |
| `src/components/Layout/Header.tsx` | CREATE | Logo + language toggle + user icon |
| `src/components/Layout/Header.css` | CREATE | Header layout (3-column: left/center/right) |
| `src/components/Layout/ProgressBar.tsx` | CREATE | Step progress indicator + back button |
| `src/components/Layout/ProgressBar.css` | CREATE | Progress bar track/fill, back button styles |
| `src/components/Layout/Footer.tsx` | CREATE | "powered by" branding + privacy link |
| `src/components/Layout/Footer.css` | CREATE | Footer text styles |
| `src/App.tsx` | UPDATE | Replace placeholder with BookingCard + Header + ProgressBar + Footer |
| `src/App.css` | UPDATE | Add background styling (warm gradient/image behind card) |

---

## NOT Building (Scope Limits)

- **No step components** — the card renders `{children}` as a placeholder; actual steps come in Phase 3
- **No selection chips in header** — chips (showing prior selections) are Phase 4 polish
- **No animated transitions** — Phase 4
- **No "More dates" calendar modal** — out of scope entirely
- **No user icon action** — the user icon is a visual placeholder with no interactivity

---

## Step-by-Step Tasks

### Task 1: CREATE `src/components/Layout/BookingCard.tsx` + `BookingCard.css`

- **ACTION**: Create the main card container component
- **IMPLEMENT**:
  - `BookingCard` component accepting `{ children: ReactNode }`
  - Renders a `<div className="booking-card">` wrapping children
  - The card has: `background: var(--color-surface)`, `border-radius: var(--border-radius-card)`, `box-shadow: var(--shadow-card)`, padding
  - Responsive: on mobile (<768px), card fills viewport width with small margin; on desktop (>=768px), card has `max-width: 600px` and is centered
  - The card should have enough min-height to feel substantial (min-height: 500px or similar)
- **CSS VARIABLES USED**: `--color-surface`, `--border-radius-card`, `--shadow-card`, `--spacing-lg`, `--spacing-xl`
- **GOTCHA**: Use `import type { ReactNode } from 'react'` — verbatimModuleSyntax.
- **VALIDATE**: `npx tsc -b --noEmit`

### Task 2: CREATE `src/components/Layout/Header.tsx` + `Header.css`

- **ACTION**: Create the header component with logo, language toggle, and user icon
- **IMPLEMENT**:
  - `Header` component (no props needed — reads from contexts)
  - Three-column layout: language toggle (left), logo (center), user icon (right)
  - **Language toggle**: displays current language code ("ES" or "EN"), clicking toggles between the two. Uses `useLanguage()` hook to get `language` and `setLanguage`. Import `Language` values from `src/i18n/types.ts`.
  - **Logo**: `<img>` with `src` from config. For now, just show restaurant name as text (since `/logo.svg` doesn't exist). Use `defaultConfig.name` from `src/config/restaurant.ts`.
  - **User icon**: A simple SVG person icon (inline SVG), non-interactive placeholder
  - Text color: `var(--color-text)`, slightly smaller font
  - A subtle bottom border or separator line below the header (matching screenshots — thin line separating header from content)
- **IMPORTS**: `useLanguage` from `../../i18n/LanguageContext.tsx`, `Language` from `../../i18n/types.ts`, `defaultConfig` from `../../config/restaurant.ts`
- **CSS VARIABLES USED**: `--color-text`, `--color-text-secondary`, `--spacing-md`, `--spacing-lg`, `--font-size-sm`
- **GOTCHA**: The language toggle is a button styled as text (not a dropdown). On click, it toggles: if current is ES, switch to EN; if EN, switch to ES.
- **VALIDATE**: `npx tsc -b --noEmit`

### Task 3: CREATE `src/components/Layout/ProgressBar.tsx` + `ProgressBar.css`

- **ACTION**: Create the progress bar showing booking flow advancement
- **IMPLEMENT**:
  - `ProgressBar` component (no props — reads from booking context)
  - Uses `useBookingState()` to get `step`
  - Imports `TOTAL_STEPS` from `../../booking/types.ts`
  - Progress calculation: `(step + 1) / TOTAL_STEPS * 100` percent (step is 0-indexed)
  - Visual: a horizontal track (full width, thin, grey/muted) with a filled portion (white or primary color) from left
  - The progress bar is positioned between the card and the footer (below the card, above the back button)
  - On Welcome step (step 0), progress bar should still show a small amount of fill
  - Track: `var(--color-disabled)`, fill: `var(--color-text)`
  - Height: ~4px, with rounded ends
- **CSS VARIABLES USED**: `--color-text`, `--color-disabled`, `--border-radius-pill`
- **GOTCHA**: Do NOT hide the progress bar on the Welcome step. It should always be visible showing the user's position. On Welcome (step 0), show ~16% filled (1/6).
- **VALIDATE**: `npx tsc -b --noEmit`

### Task 4: CREATE `src/components/Layout/BackButton.tsx` + `BackButton.css`

- **ACTION**: Create the back navigation button
- **IMPLEMENT**:
  - `BackButton` component (no props — reads from booking context)
  - Uses `useBookingState()` to check current step and `useBookingDispatch()` for navigation
  - Renders a left arrow (`←` or inline SVG arrow) button
  - On click: dispatches `{ type: 'PREV_STEP' }`
  - Hidden on Welcome step (step 0) — there's nowhere to go back to
  - Positioned below the progress bar, left-aligned (matching screenshots)
  - Styled as a minimal icon button (no background, just the arrow)
- **IMPORTS**: `useBookingState`, `useBookingDispatch` from booking context, `Step` from booking types
- **CSS VARIABLES USED**: `--color-text`, `--spacing-md`
- **GOTCHA**: Use `Step.Welcome` to check if we should hide the button, not a magic number. Also need `import type` for types if only used as types.
- **VALIDATE**: `npx tsc -b --noEmit`

### Task 5: CREATE `src/components/Layout/Footer.tsx` + `Footer.css`

- **ACTION**: Create the footer with branding and privacy link
- **IMPLEMENT**:
  - `Footer` component (no props — reads from language context)
  - Uses `useLanguage()` to get `translations.common.poweredBy` and `translations.common.privacyPolicy`
  - Two lines:
    1. `{poweredBy} MEITRE` — the brand name "MEITRE" in spaced uppercase (letter-spacing)
    2. `{privacyPolicy}` — styled as a link (underline, lighter color)
  - Centered text, smaller font size
  - The privacy link is an `<a>` with `href="#"` (no real destination in prototype)
- **IMPORTS**: `useLanguage` from `../../i18n/LanguageContext.tsx`
- **CSS VARIABLES USED**: `--color-text-secondary`, `--font-size-sm`, `--spacing-md`, `--spacing-sm`
- **VALIDATE**: `npx tsc -b --noEmit`

### Task 6: UPDATE `src/App.css`

- **ACTION**: Add background styling and layout structure
- **IMPLEMENT**:
  - `.app` class: full viewport background with a warm, slightly blurred gradient or solid color. The screenshots show a warm golden/amber background behind the card — use a CSS gradient: `background: linear-gradient(135deg, var(--color-background) 0%, #5a3a28 50%, #8b6040 100%)`
  - `.app` flex layout: column, center both axes, min-height 100vh, padding for mobile spacing
  - `.booking-layout` class: flex column, full width, max-width constraint, gap between card and footer area
- **CSS VARIABLES USED**: `--color-background`, `--spacing-md`, `--spacing-lg`
- **VALIDATE**: Visual inspection — CSS-only change, no type-check needed

### Task 7: UPDATE `src/App.tsx`

- **ACTION**: Wire up all layout components into the provider tree
- **IMPLEMENT**:
  - Import: `BookingCard`, `Header`, `ProgressBar`, `BackButton`, `Footer`
  - Structure:
    ```
    <LanguageProvider>
      <BookingProvider>
        <div className="app">
          <div className="booking-layout">
            <BookingCard>
              <Header />
              <div className="step-content">
                <p>Step content placeholder</p>
              </div>
            </BookingCard>
            <ProgressBar />
            <BackButton />
            <Footer />
          </div>
        </div>
      </BookingProvider>
    </LanguageProvider>
    ```
  - The `step-content` div is where Phase 3 will render actual step components
  - Add a bit of CSS for `.step-content` in App.css (flex: 1, padding, centered content)
- **IMPORTS**: All layout components from `./components/Layout/`
- **GOTCHA**: Keep the existing `LanguageProvider` → `BookingProvider` nesting. Layout components go INSIDE the providers so they can access contexts.
- **VALIDATE**: `npx tsc -b --noEmit`

### Task 8: FULL VALIDATION

- **ACTION**: Run full build + lint
- **IMPLEMENT**:
  - `npm run build` — must pass (tsc -b && vite build)
  - `npm run lint` — must pass with 0 errors
  - Verify all files are correctly created in `src/components/Layout/`
- **VALIDATE**: `npm run build && npm run lint`

---

## Testing Strategy

### Validation Approach (Prototype — No Unit Tests)

Validation is via:
1. TypeScript compilation (`tsc -b`)
2. ESLint (`eslint .`)
3. Vite build (`vite build`)

### Edge Cases Checklist

- [ ] Progress bar shows correct fill at step 0 (Welcome) — ~16%
- [ ] Progress bar shows 100% at step 5 (Confirmation)
- [ ] Back button is hidden on Welcome step
- [ ] Back button is visible on all other steps
- [ ] Language toggle switches between ES and EN
- [ ] Translated text updates in footer when language changes
- [ ] Card is responsive: fills width on mobile, max-width on desktop
- [ ] All CSS uses custom properties (no hardcoded colors)
- [ ] No `import type` violations (verbatimModuleSyntax)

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

- [ ] `BookingCard` renders a rounded, shadowed card with surface color background
- [ ] `Header` shows language toggle (left), restaurant name (center), user icon (right)
- [ ] Language toggle switches between ES and EN, footer text updates
- [ ] `ProgressBar` shows step progress as a filled track (step/TOTAL_STEPS)
- [ ] `BackButton` dispatches PREV_STEP on click, hidden on Welcome step
- [ ] `Footer` shows "powered by MEITRE" and "Privacy policy" link
- [ ] Card is responsive: mobile-first, max-width on desktop
- [ ] All styles use CSS custom properties from index.css
- [ ] `npm run build` passes
- [ ] `npm run lint` passes

---

## Completion Checklist

- [ ] All 8 tasks completed in order
- [ ] Each task validated with `npx tsc -b --noEmit` after creation
- [ ] Level 1: `npx tsc -b --noEmit && npm run lint` passes
- [ ] Level 3: `npm run build` succeeds
- [ ] All acceptance criteria met

---

## Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| `noUnusedLocals` on context hook imports | MEDIUM | LOW | Ensure every imported hook is used in the component |
| CSS custom property typo (mismatch with index.css) | MEDIUM | LOW | Copy exact variable names from index.css |
| `react-refresh/only-export-components` on layout files | LOW | LOW | Each file exports only one component (default or named) — no hooks in these files |
| Logo image missing (`/logo.svg` doesn't exist) | KNOWN | LOW | Use restaurant name text as fallback; logo image can be added later |

---

## Notes

- **Background treatment**: The Meitre screenshots show a warm, slightly blurred photographic background behind the card. For the prototype, we use a CSS gradient approximating that warmth. A real deployment would use an actual background image with `backdrop-filter: blur()`.

- **Logo**: Since `/logo.svg` doesn't exist, the Header renders the restaurant name as text. Phase 5 (Validation & Demo) can add an actual SVG logo.

- **Progress bar positioning**: In the Meitre screenshots, the progress bar sits BELOW the card, above the back button and footer. This is outside the card's rounded corners area. The back button is below the progress bar, left-aligned.

- **Responsive strategy**: Mobile-first. Card has `width: 100%` with small margin on mobile. At 768px+, card gets `max-width: 600px` and horizontal centering. The overall page layout is a centered column.

- **Component composition for Phase 3**: `BookingCard` accepts `children`. In Phase 3, the `step-content` placeholder in App.tsx will be replaced with actual step components rendered conditionally based on `useBookingState().step`.
