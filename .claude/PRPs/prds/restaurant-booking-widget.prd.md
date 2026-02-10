# Restaurant Booking Widget

## Problem Statement

Independent restaurants without existing booking systems lose reservations because diners can't book online — they rely on phone calls or walk-ins. Our customers (restaurants) need a fast-to-deploy, embeddable booking widget so their diners can self-serve reservations, increasing booking volume and reducing operational friction.

## Evidence

- Mid-market restaurants are underserved by existing platforms: too small for Meitre, too cost-conscious for OpenTable commissions ($0.25-1.50/cover)
- Only 2 true white-label booking solutions exist (booknbook, Alex Reservations) — significant market gap
- Industry trend: 59% of diners prefer online booking; 1-second delay = 7% conversion drop
- Assumption — needs validation: customer acquisition cost and willingness-to-pay for our target segment

## Proposed Solution

A white-label, embeddable 5-step booking widget that restaurants can deploy on their websites. The widget guides diners through selecting guest count, date, service type, and time slot, then stores the reservation. Built as a standalone React app with i18n support (Spanish/English), it prioritizes fast deployment so restaurants can start accepting online bookings immediately. No backoffice, payments, or capacity management in v1 — assume infinite capacity.

## Key Hypothesis

We believe a fast-to-deploy booking widget will let restaurants start accepting online reservations sooner.
We'll know we're right when customers can go live within days and see increased reservation volume compared to phone/walk-in only.

## What We're NOT Building

- **Payment/deposits** — not needed for MVP validation
- **Backoffice/admin panel** — restaurants manage via direct data access for now
- **Waitlist management** — out of scope for v1
- **Inventory/capacity checks** — assume infinite capacity for now
- **Floor plan management** — not relevant to widget
- **Multi-channel booking** (Google, Instagram) — widget-only for v1

## Success Metrics

| Metric | Target | How Measured |
|--------|--------|--------------|
| Booking completion rate | >60% of users who start the flow complete it | Frontend analytics (flow step drop-off) |
| Time to complete booking | <90 seconds end-to-end | Frontend timing instrumentation |
| Deployment speed | Restaurant live within 1 day of onboarding | Time from config to production |
| New reservations per restaurant | >20% increase in first month | Reservation count before/after |

## Open Questions

- [ ] Customer acquisition cost and go-to-market strategy for restaurant customers
- [ ] Pricing model: flat monthly fee vs. freemium vs. per-booking commission
- [ ] Backend technology choice: what stack for the API and persistence layer?
- [ ] How will restaurants configure their services, hours, and branding without a backoffice?
- [ ] What confirmation mechanism for diners? (email, SMS, in-app only)
- [ ] Will the widget be embedded via iframe, script tag, or standalone page?

---

## Users & Context

**Primary User (v1): Diner**
- **Who**: A person wanting to reserve a table at a restaurant that has the widget on their website
- **Current behavior**: Calls the restaurant, walks in hoping for availability, or doesn't book at all
- **Trigger**: Visits the restaurant's website and wants to secure a table for a specific date/party
- **Success state**: Reservation confirmed with date, time, party size, and service type — visible confirmation

**Job to Be Done**
When a diner wants to eat at a specific restaurant, they want to quickly book a table online, so they can have a guaranteed spot without calling or showing up unannounced.

**Secondary User (future): Restaurant Owner**
- Will need a backoffice to view/manage reservations, configure availability, and see metrics
- Out of scope for v1 — restaurants receive reservation data directly from the backend

**Non-Users**
- Large restaurant chains with existing POS/booking integrations (OpenTable, Resy contracts)
- Non-restaurant businesses (hotels, salons, etc.)
- Diners who prefer phone bookings (not our problem to solve)

---

## Solution Detail

### Core Capabilities (MoSCoW)

| Priority | Capability | Rationale |
|----------|------------|-----------|
| Must | 5-step booking flow (Welcome, Guest Count, Date, Service, Time Slot) | Core product — matches proven Meitre UX pattern |
| Must | i18n support (Spanish + English) | Target market includes Spanish-speaking restaurants |
| Must | Backend API to store reservations | Reservations must persist — no value without storage |
| Must | Booking confirmation screen | Diner needs to know their reservation was created |
| Must | Restaurant configuration (name, logo, services, theme colors) | White-label requirement — each restaurant has its own branding |
| Should | Mobile responsive design | 59% of diners book on mobile — critical for conversion |
| Should | Progress indicator across steps | UX best practice — reduces abandonment |
| Should | Back navigation between steps | Diners need to correct mistakes without restarting |
| Could | Date availability from backend (available/unavailable days) | Would require capacity logic — can stub with all-available for now |
| Could | Email confirmation to diner | Increases trust but requires email infrastructure |
| Won't | Backoffice dashboard | Deferred to v2 |
| Won't | Payment processing | Deferred — not needed for MVP |
| Won't | Waitlist management | Deferred — assume infinite capacity |
| Won't | Multi-channel booking (Google, Instagram) | Deferred — widget-only for v1 |

### MVP Scope

The minimum to validate the hypothesis:
1. A configurable 5-step booking widget (React) that collects: guest count, date, service preference, and time slot
2. A backend API that receives and stores reservation data
3. A confirmation step showing the reservation summary
4. i18n support for Spanish and English
5. Restaurant branding configuration (name, logo, color theme)

### User Flow

```
[Visit restaurant website]
        |
        v
[Welcome Screen] -- "Hacer una reserva" -->
        |
        v
[Select Guest Count] -- 1-4 quick select, 5+ with +/- -->
        |
        v
[Select Date] -- horizontal date strip, scrollable -->
        |
        v
[Select Service Type] -- e.g. "Experiencia" / "Degustaciones" -->
        |
        v
[Select Time Slot] -- available times for selected date, prev/next day nav -->
        |
        v
[Confirmation] -- summary of booking, POST to backend -->
        |
        v
[Booking Stored] -- diner sees confirmation
```

**Persistent UI**: Restaurant logo header, language toggle, user icon, progress bar, back button, selection pills accumulating as steps complete.

---

## Technical Approach

**Feasibility**: HIGH

**Architecture Notes**
- **Frontend**: React 19 + TypeScript + Vite 7 (already scaffolded)
- **State management**: useReducer + Context pattern (proven in test branches)
- **Styling**: CSS custom properties for theming, colocated CSS per component
- **i18n**: Lightweight context-based system with typed translation objects (no heavy library)
- **Backend**: TBD — needs a simple REST API for reservation CRUD. Options: Node.js/Express, serverless functions, or any lightweight framework
- **Persistence**: TBD — PostgreSQL, SQLite, or managed DB. Reservations are simple structured data
- **Configuration**: Restaurant config (name, logo, services, hours, theme) loaded at widget init — can be a static JSON or API endpoint
- **Two prior implementations exist** on test branches (`test-vanilla-ui-implementation`, `test-prp-ui-implementation`) — significant reference material

**Technical Constraints**
- `erasableSyntaxOnly: true` in tsconfig — no TypeScript enums, use `as const` objects
- Node.js 18 on dev machine — Vite 7 dev server fails (requires Node 20.19+), but `npm run build` works
- React 19 uses `<Context value={...}>` not `<Context.Provider>`
- Strict ESLint rules: no refs in render, no setState in effects

**Technical Risks**

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| 1 sprint too tight for frontend + backend | Medium | Phase backend minimally — simple Express API with in-memory or SQLite store |
| Node 18 dev server limitation | Low | Use build-and-preview workflow, or upgrade Node in CI |
| White-label theming complexity | Low | CSS custom properties make this straightforward |
| No capacity management leads to overbooking | Medium | Acceptable for MVP — document as known limitation |

---

## Implementation Phases

<!--
  STATUS: pending | in-progress | complete
  PARALLEL: phases that can run concurrently (e.g., "with 3" or "-")
  DEPENDS: phases that must complete first (e.g., "1, 2" or "-")
  PRP: link to generated plan file once created
-->

| # | Phase | Description | Status | Parallel | Depends | PRP Plan |
|---|-------|-------------|--------|----------|---------|----------|
| 1 | Frontend Foundation | Project structure, theme system, i18n context, restaurant config, shared UI components (Header, ProgressBar, StepLayout, BackButton, PillBadge) | complete | - | - | `.claude/PRPs/plans/completed/frontend-foundation.plan.md` |
| 2 | Booking Flow Steps | All 5 step components (Welcome, GuestCount, DateSelection, ServicePreference, TimeSlot) + state machine (useReducer) + step transitions with animations | complete | - | 1 | `.claude/PRPs/plans/completed/booking-flow-steps.plan.md` |
| 3 | Confirmation & Summary | Confirmation step showing reservation summary, booking submission logic, success/error states | complete | with 4 | 2 | `.claude/PRPs/plans/completed/confirmation-summary.plan.md` |
| 4 | Backend API | REST API for reservation storage (POST /reservations, GET /reservations/:id), restaurant config endpoint, data persistence | complete | with 3 | 2 | `.claude/PRPs/plans/completed/backend-api.plan.md` |
| 5 | Integration & Polish | Connect frontend to backend, end-to-end flow testing, responsive polish, final theming | complete | - | 3, 4 | `.claude/PRPs/plans/completed/integration-polish.plan.md` |

### Phase Details

**Phase 1: Frontend Foundation**
- **Goal**: Establish the component library and infrastructure so booking steps can be built rapidly
- **Scope**: Theme CSS custom properties, i18n context + ES/EN translations, restaurant config type + loader, Header component (logo, language toggle, user icon, selection pills), ProgressBar, StepLayout, BackButton, PillBadge, Icons
- **Success signal**: Shared components render correctly with theming and i18n working

**Phase 2: Booking Flow Steps**
- **Goal**: Implement the core 5-step wizard that collects all reservation data
- **Scope**: BookingContext + bookingReducer (state machine), WelcomeStep, GuestCountStep (1-4 quick select + custom counter), DateSelectionStep (horizontal scrollable date strip + "More dates"), ServicePreferenceStep (configurable service options), TimeSlotStep (time grid + prev/next day navigation), step transition animations, direction tracking in reducer
- **Success signal**: A user can navigate through all 5 steps, make selections, go back, and all state is preserved

**Phase 3: Confirmation & Summary**
- **Goal**: Complete the booking loop with a confirmation experience
- **Scope**: ConfirmationStep component showing full reservation summary, submit booking action, success state UI, error handling for failed submissions
- **Success signal**: Completing the flow shows a reservation summary and triggers a submission

**Phase 4: Backend API**
- **Goal**: Persist reservations so they're not lost on page refresh
- **Scope**: REST API server (Node.js), POST /api/reservations endpoint, GET /api/reservations/:id endpoint, GET /api/config/:restaurantId for restaurant configuration, simple data persistence (SQLite or similar), basic input validation
- **Success signal**: Reservations can be created via API and retrieved by ID

**Phase 5: Integration & Polish**
- **Goal**: Wire everything together and ship a polished product
- **Scope**: Connect frontend submission to backend API, error handling for network failures, responsive CSS for mobile, final visual polish matching reference screenshots, end-to-end manual testing
- **Success signal**: Full flow works end-to-end: diner completes booking, reservation is stored, confirmation is displayed

### Parallelism Notes

Phases 3 and 4 can run in parallel as they touch different domains (frontend confirmation UI vs. backend API). Phase 5 depends on both being complete to integrate them.

---

## Decisions Log

| Decision | Choice | Alternatives | Rationale |
|----------|--------|--------------|-----------|
| State management | useReducer + Context | Redux, Zustand, Jotai | Lightweight, no extra deps, proven in test branches |
| i18n approach | Custom context + typed objects | react-intl, i18next | Minimal overhead, type-safe, already implemented in test branches |
| Styling | CSS custom properties + colocated CSS | Tailwind, CSS-in-JS, Sass | Matches existing conventions, simple theming, no build deps |
| Capacity management | Skip (infinite capacity) | Basic slot counting | MVP scope — acceptable limitation, reduces backend complexity |
| Backend for MVP | Simple REST API | GraphQL, serverless | Fastest to implement in 1 sprint, straightforward CRUD |

---

## Research Summary

**Market Context**
- White-label restaurant booking is an underserved niche with only 2 existing solutions
- Mid-market independent restaurants (our target) are priced out by OpenTable commissions and too small for Meitre
- Flat-rate pricing ($49-150/mo) is the industry trend — commission models are losing favor
- Mobile-first UX, minimal form fields, and sub-90-second flows are table stakes for conversion
- Multi-channel booking (Google, Instagram) is increasingly expected but can be deferred

**Technical Context**
- React 19 + TypeScript + Vite 7 scaffold is ready
- Two complete reference implementations exist on test branches with full 5-step flow, i18n, theming, and state management
- Strict TypeScript and ESLint rules are established (no enums, no refs in render, no setState in effects)
- Node 18 constraint limits dev server but not production builds
- CSS custom properties provide a clean path to white-label theming

---

*Generated: 2026-02-10*
*Status: DRAFT - needs validation*
