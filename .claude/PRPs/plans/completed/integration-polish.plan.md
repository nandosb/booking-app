# Feature: Integration & Polish

## Summary

Connect the frontend booking widget to the backend REST API, add error handling for network failures, and apply responsive CSS polish. The ConfirmationStep currently simulates submission with a local `setTimeout(600ms)` — this phase replaces that with a real `fetch()` POST to `/api/reservations`. A thin API client module provides typed request/response handling. Error states show inline retry UI. Responsive CSS ensures the widget works well on mobile screens (375px+). This is the final phase — after this, the full end-to-end flow works: diner completes booking → reservation persists in SQLite → confirmation displayed.

## User Story

As a diner using the booking widget
I want my reservation to actually be saved when I confirm
So that the restaurant knows I'm coming and I have proof of my booking

## Problem Statement

The booking widget collects all reservation data (guest count, date, service, time slot) but the "Confirmar reserva" button only fakes submission with a 600ms delay. No data reaches the backend. Network errors are not handled. The widget has no responsive CSS for mobile viewports.

## Solution Statement

Replace the simulated submission with a real API call to `POST /api/reservations`. Add inline error display with a retry button for network failures. Add a minimal API client module (`src/api/reservations.ts`) to keep the component clean. Add responsive media queries for small screens (reduce padding, ensure no overflow). Restaurant ID is hardcoded as `'pausa'` for MVP (single-restaurant scope).

## Metadata

| Field            | Value                                             |
| ---------------- | ------------------------------------------------- |
| Type             | ENHANCEMENT                                       |
| Complexity       | LOW-MEDIUM                                        |
| Systems Affected | src/booking/steps/ConfirmationStep.tsx, src/i18n/*, src/api/ (new), src/App.css, src/index.css |
| Dependencies     | None (uses native fetch, backend already running)  |
| Estimated Tasks  | 7                                                 |

---

## UX Design

### Before State

```
╔═══════════════════════════════════════════════════════════╗
║                     CURRENT STATE                        ║
╠═══════════════════════════════════════════════════════════╣
║                                                          ║
║   ConfirmationStep                                       ║
║   ┌──────────────────────────────────────────────────┐   ║
║   │  "Confirmación"                                  │   ║
║   │  Comensales: 4 PERSONAS                          │   ║
║   │  Fecha: Lun. 15, Feb.                            │   ║
║   │  Servicio: Experiencia Pausa El Porvenir         │   ║
║   │  Hora: 11:00                                     │   ║
║   │                                                  │   ║
║   │  [Confirmar reserva →]  (button)                 │   ║
║   └──────────────────────────────────────────────────┘   ║
║            │                                             ║
║            ▼                                             ║
║   setTimeout(600ms) → setIsConfirmed(true)               ║
║   ❌ No API call                                         ║
║   ❌ No error handling                                   ║
║   ❌ Data lost on refresh                                ║
║                                                          ║
║   Mobile: No responsive adjustments                      ║
║                                                          ║
╚═══════════════════════════════════════════════════════════╝
```

### After State

```
╔═══════════════════════════════════════════════════════════╗
║                      AFTER STATE                         ║
╠═══════════════════════════════════════════════════════════╣
║                                                          ║
║   ConfirmationStep                                       ║
║   ┌──────────────────────────────────────────────────┐   ║
║   │  "Confirmación"                                  │   ║
║   │  Comensales: 4 PERSONAS                          │   ║
║   │  Fecha: Lun. 15, Feb.                            │   ║
║   │  Servicio: Experiencia Pausa El Porvenir         │   ║
║   │  Hora: 11:00                                     │   ║
║   │                                                  │   ║
║   │  [Confirmar reserva →]  (button)                 │   ║
║   └──────────────────────────────────────────────────┘   ║
║            │                                             ║
║            ▼  fetch('/api/reservations', POST)           ║
║   ┌────────────────────┐     ┌────────────────────┐     ║
║   │  ✅ 201 Created    │     │  ❌ Network Error  │     ║
║   │  → isConfirmed     │     │  → submitError msg │     ║
║   │  → success screen  │     │  → retry button    │     ║
║   └────────────────────┘     └────────────────────┘     ║
║                                                          ║
║   Vite proxy /api/* → localhost:3000                     ║
║   Reservation stored in SQLite                           ║
║                                                          ║
║   Mobile: Responsive padding for 375px+ screens          ║
║                                                          ║
╚═══════════════════════════════════════════════════════════╝
```

### Interaction Changes

| Location | Before | After | User Impact |
|----------|--------|-------|-------------|
| ConfirmationStep "Confirmar" button | setTimeout(600ms), fake success | POST /api/reservations, real persistence | Booking actually saved |
| ConfirmationStep error state | None — always succeeds | Inline error message + retry button | User can recover from failures |
| Small screens (<400px) | Fixed padding, possible overflow | Reduced padding, fits 375px+ | Usable on all phones |

---

## Mandatory Reading

**CRITICAL: Implementation agent MUST read these files before starting any task:**

| Priority | File | Why Read This |
|----------|------|---------------|
| P0 | `src/booking/steps/ConfirmationStep.tsx` | PRIMARY edit target — contains handleConfirm to replace |
| P0 | `src/booking/steps/ConfirmationStep.css` | Styles to extend with error state |
| P0 | `server/types.ts` | API request/response shape (Zod schema) |
| P0 | `server/routes/reservations.ts` | Exact POST endpoint behavior, response format |
| P1 | `src/i18n/types.ts` | Where to add error translation keys |
| P1 | `src/i18n/es.ts` | Spanish error translations |
| P1 | `src/i18n/en.ts` | English error translations |
| P1 | `src/index.css` | CSS custom properties, where to add responsive styles |
| P1 | `src/App.css` | Layout styles, step-content padding |

---

## Patterns to Mirror

**CONFIRMATION_STEP_PATTERN (existing component structure):**
```typescript
// SOURCE: src/booking/steps/ConfirmationStep.tsx:1-14
import { useState } from 'react'
import { useBookingState, useBookingDispatch } from '../BookingContext.tsx'
import { useI18n } from '../../i18n/I18nContext.tsx'
import { defaultConfig } from '../../config/restaurant.ts'
import { CheckCircleIcon, ArrowRightIcon } from '../../components/Icons.tsx'
import './ConfirmationStep.css'

export function ConfirmationStep() {
  const state = useBookingState()
  const dispatch = useBookingDispatch()
  const { t } = useI18n()
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
```

**I18N_PATTERN (adding new translation section):**
```typescript
// SOURCE: src/i18n/types.ts:37-46
confirmation: {
  title: string
  guests: string
  date: string
  service: string
  time: string
  confirmed: string
  confirmButton: string
  newReservation: string
}
```

**CSS_BEM_PATTERN:**
```css
/* SOURCE: src/booking/steps/ConfirmationStep.css:45-71 */
.confirmation-step__cta {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  background: var(--color-button);
  /* ... */
}
.confirmation-step__cta:disabled {
  opacity: 0.6;
  cursor: wait;
}
```

**NO_SEMICOLONS — match existing TypeScript code style (no trailing semicolons)**

---

## Files to Change

| File | Action | Justification |
|------|--------|---------------|
| `src/i18n/types.ts` | EDIT | Add `errors` section to Translations interface |
| `src/i18n/es.ts` | EDIT | Add Spanish error messages |
| `src/i18n/en.ts` | EDIT | Add English error messages |
| `src/api/reservations.ts` | CREATE | Typed API client for reservation submission |
| `src/booking/steps/ConfirmationStep.tsx` | EDIT | Replace setTimeout with real API call + error handling |
| `src/booking/steps/ConfirmationStep.css` | EDIT | Add error message styles |
| `src/App.css` | EDIT | Add responsive media queries |

---

## NOT Building (Scope Limits)

Explicit exclusions to prevent scope creep:

- **Dynamic config loading from API** — frontend keeps using static `defaultConfig`. Config endpoint exists but wiring it to the frontend is unnecessary complexity for MVP (single restaurant)
- **Reservation ID display** — the API returns an ID but we don't show it to the user (no confirmation number needed for MVP)
- **Retry with exponential backoff** — simple single-click retry is sufficient for MVP
- **Loading skeleton/spinner** — the existing disabled button state with `opacity: 0.6; cursor: wait` is adequate feedback
- **Offline detection / service worker** — out of scope
- **State persistence (localStorage)** — out of scope, user restarts flow on refresh
- **Reducer changes for submission state** — submission is UI-local to ConfirmationStep, no need to add to the global reducer (keeps it clean for Phase 5 → future enhancement)
- **Extensive responsive redesign** — the 480px card layout is already mobile-friendly; only add edge-case padding adjustments

---

## Step-by-Step Tasks

Execute in order. Each task is atomic and independently verifiable.

### Task 1: EDIT i18n — Add error translation keys

- **ACTION**: Add `errors` section to Translations interface and both language files
- **EDIT** `src/i18n/types.ts`: Add after the `confirmation` section:
  ```typescript
  errors: {
    submitFailed: string
    networkError: string
    retry: string
  }
  ```
- **EDIT** `src/i18n/es.ts`: Add:
  ```typescript
  errors: {
    submitFailed: 'No se pudo completar la reserva',
    networkError: 'Error de conexión. Verifica tu internet.',
    retry: 'Reintentar',
  },
  ```
- **EDIT** `src/i18n/en.ts`: Add:
  ```typescript
  errors: {
    submitFailed: 'Could not complete the reservation',
    networkError: 'Connection error. Check your internet.',
    retry: 'Retry',
  },
  ```
- **VALIDATE**: `npx tsc -b`

### Task 2: CREATE `src/api/reservations.ts` — API client

- **ACTION**: Create typed fetch wrapper for reservation submission
- **IMPLEMENT**:
  ```typescript
  export interface CreateReservationRequest {
    restaurantId: string
    guestCount: number
    date: string
    serviceId: string
    timeSlot: string
  }

  export interface ReservationResponse {
    id: string
    restaurantId: string
    guestCount: number
    date: string
    serviceId: string
    timeSlot: string
    createdAt: string
  }

  export async function createReservation(data: CreateReservationRequest): Promise<ReservationResponse> {
    const response = await fetch('/api/reservations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      throw new Error(`Reservation failed: ${response.status}`)
    }

    return response.json() as Promise<ReservationResponse>
  }
  ```
- **PATTERN**: No semicolons. Use `import type` for type-only imports (if any). Types defined locally — no cross-import from server/.
- **GOTCHA**: Must NOT import from `server/` — separate tsconfig. Duplicate the request/response types.
- **VALIDATE**: `npx tsc -b`

### Task 3: EDIT `src/booking/steps/ConfirmationStep.tsx` — Wire API call

- **ACTION**: Replace setTimeout simulation with real fetch call and error handling
- **EDIT** the `handleConfirm` function (lines 22-28): Replace with:
  ```typescript
  const handleConfirm = async () => {
    setIsSubmitting(true)
    setSubmitError(null)
    try {
      await createReservation({
        restaurantId: 'pausa',
        guestCount: state.guestCount!,
        date: state.selectedDate!,
        serviceId: state.selectedService!,
        timeSlot: state.selectedTimeSlot!,
      })
      setIsConfirmed(true)
    } catch {
      setSubmitError(navigator.onLine ? t.errors.submitFailed : t.errors.networkError)
    } finally {
      setIsSubmitting(false)
    }
  }
  ```
- **ADD** import: `import { createReservation } from '../../api/reservations.ts'`
- **ADD** state: `const [submitError, setSubmitError] = useState<string | null>(null)` (after existing useState lines)
- **ADD** error UI to render (between summary `</dl>` and the button section): An error message div + retry button when `submitError` is set
  ```tsx
  {submitError && (
    <div className="confirmation-step__error" role="alert">
      <p>{submitError}</p>
    </div>
  )}
  ```
- **GOTCHA**: The `handleConfirm` becomes `async`. The `onClick={handleConfirm}` stays the same — React handles async event handlers.
- **GOTCHA**: `catch` block — ESLint `@typescript-eslint/no-unused-vars` would flag an unused error param. Use bare `catch` (no parameter) which is valid in modern TypeScript.
- **VALIDATE**: `npx tsc -b`

### Task 4: EDIT `src/booking/steps/ConfirmationStep.css` — Add error styles

- **ACTION**: Add error message styling
- **ADD** after `.confirmation-step__new-btn:hover` block:
  ```css
  .confirmation-step__error {
    width: 100%;
    text-align: center;
    color: #ff8a80;
    font-size: var(--font-size-sm);
    padding: var(--space-sm) var(--space-md);
    background: rgba(255, 138, 128, 0.1);
    border-radius: var(--border-radius-sm);
  }
  ```
- **PATTERN**: Use warm error color (#ff8a80 — soft red that fits the warm palette). Semi-transparent background matches existing pattern (e.g., `rgba(255, 255, 255, 0.08)` in summary).
- **VALIDATE**: `npx tsc -b && npm run lint`

### Task 5: EDIT `src/App.css` — Add responsive media queries

- **ACTION**: Add mobile responsive adjustments
- **ADD** at end of file:
  ```css
  @media (max-width: 480px) {
    .app {
      padding: var(--space-md);
    }

    .step-content {
      padding: var(--space-md);
      min-height: 260px;
    }
  }
  ```
- **RATIONALE**: On screens ≤480px (most phones), reduce outer padding from 24px to 16px (gains 16px card width), reduce step content padding from 24px to 16px, and lower min-height to avoid unnecessary scroll.
- **VALIDATE**: `npm run build`

### Task 6: Full static validation

- **ACTION**: Run all validation checks
- **VALIDATE**:
  - `npx tsc -b` — 0 type errors across all 3 tsconfigs
  - `npm run lint` — 0 lint errors
  - `npm run build` — frontend build succeeds

### Task 7: End-to-end integration test

- **ACTION**: Start server, complete full booking flow via curl, verify persistence
- **RUN**:
  ```bash
  npm run start:server &
  sleep 2
  # Health check
  curl -s http://localhost:3000/api/health
  # Create reservation (simulating what frontend will send)
  RESERVATION=$(curl -s -X POST http://localhost:3000/api/reservations \
    -H 'Content-Type: application/json' \
    -d '{"restaurantId":"pausa","guestCount":4,"date":"2026-02-20","serviceId":"experiencia","timeSlot":"11:00"}')
  echo "$RESERVATION"
  # Verify it persists
  ID=$(echo "$RESERVATION" | grep -o '"id":"[^"]*"' | cut -d'"' -f4)
  curl -s "http://localhost:3000/api/reservations/$ID"
  # Test validation error
  curl -s -X POST http://localhost:3000/api/reservations \
    -H 'Content-Type: application/json' \
    -d '{}'
  kill %1 2>/dev/null
  rm -f reservations.db
  ```
- **VALIDATE**: Health returns `{"status":"ok"}`, create returns 201 with ID, get returns saved reservation, empty body returns validation error

---

## Testing Strategy

### Static Analysis

| Check | Command | Validates |
|-------|---------|-----------|
| TypeScript compilation | `npx tsc -b` | All 3 tsconfigs type-check (app, node, server) |
| ESLint | `npm run lint` | All files lint clean |
| Frontend build | `npm run build` | Vite build produces dist |

### Integration Tests (manual curl)

| Test | Command | Expected |
|------|---------|----------|
| Health check | `curl localhost:3000/api/health` | `{"status":"ok"}` |
| Create reservation | `curl -X POST ... -d '{...}'` | 201 + `{id, ...}` |
| Get reservation | `curl localhost:3000/api/reservations/:id` | 200 + reservation data |
| Invalid body | `curl -X POST ... -d '{}'` | 400 + validation errors |

### Edge Cases Checklist

- [ ] Server down → fetch throws → error message shown with retry
- [ ] Invalid response body → catch block handles gracefully
- [ ] Navigator.onLine false → shows network-specific error message
- [ ] Rapid double-click on confirm → disabled state prevents duplicate
- [ ] Mobile viewport 375px → card renders without horizontal overflow
- [ ] Mobile viewport 320px → content remains usable

---

## Validation Commands

### Level 1: STATIC_ANALYSIS

```bash
npx tsc -b && npm run lint
```

**EXPECT**: Exit 0, no errors

### Level 2: FULL_BUILD

```bash
npm run build
```

**EXPECT**: Exit 0 — frontend build succeeds

### Level 3: SERVER_TEST

```bash
npm run start:server &
sleep 2
curl -s http://localhost:3000/api/health | grep -q '"ok"' && echo "PASS: health" || echo "FAIL: health"
RESERVATION=$(curl -s -X POST http://localhost:3000/api/reservations \
  -H 'Content-Type: application/json' \
  -d '{"restaurantId":"pausa","guestCount":4,"date":"2026-02-20","serviceId":"experiencia","timeSlot":"11:00"}')
echo "$RESERVATION" | grep -q '"id"' && echo "PASS: create" || echo "FAIL: create"
ID=$(echo "$RESERVATION" | grep -o '"id":"[^"]*"' | cut -d'"' -f4)
curl -s "http://localhost:3000/api/reservations/$ID" | grep -q '"guestCount":4' && echo "PASS: get" || echo "FAIL: get"
kill %1 2>/dev/null
rm -f reservations.db
```

---

## Acceptance Criteria

- [ ] All 7 tasks completed
- [ ] `npx tsc -b` exits 0 (all 3 tsconfigs pass)
- [ ] `npm run lint` exits 0
- [ ] `npm run build` exits 0 (frontend still builds)
- [ ] ConfirmationStep calls `POST /api/reservations` instead of setTimeout
- [ ] Error state shows inline message with retry capability
- [ ] i18n error keys defined in ES and EN
- [ ] Responsive CSS: widget fits 375px viewport without overflow
- [ ] Server integration tests pass (health + CRUD)
- [ ] Code style: no semicolons, no enums, `import type` for type-only imports

---

## Completion Checklist

- [ ] All 7 tasks completed in dependency order
- [ ] Each task validated immediately after completion
- [ ] Level 1: Static analysis (tsc -b + lint) passes
- [ ] Level 2: Frontend build still works
- [ ] Level 3: Server tests pass
- [ ] All acceptance criteria met

---

## Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Async handleConfirm + React state updates | Low | Low | React handles async event handlers fine; `finally` ensures isSubmitting resets |
| fetch not available in test environment | Low | Low | Native fetch available in Node 18+; E2E tests use curl not frontend |
| CORS issues in production | Medium | Medium | MVP is localhost-only; production deploy will need CORS config update |
| Double submission on slow network | Low | Medium | `isSubmitting` state disables button immediately; `finally` re-enables |

---

## Notes

### Design Decisions

1. **No reducer changes for submission state**: Submission is handled entirely within ConfirmationStep via local `useState`. This keeps the global BookingState focused on booking data flow (step navigation + selections). The reducer doesn't need to know about submission. Future phases (backoffice, webhooks) might add it to global state, but for MVP, local state is correct and simpler.

2. **Hardcoded restaurantId**: `'pausa'` is hardcoded in the API call. The backend config endpoint exists for future multi-restaurant support, but wiring it now adds complexity with zero MVP value (single restaurant).

3. **Error color (#ff8a80)**: A warm, soft red that harmonizes with the dusty rose palette. Pure red (#ff0000) would clash with the aesthetic. The semi-transparent background matches the existing pattern in `.confirmation-step__summary`.

4. **Minimal responsive scope**: The 480px max-width card is already mobile-friendly. Most phone screens (375px+) render it well with the default 24px padding. We only add a breakpoint to tighten padding on the smallest screens, gaining ~16px of usable width. No layout redesign needed.

5. **API client as separate module**: A thin `src/api/reservations.ts` keeps the fetch logic isolated from the component. Types are duplicated (not imported from server/) because they live in separate tsconfigs. This duplication is acceptable for 2 small interfaces and avoids cross-project imports.
