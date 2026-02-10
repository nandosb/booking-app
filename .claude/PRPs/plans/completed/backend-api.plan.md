# Feature: Backend API

## Summary

Create a REST API server using Hono (ultralight, ESM-native, TypeScript-first) with better-sqlite3 for persistence and Zod for validation. The server provides three endpoints: POST /api/reservations (create), GET /api/reservations/:id (retrieve), and GET /api/config/:restaurantId (restaurant configuration). Server code lives in a `server/` directory at the project root with its own `tsconfig.server.json`. Uses `tsx` for development (watch mode) and type-checks via `tsc -b` alongside the existing frontend.

## User Story

As a booking widget
I want to submit reservations to a backend API and retrieve them by ID
So that reservation data persists beyond the browser session

## Problem Statement

The frontend booking widget completes the full 5-step flow and shows a confirmation, but the "submit" is simulated with a local setTimeout. Reservations are lost on page refresh. There is no backend, no database, and no API. Phase 4 creates the persistence layer.

## Solution Statement

Add a Hono REST API server with better-sqlite3 for zero-config persistence. The server runs independently via `tsx` on port 3000. Vite proxies `/api/*` requests during development. Zod schemas validate incoming reservation data with type inference. The config endpoint returns static restaurant configuration matching the frontend's `RestaurantConfig` interface. Server TypeScript is type-checked by adding `tsconfig.server.json` to the existing `tsc -b` project references.

## Metadata

| Field            | Value                                             |
| ---------------- | ------------------------------------------------- |
| Type             | NEW_CAPABILITY                                    |
| Complexity       | MEDIUM                                            |
| Systems Affected | server/ (new), package.json, tsconfig.json, vite.config.ts, eslint.config.js |
| Dependencies     | hono, @hono/node-server, @hono/zod-validator, zod, better-sqlite3, tsx |
| Estimated Tasks  | 13                                                |

---

## UX Design

### Before State

```
╔═══════════════════════════════════════════════════════════╗
║                     CURRENT STATE                        ║
╠═══════════════════════════════════════════════════════════╣
║                                                          ║
║   Browser                                                ║
║   ┌──────────────────────────────────────────────────┐   ║
║   │  Booking Widget (React)                          │   ║
║   │  Step 1-5 → ConfirmationStep                     │   ║
║   │  "Confirmar reserva" → setTimeout(600ms)         │   ║
║   │  → local isConfirmed = true                      │   ║
║   │  → "Reserva confirmada" (fake)                   │   ║
║   └──────────────────────────────────────────────────┘   ║
║                                                          ║
║   Server: NONE                                           ║
║   Database: NONE                                         ║
║   Persistence: NONE — refresh loses everything           ║
║                                                          ║
╚═══════════════════════════════════════════════════════════╝
```

### After State

```
╔═══════════════════════════════════════════════════════════╗
║                      AFTER STATE                         ║
╠═══════════════════════════════════════════════════════════╣
║                                                          ║
║   Browser                          Server (port 3000)    ║
║   ┌──────────────┐                ┌──────────────────┐   ║
║   │ Booking      │  POST /api/    │ Hono App         │   ║
║   │ Widget       │ ─reservations→ │ ├─ CORS          │   ║
║   │ (Phase 5     │                │ ├─ Zod validate  │   ║
║   │  will wire)  │  ←── 201 ───  │ ├─ SQLite insert │   ║
║   └──────────────┘                │ └─ return {id}   │   ║
║                                   └──────────────────┘   ║
║         Vite proxy                        │              ║
║    localhost:5173/api/* ──────────►   localhost:3000      ║
║                                           │              ║
║                                   ┌──────────────────┐   ║
║                                   │  SQLite DB       │   ║
║                                   │  reservations.db │   ║
║                                   │  ┌────────────┐  │   ║
║                                   │  │ id (UUID)  │  │   ║
║                                   │  │ guest_count│  │   ║
║                                   │  │ date       │  │   ║
║                                   │  │ service_id │  │   ║
║                                   │  │ time_slot  │  │   ║
║                                   │  │ created_at │  │   ║
║                                   │  └────────────┘  │   ║
║                                   └──────────────────┘   ║
║                                                          ║
║   ENDPOINTS:                                             ║
║   POST /api/reservations        → create + return ID     ║
║   GET  /api/reservations/:id    → return reservation     ║
║   GET  /api/config/:restaurantId → return config JSON    ║
║                                                          ║
╚═══════════════════════════════════════════════════════════╝
```

### Interaction Changes

| Location | Before | After | User Impact |
|----------|--------|-------|-------------|
| POST /api/reservations | Does not exist | Creates reservation in SQLite, returns ID | Reservations persist |
| GET /api/reservations/:id | Does not exist | Returns reservation by ID | Can retrieve bookings |
| GET /api/config/:restaurantId | Does not exist | Returns restaurant configuration | Frontend can load config dynamically |
| `npm run dev:server` | Does not exist | Starts Hono server with watch mode | Developer can run API locally |

---

## Mandatory Reading

**CRITICAL: Implementation agent MUST read these files before starting any task:**

| Priority | File | Why Read This |
|----------|------|---------------|
| P0 | `package.json` | Current deps, scripts, type: module |
| P0 | `tsconfig.json` | Project references to extend |
| P0 | `tsconfig.node.json` | Pattern to mirror for tsconfig.server.json |
| P0 | `src/config/restaurant.ts` | RestaurantConfig interface — config endpoint must match |
| P0 | `src/booking/types.ts` | BookingState — reservation data matches these fields |
| P1 | `vite.config.ts` | Where to add proxy configuration |
| P1 | `eslint.config.js` | Where to add server file config |

**External Documentation:**

| Source | Section | Why Needed |
|--------|---------|------------|
| [Hono Node.js Getting Started](https://hono.dev/docs/getting-started/nodejs) | Setup | Server entry point pattern |
| [Hono CORS Middleware](https://hono.dev/docs/middleware/builtin/cors) | CORS | Middleware setup |
| [@hono/zod-validator](https://www.npmjs.com/package/@hono/zod-validator) | Usage | Request validation pattern |
| [better-sqlite3 API](https://github.com/WiseLibs/better-sqlite3/blob/master/docs/api.md) | Full API | Prepared statements, run/get/all |

---

## Patterns to Mirror

**TSCONFIG_REFERENCE_PATTERN (match existing tsconfig.node.json):**
```json
// SOURCE: tsconfig.node.json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.node.tsbuildinfo",
    "target": "ES2023",
    "lib": ["ES2023"],
    "module": "ESNext",
    "types": ["node"],
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "moduleDetection": "force",
    "noEmit": true,
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "erasableSyntaxOnly": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedSideEffectImports": true
  },
  "include": ["vite.config.ts"]
}
```

**AS_CONST_PATTERN (no enums — erasableSyntaxOnly):**
```typescript
// SOURCE: src/booking/types.ts:1-10
export const Step = {
  Welcome: 0,
  GuestCount: 1,
} as const
export type Step = (typeof Step)[keyof typeof Step]
```

**RESTAURANT_CONFIG_INTERFACE (API must return this shape):**
```typescript
// SOURCE: src/config/restaurant.ts:40-49
export interface RestaurantConfig {
  name: string
  logoUrl: string
  menuUrl?: string
  services: ServiceOption[]
  timeSlots: TimeSlotOption[]
  guestLimits: GuestLimits
  closedDays: number[]
  theme: ThemeConfig
}
```

**NO_SEMICOLONS — match existing TypeScript code style**

---

## Files to Change

| File | Action | Justification |
|------|--------|---------------|
| `tsconfig.server.json` | CREATE | TypeScript config for server code |
| `tsconfig.json` | EDIT | Add server reference to project references |
| `server/db/schema.ts` | CREATE | SQL table creation |
| `server/db/index.ts` | CREATE | Database initialization + query helpers |
| `server/types.ts` | CREATE | Reservation type + Zod schemas |
| `server/routes/reservations.ts` | CREATE | POST + GET reservation endpoints |
| `server/routes/config.ts` | CREATE | GET config endpoint |
| `server/app.ts` | CREATE | Hono app definition with middleware + routes |
| `server/index.ts` | CREATE | Server entry point |
| `package.json` | EDIT | Add dependencies + scripts |
| `vite.config.ts` | EDIT | Add API proxy for development |
| `eslint.config.js` | EDIT | Add server file configuration |
| `.gitignore` | EDIT | Add reservations.db |

---

## NOT Building (Scope Limits)

Explicit exclusions to prevent scope creep:

- **Frontend API integration** — Phase 5 (ConfirmationStep will call the API there)
- **Authentication/authorization** — out of MVP scope
- **Rate limiting** — out of MVP scope
- **Database migrations system** — overkill for single table, use CREATE IF NOT EXISTS
- **Multiple restaurant configs in DB** — static config for MVP, one hardcoded restaurant
- **PUT/PATCH/DELETE endpoints** — not needed for MVP (create + read only)
- **Email/SMS notifications** — out of MVP scope
- **Reservation status management** — all reservations are "confirmed" for now
- **Guest contact info (name, email, phone)** — frontend doesn't collect these yet

---

## Step-by-Step Tasks

Execute in order. Each task is atomic and independently verifiable.

### Task 1: Install dependencies

- **ACTION**: Install production and dev dependencies
- **RUN**:
  ```bash
  npm install hono @hono/node-server @hono/zod-validator zod better-sqlite3
  npm install -D @types/better-sqlite3 tsx
  ```
- **VALIDATE**: `npm ls hono @hono/node-server better-sqlite3 zod tsx` — all listed without errors

### Task 2: CREATE `tsconfig.server.json`

- **ACTION**: Create server TypeScript configuration mirroring tsconfig.node.json
- **IMPLEMENT**:
  ```json
  {
    "compilerOptions": {
      "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.server.tsbuildinfo",
      "target": "ES2022",
      "lib": ["ES2022"],
      "module": "ESNext",
      "types": ["node"],
      "skipLibCheck": true,
      "moduleResolution": "bundler",
      "allowImportingTsExtensions": true,
      "verbatimModuleSyntax": true,
      "moduleDetection": "force",
      "noEmit": true,
      "strict": true,
      "noUnusedLocals": true,
      "noUnusedParameters": true,
      "erasableSyntaxOnly": true,
      "noFallthroughCasesInSwitch": true,
      "noUncheckedSideEffectImports": true
    },
    "include": ["server"]
  }
  ```
- **MIRROR**: `tsconfig.node.json` — same structure, changed `include` to `["server"]`, tsBuildInfoFile path
- **GOTCHA**: Must use `"target": "ES2022"` (not ES2023) to match Node 18 capabilities
- **VALIDATE**: File created (validated in next task)

### Task 3: EDIT `tsconfig.json` — Add server reference

- **ACTION**: Add `tsconfig.server.json` to project references so `tsc -b` type-checks server code
- **EDIT**: Add `{ "path": "./tsconfig.server.json" }` to the references array
- **VALIDATE**: `npx tsc -b --dry` (should list all 3 configs)

### Task 4: CREATE `server/db/schema.ts`

- **ACTION**: Create SQL schema for reservations table
- **IMPLEMENT**:
  - Export a `CREATE_TABLE_SQL` string constant
  - Table: `reservations`
  - Columns: `id TEXT PRIMARY KEY`, `restaurant_id TEXT NOT NULL`, `guest_count INTEGER NOT NULL`, `date TEXT NOT NULL`, `service_id TEXT NOT NULL`, `time_slot TEXT NOT NULL`, `created_at TEXT NOT NULL DEFAULT (datetime('now'))`
- **PATTERN**: Pure SQL string export, no runtime deps
- **VALIDATE**: `npx tsc --noEmit -p tsconfig.server.json`

### Task 5: CREATE `server/db/index.ts`

- **ACTION**: Create database initialization and query helpers
- **IMPLEMENT**:
  - Import `Database` from `better-sqlite3`
  - Initialize database file at `./reservations.db`
  - Run schema SQL from `schema.ts` to create table (IF NOT EXISTS)
  - Export `db` instance for use in routes
  - Enable WAL mode for better concurrent read performance
- **GOTCHA**: `better-sqlite3` is CJS. With `tsx`, `import Database from 'better-sqlite3'` works because tsx/esbuild bridges CJS/ESM. For `tsc` type-checking, `@types/better-sqlite3` provides the type declaration.
- **VALIDATE**: `npx tsc --noEmit -p tsconfig.server.json`

### Task 6: CREATE `server/types.ts`

- **ACTION**: Create reservation types and Zod validation schemas
- **IMPLEMENT**:
  - `createReservationSchema` — Zod object:
    - `restaurantId: z.string().min(1)`
    - `guestCount: z.number().int().min(1).max(100)`
    - `date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/)` — YYYY-MM-DD format
    - `serviceId: z.string().min(1)`
    - `timeSlot: z.string().min(1)` — e.g. "11:00"
  - `Reservation` type: inferred from schema + `id: string` + `createdAt: string`
  - `CreateReservation` type: `z.infer<typeof createReservationSchema>`
- **PATTERN**: Use `as const` patterns, no enums
- **GOTCHA**: Use `import { z } from 'zod'` (Zod v3, not v4)
- **VALIDATE**: `npx tsc --noEmit -p tsconfig.server.json`

### Task 7: CREATE `server/routes/reservations.ts`

- **ACTION**: Create reservation CRUD routes
- **IMPLEMENT**:
  - Export a `Hono` router instance
  - `POST /` — validate body with `zValidator('json', createReservationSchema)`, generate UUID with `crypto.randomUUID()`, insert into SQLite, return `{ id, ...data, createdAt }` with status 201
  - `GET /:id` — query by ID, return reservation or 404 `{ error: 'Reservation not found' }`
  - Use prepared statements for queries (better-sqlite3 pattern: `db.prepare(sql).run(params)`)
- **IMPORTS**: `Hono` from `hono`, `zValidator` from `@hono/zod-validator`, `db` from `../db/index.ts`, schema from `../types.ts`
- **GOTCHA**: `crypto.randomUUID()` is available in Node 18+ globally
- **VALIDATE**: `npx tsc --noEmit -p tsconfig.server.json`

### Task 8: CREATE `server/routes/config.ts`

- **ACTION**: Create restaurant config endpoint
- **IMPLEMENT**:
  - Export a `Hono` router instance
  - `GET /:restaurantId` — return static restaurant config JSON matching `RestaurantConfig` interface
  - For MVP, ignore `restaurantId` param and return the default Pausa del Porvenir config
  - The config object is hardcoded in this file (duplicate of `src/config/restaurant.ts` defaultConfig) — Phase 5 can refactor to share types
  - Return the full config including theme, services, timeSlots, guestLimits, closedDays
- **GOTCHA**: Do NOT import from `src/` — server and frontend have separate tsconfigs. Duplicate the config data.
- **VALIDATE**: `npx tsc --noEmit -p tsconfig.server.json`

### Task 9: CREATE `server/app.ts`

- **ACTION**: Create the Hono application with middleware and route mounting
- **IMPLEMENT**:
  - Create `Hono` instance
  - Apply CORS middleware on `/api/*` allowing localhost origins (5173, 4173, 3000)
  - Mount reservation routes at `/api/reservations`
  - Mount config routes at `/api/config`
  - Add a health check: `GET /api/health` returning `{ status: 'ok' }`
  - Export the app instance
- **IMPORTS**: `Hono` from `hono`, `cors` from `hono/cors`, route modules
- **VALIDATE**: `npx tsc --noEmit -p tsconfig.server.json`

### Task 10: CREATE `server/index.ts`

- **ACTION**: Create the server entry point that starts listening
- **IMPLEMENT**:
  - Import `serve` from `@hono/node-server`
  - Import `app` from `./app.ts`
  - Call `serve({ fetch: app.fetch, port: 3000 })`
  - Log startup message: `console.log('Server running on http://localhost:3000')`
- **PATTERN**: Minimal entry point, all logic in app.ts
- **VALIDATE**: `npx tsc --noEmit -p tsconfig.server.json`

### Task 11: EDIT `package.json` — Add scripts

- **ACTION**: Add server-related npm scripts
- **EDIT**: Add to scripts object:
  - `"dev:server": "tsx watch server/index.ts"` — server with hot reload
  - `"start:server": "tsx server/index.ts"` — production server start
- **GOTCHA**: Do NOT modify existing scripts (dev, build, lint, preview)
- **VALIDATE**: `npm run start:server` — should start and respond to health check

### Task 12: EDIT `vite.config.ts` — Add API proxy

- **ACTION**: Add proxy configuration for development
- **EDIT**: Add `server.proxy` configuration:
  ```typescript
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
  ```
- **NOTE**: Vite dev server doesn't run on Node 18, but this config is ready for Node 20+ or CI
- **VALIDATE**: `npx tsc --noEmit -p tsconfig.node.json`

### Task 13: EDIT `eslint.config.js` — Add server files + EDIT `.gitignore` + full validation

- **ACTION**: Add ESLint configuration for server TypeScript files (node globals instead of browser)
- **EDIT** `eslint.config.js`: Add a new config block for `server/**/*.ts` files with `globals.node` instead of `globals.browser`, and without React plugins
- **EDIT** `.gitignore`: Add `reservations.db` to prevent database file from being committed
- **VALIDATE**:
  - `npx tsc -b` — 0 type errors across all 3 tsconfigs
  - `npm run lint` — 0 lint errors
  - Start server: `npm run start:server &`, wait 2 seconds
  - `curl -s http://localhost:3000/api/health` — should return `{"status":"ok"}`
  - `curl -s -X POST http://localhost:3000/api/reservations -H 'Content-Type: application/json' -d '{"restaurantId":"pausa","guestCount":2,"date":"2026-02-15","serviceId":"experiencia","timeSlot":"11:00"}'` — should return 201 with reservation ID
  - Extract the ID and `curl -s http://localhost:3000/api/reservations/{id}` — should return the reservation
  - `curl -s http://localhost:3000/api/config/pausa` — should return restaurant config
  - Kill server process

---

## Testing Strategy

### Static Analysis

| Check | Command | Validates |
|-------|---------|-----------|
| TypeScript compilation | `npx tsc -b` | All 3 tsconfigs type-check (app, node, server) |
| ESLint | `npm run lint` | Server files lint with node globals |
| Frontend build | `npm run build` | Existing frontend still builds |

### Integration Tests (manual curl)

| Test | Command | Expected |
|------|---------|----------|
| Health check | `curl localhost:3000/api/health` | `{"status":"ok"}` |
| Create reservation | `curl -X POST ... -d '{...}'` | 201 + `{id, ...}` |
| Get reservation | `curl localhost:3000/api/reservations/:id` | 200 + reservation data |
| Get missing | `curl localhost:3000/api/reservations/fake-id` | 404 + error |
| Invalid body | `curl -X POST ... -d '{}'` | 400 + validation errors |
| Get config | `curl localhost:3000/api/config/pausa` | 200 + restaurant config |

### Edge Cases Checklist

- [ ] Empty request body → 400 validation error
- [ ] Missing required fields → 400 with specific field errors
- [ ] guestCount = 0 → 400 (min 1)
- [ ] Invalid date format → 400
- [ ] Non-existent reservation ID → 404
- [ ] Database file created automatically on first run
- [ ] Server starts on port 3000 without conflicts
- [ ] CORS headers present in responses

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

**EXPECT**: Exit 0 — frontend build still works alongside server code

### Level 3: SERVER_TEST

```bash
npm run start:server &
sleep 2
curl -s http://localhost:3000/api/health | grep -q '"ok"' && echo "PASS: health" || echo "FAIL: health"
RESERVATION=$(curl -s -X POST http://localhost:3000/api/reservations \
  -H 'Content-Type: application/json' \
  -d '{"restaurantId":"pausa","guestCount":2,"date":"2026-02-15","serviceId":"experiencia","timeSlot":"11:00"}')
echo "$RESERVATION" | grep -q '"id"' && echo "PASS: create" || echo "FAIL: create"
ID=$(echo "$RESERVATION" | grep -o '"id":"[^"]*"' | cut -d'"' -f4)
curl -s "http://localhost:3000/api/reservations/$ID" | grep -q '"guestCount":2' && echo "PASS: get" || echo "FAIL: get"
curl -s http://localhost:3000/api/config/pausa | grep -q '"name"' && echo "PASS: config" || echo "FAIL: config"
kill %1 2>/dev/null
rm -f reservations.db
```

---

## Acceptance Criteria

- [ ] All 13 tasks completed
- [ ] `npx tsc -b` exits 0 (all 3 tsconfigs pass)
- [ ] `npm run lint` exits 0
- [ ] `npm run build` exits 0 (frontend still builds)
- [ ] Server starts via `npm run start:server`
- [ ] POST /api/reservations creates a reservation and returns 201 with ID
- [ ] GET /api/reservations/:id returns the reservation
- [ ] GET /api/reservations/:nonexistent returns 404
- [ ] POST with invalid body returns 400 with validation errors
- [ ] GET /api/config/:restaurantId returns restaurant configuration
- [ ] GET /api/health returns `{"status":"ok"}`
- [ ] reservations.db is created automatically and gitignored
- [ ] Code style: no semicolons, no enums, `import type` for type-only imports

---

## Completion Checklist

- [ ] All 13 tasks completed in dependency order
- [ ] Each task validated immediately after completion
- [ ] Level 1: Static analysis (tsc -b + lint) passes
- [ ] Level 2: Frontend build still works
- [ ] Level 3: Server tests pass (health + CRUD + config)
- [ ] All acceptance criteria met

---

## Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| better-sqlite3 CJS import with verbatimModuleSyntax | Medium | Medium | tsx handles CJS/ESM interop at runtime. @types/better-sqlite3 provides types for tsc. If tsc fails, use `createRequire` pattern. |
| Native module build fails on Node 18 | Low | High | better-sqlite3 provides prebuilt binaries for Node 18 LTS. If missing, `npm rebuild better-sqlite3`. |
| Port 3000 already in use | Low | Low | Document in README. Can change port via environment variable. |
| Zod v3 vs v4 confusion | Low | Medium | Explicitly install `zod` (v3). @hono/zod-validator is compatible with v3. Do NOT use `zod/v4` import path. |
| ESLint server config conflicts with frontend | Low | Low | Separate config block with `files: ['server/**/*.ts']` and node globals. |

---

## Notes

### Design Decisions

1. **Hono over Express**: Hono is ultralight (~14KB), ESM-native, and TypeScript-first. It has built-in CORS middleware and integrates with Zod for validation. Express would require @types/express, cors package, and manual validation setup.

2. **better-sqlite3 over async SQLite**: Synchronous API is simpler for sequential request handling. No callback/promise overhead. Prepared statements are fast. The tradeoff (blocking event loop) is acceptable for this MVP's scale.

3. **tsx over tsc+node**: tsx runs TypeScript directly via esbuild — zero compilation step, watch mode built-in, handles CJS/ESM interop. Type-checking is delegated to `tsc -b` (existing build command).

4. **Separate tsconfig.server.json**: The server needs `types: ["node"]` and should NOT include DOM types. Using the existing tsconfig.app.json (which has `types: ["vite/client"]` and DOM lib) would be incorrect.

5. **Duplicated config in server**: The config endpoint returns a hardcoded config object rather than importing from `src/config/restaurant.ts`. This avoids cross-tsconfig imports and keeps server/frontend fully independent. Phase 5 can extract shared types if needed.

6. **No authentication**: MVP scope — all endpoints are public. Future phases can add API keys or JWT.

7. **UUID for reservation IDs**: `crypto.randomUUID()` is available in Node 18+, no extra dependency needed. UUIDs prevent enumeration attacks and are URL-safe.

8. **WAL mode for SQLite**: Write-Ahead Logging improves concurrent read performance. Single-line setup with no downside for this use case.
