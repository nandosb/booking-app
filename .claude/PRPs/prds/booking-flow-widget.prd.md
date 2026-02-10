# Booking Flow Widget — White-Label Restaurant Reservation System

## Problem Statement

Independent restaurants and experience venues rely on commission-based platforms (OpenTable, TheFork) that charge per-cover fees and own the guest relationship, or on expensive white-label tools (SevenRooms, Meitre) priced for high-end dining. Mid-market restaurants lack an affordable, brand-native booking widget they can embed on their own site while retaining full control of guest data and UX.

## Evidence

- OpenTable charges $0.25–$2.50 per cover on top of $149–$499/mo subscriptions — high-volume restaurants pay thousands in commissions annually.
- Meitre (YC-backed) proved the commission-free model works for fine dining in Spain, but doesn't target the broader independent restaurant market.
- 60% of customers who experience reservation problems share their negative experience on social media.
- Multi-step booking forms show 86% higher conversion than single-step forms; mobile multi-step forms outperform desktop by 15%.
- No current player offers framework-native components (everything is iframe-based), design-system-level theming, or native multi-language support.

## Proposed Solution

A white-label, multi-step booking flow widget built as a React component library. Restaurants configure it via a runtime config object (colors, logo, name, services, time slots) and embed it directly in their site. The flow follows the proven pattern: Welcome → Guest Count → Date → Service Preference → Time Slots → Confirmation. Bilingual (ES/EN) from day one. Fully responsive for web and mobile.

## Key Hypothesis

We believe a simple, affordable, brand-native booking widget will attract independent restaurants away from commission-based platforms.
We'll know we're right when restaurants can demo the full booking flow with their own branding and gather feedback from real diners.

## What We're NOT Building

- **Backend / API** — this is a frontend-only prototype with mock data
- **Payment processing** — no deposits, credit card capture, or transactions
- **Authentication** — no user accounts, login, or guest profiles
- **Table management / algorithms** — no floor plans, table assignment, or demand prediction
- **CRM / guest database** — no data persistence beyond the session
- **Admin panel** — restaurant configuration is via code/config, not a UI
- **B2B enterprise features** — not targeting chains or large operations

## Success Metrics

| Metric | Target | How Measured |
|--------|--------|--------------|
| Complete booking flow | All 6 steps navigable end-to-end | Manual walkthrough |
| Responsive layout | Usable on 320px–1440px+ viewports | Browser dev tools testing |
| White-label theming | Swap config → different restaurant branding | Config change demo |
| i18n support | Full ES/EN toggle without reload | Language switch in UI |
| Build passes | `npm run build` + `npm run lint` clean | CI / local commands |

## Open Questions

All resolved:

- [x] "Ver carta" CTA on Welcome screen — **decorative only**, no link target
- [x] Unavailable dates — **shown greyed-out**, not hidden
- [x] Max guest count — **16**
- [x] "Lista de espera" (Waitlist) button — **visual only**, no UI action triggered
- [x] Service types — config supports **up to 10** service types

---

## Users & Context

**Primary User**
- **Who**: A regular person (diner) looking to book a table at a restaurant or experience venue
- **Current behavior**: Visits the restaurant's website or a third-party platform, fills out a booking form
- **Trigger**: Decides to eat out → opens the restaurant's website → sees the booking widget
- **Success state**: Completes the full flow in under 60 seconds, sees a confirmation with their selections

**Job to Be Done**
When I visit a restaurant's website, I want to quickly book a table for my group on my preferred date and time, so I can secure my reservation without calling or using a third-party app.

**Non-Users**
- B2B software companies and enterprise chains — this targets independent restaurants and small venue operators
- Diners looking for restaurant discovery (this is not a marketplace — it's an embedded widget)

---

## Solution Detail

### Core Capabilities (MoSCoW)

| Priority | Capability | Rationale |
|----------|------------|-----------|
| Must | **6-step booking flow** (Welcome → Guest Count → Date → Service Preference → Time Slots → Confirmation) | Core product — matches proven Meitre pattern |
| Must | **Responsive layout** (mobile + desktop) | Majority of bookings happen on mobile |
| Must | **Runtime white-label theming** (colors, logo, restaurant name via config object) | Core value prop — brand-native experience |
| Must | **i18n (Spanish + English)** with in-app toggle | Multi-market requirement, native support is a differentiator |
| Must | **Progress bar** showing flow advancement | Standard UX pattern, reduces abandonment |
| Must | **Back navigation** at every step | Users must be able to correct mistakes |
| Must | **Chip-based summary** of prior selections in header | Progressive disclosure — users see what they've chosen |
| Must | **Real date picker** (no past dates, browser time) | Realistic prototype |
| Must | **Guest count selector** (quick buttons 1–4 + custom stepper for 5–16) | Matches screenshot pattern, max 16 guests |
| Should | **Animated step transitions** | Polish — makes the flow feel premium |
| Should | **Waitlist UI** on time slots screen (visual only, no action) | Shown in screenshots, visual completeness |
| Should | **"More dates" button** with expanded date view | Shown in screenshots |
| Should | **Day navigation** (previous/next day) on time slots | Shown in screenshots |
| Could | **Horizontal scrollable date strip** with touch support | Nice interaction on mobile |
| Could | **User icon** in header (non-functional placeholder) | Visual completeness |
| Won't | **Actual reservation submission** | No backend — confirmation is the end state |
| Won't | **Calendar modal** for "More dates" | Complex component, can be added later |

### MVP Scope

A fully navigable 6-step booking flow with:
- All steps rendering correct UI from the screenshots
- Runtime theming via a config object (swap colors/logo/name)
- ES/EN language toggle
- Responsive layout working on mobile (320px) through desktop (1440px+)
- Real date calculations (today forward, no past dates)
- State management via useReducer + Context
- Clean build (`npm run build` + `npm run lint` pass)

### User Flow

```
[Welcome Screen]
  ├── "Hacer una reserva" → [Guest Count]
  │                           ├── Select 1-4 (quick) or 5+ (stepper) → [Date Selection]
  │                           │                                          ├── Pick a date → [Service Preference]
  │                           │                                          │                   ├── Choose service type → [Time Slots]
  │                           │                                          │                   │                          ├── Pick time → [Confirmation]
  │                           │                                          │                   │                          └── ← Back
  │                           │                                          │                   └── ← Back
  │                           │                                          └── ← Back
  │                           └── ← Back
  └── "Ver carta" → (no-op or external link)
```

---

## Technical Approach

**Feasibility**: HIGH

**Architecture Notes**
- **React 19 + TypeScript** — functional components with hooks, strict mode
- **State machine via useReducer + Context** — booking state (step, guests, date, service, time) managed centrally; direction tracked in reducer state for animations
- **No enums** — `erasableSyntaxOnly: true` in tsconfig; use `const` objects + type extraction
- **CSS custom properties** for theming — runtime config maps to CSS variables on mount
- **Colocated CSS** per component — one CSS file per component, no CSS-in-JS
- **i18n via lightweight context** — typed translation objects (es.ts, en.ts) satisfying a `Translations` interface, no heavy library
- **Restaurant config as TypeScript module** — defines colors, logo URL, name, services, time slots, guest limits
- **React 19 patterns** — `<Context value={...}>` (not `.Provider`), no ref reads in render, no setState in effects

**Technical Risks**

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Node 18 incompatibility with Vite 7 dev server | Known | `npm run build` works; test via `npm run preview` or upgrade Node |
| ESLint strict rules causing unexpected errors | Medium | Follow documented patterns (no refs in render, no setState in effects) |
| CSS custom properties browser support | Low | Supported in all modern browsers; no IE11 target |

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
| 1 | Foundation & Config | Restaurant config types, theme system (CSS vars), i18n context + translations, booking state reducer + context | complete | - | - | [foundation-and-config.plan.md](../plans/completed/foundation-and-config.plan.md) |
| 2 | Layout Shell | Responsive card layout, header (logo/lang toggle/user icon), footer, progress bar, back navigation | in-progress | - | 1 | [layout-shell.plan.md](../plans/layout-shell.plan.md) |
| 3 | Step Components | Welcome, GuestCount, DateSelection, ServicePreference, TimeSlot, Confirmation — each with responsive CSS | pending | - | 2 | - |
| 4 | Interactions & Polish | Animated step transitions, chip summary in header, horizontal date scroll, day navigation on time slots | pending | - | 3 | - |
| 5 | Validation & Demo | Lint/build pass, responsive testing, create a second theme config to demo white-label capability | pending | - | 4 | - |

### Phase Details

**Phase 1: Foundation & Config**
- **Goal**: Establish the data layer and theming infrastructure everything else builds on
- **Scope**:
  - `src/config/restaurant.ts` — restaurant config type + default config (Pausa del Porvenir)
  - `src/config/theme.ts` — map config colors to CSS custom properties
  - `src/i18n/` — Translations interface, es.ts, en.ts, LanguageContext + hook
  - `src/booking/` — BookingState type, reducer, BookingContext + hook
  - `src/index.css` — CSS custom properties for theming (colors, spacing, radii)
- **Success signal**: Types compile, contexts render without error, `npm run build` passes

**Phase 2: Layout Shell**
- **Goal**: The persistent frame that wraps all steps — responsive card, header, footer, navigation
- **Scope**:
  - `src/components/Layout/` — BookingCard, Header (logo + lang toggle + user icon), Footer ("powered by" + privacy link), ProgressBar, BackButton
  - Responsive breakpoints: mobile-first, card fills viewport on small screens, centered with max-width on desktop
  - Background image/blur effect behind the card
- **Success signal**: Empty card renders correctly at 320px, 768px, and 1440px with header/footer/progress bar

**Phase 3: Step Components**
- **Goal**: All 6 booking steps with correct UI and interactivity
- **Scope**:
  - `src/components/steps/Welcome.tsx` — "Bienvenido" + two CTAs
  - `src/components/steps/GuestCount.tsx` — quick buttons (1–4) + stepper (5+)
  - `src/components/steps/DateSelection.tsx` — horizontal date strip (real dates, no past), "More dates" button
  - `src/components/steps/ServicePreference.tsx` — service type buttons from config
  - `src/components/steps/TimeSlot.tsx` — available times + waitlist + day navigation
  - `src/components/steps/Confirmation.tsx` — summary of all selections
  - Each step has colocated CSS
- **Success signal**: Full flow navigable end-to-end, selections persist across steps, back navigation works

**Phase 4: Interactions & Polish**
- **Goal**: Elevate from functional to polished
- **Scope**:
  - CSS transitions between steps (slide left/right based on direction)
  - Chip summary appearing in header as selections accumulate
  - Touch-friendly horizontal scroll on date picker
  - Day previous/next navigation on time slots screen
  - Focus management and keyboard accessibility basics
- **Success signal**: Flow feels smooth and intentional, not janky

**Phase 5: Validation & Demo**
- **Goal**: Prove it works and demonstrate white-label capability
- **Scope**:
  - `npm run lint` passes clean
  - `npm run build` passes clean
  - Test at multiple viewports (320px, 375px, 768px, 1024px, 1440px)
  - Create a second restaurant config (different name, colors, logo) to demo theming
- **Success signal**: Two differently-branded booking flows from the same codebase, clean build

### Parallelism Notes

Phases are sequential — each builds on the previous. Phase 1 establishes types and contexts that Phase 2 consumes. Phase 2 provides the layout shell that Phase 3 fills with step content. Phase 4 polishes Phase 3's output. Phase 5 validates everything.

---

## Decisions Log

| Decision | Choice | Alternatives | Rationale |
|----------|--------|--------------|-----------|
| State management | useReducer + Context | Redux, Zustand, XState | Lightweight, no extra deps, sufficient for 6-step flow |
| i18n approach | Lightweight typed context | react-i18next, FormatJS | No heavy library for 2 languages; type safety via Translations interface |
| Theming | CSS custom properties via runtime config | CSS-in-JS, Tailwind, SCSS variables | Zero runtime cost, works with colocated CSS files, true runtime swapping |
| Step navigation | Reducer-driven state machine | React Router, URL-based | No URL routing needed for embedded widget; keeps state centralized |
| Date handling | Native Date + browser time | date-fns, dayjs, Luxon | No extra deps for prototype; just need "today forward" logic |
| Enum alternative | const objects + type extraction | TypeScript enums | tsconfig `erasableSyntaxOnly: true` forbids enums |
| CSS approach | Colocated CSS files per component | CSS Modules, Tailwind, styled-components | Matches project convention, simple, no build config changes |

---

## Research Summary

**Market Context**
- Restaurant booking market splits into commission-based marketplaces (OpenTable, TheFork) and restaurant-first tools (Meitre, SevenRooms, Eat App).
- White-label solutions are underserved at the affordable end — most are enterprise-priced or iframe-based.
- Key gaps: no framework-native components, no design-system-level theming, weak multi-language support.
- Meitre validated the commission-free model for Spain's fine dining market but doesn't serve the broader independent restaurant segment.

**Technical Context**
- Fresh React 19 + TypeScript + Vite 7 scaffold — no existing booking logic to work around.
- Strict TypeScript and ESLint rules are well-documented; known patterns exist for all constraints.
- Node 18 limitation prevents dev server but builds work; no blocker for prototype.

---

*Generated: 2026-02-09*
*Status: DRAFT - needs validation*
