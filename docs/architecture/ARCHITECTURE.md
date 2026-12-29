# Rally architecture

## Boundary decision

[R1-R6](product/PRD.md) requires shared authoritative inventory, actor isolation, trusted deadlines and a controlled payment simulator. This is a local single-venue web release. One loopback Node process owns the interface, API and inventory; one SQLite file per scenario stores all durable state. Browser storage cannot arbitrate two members, and a managed database adds provisioning and network failure modes for two slots.

Chosen stack: Node.js 26 with built-in `node:http`, `node:sqlite` and plain HTML, CSS and ES modules. No package dependencies, build step or external assets. Node 26.13.0 with bundled SQLite 3.54.0 was verified locally on 2026-12-29. References: [Node SQLite](https://nodejs.org/api/sqlite.html), [Node HTTP](https://nodejs.org/api/http.html), [SQLite transactions](https://www.sqlite.org/lang_transaction.html). Revisit this choice before multi-host deployment, live payments, more than one venue or independently deployed clients. No capacity claim is made.

## Ownership and runtime

- `foundation.mjs` owns process startup, seeding, static assets and the `createApp` test seam. It serves `/client/`, `/ui/` and only with `--preview` serves `/preview/`. Non-API application routes fall back to `client/index.html` for client-side routing.
- `server/store.mjs` owns durable state and every domain transition. `server/api.mjs` owns HTTP validation, cookies and error mapping. `client/` owns navigation, selection, retries and views. `ui/` owns presentation and is shared by the live client and the fixture preview.
- `docs/architecture/CONTRACT.md` is the shared wire interface. `docs/design/DESIGN.md` owns flows and component props. Product rules stay in `docs/product/PRD.md`.

## Data and invariants

- `slots` stores S1 and S2 with venue, court, date, local time, price and start instant. A fresh database seeds the date once. Slots are not availability records.
- `closures` stores staff-withdrawn slots. A closure blocks new holds and further closure changes until reopened.
- `bookings` stores one member attempt identity `(actor, key)`, one slot, trusted expiry, price, status (`held`, `failed`, `confirmed`, `expired`) and payment (`none`, `pending`, `failure`, `success`). A partial unique index permits at most one confirmed booking per slot. Application checks inside the write transaction permit at most one live hold per member.
- `charges` stores one row per distinct simulated charge event. `refunded` is either zero or the full amount. Refund count is derived from these rows, never from booking status.
- `sessions` stores opaque session tokens and actors. Tokens rotate on login and are deleted on logout. The cookie is HttpOnly, SameSite=Strict, Path=/.
- `booking_clock` retains the greatest trusted instant observed by a committed transaction. This prevents a clock rewind from reviving an expired hold after reassignment.

## Transaction and time rules

Every API decision runs inside `BEGIN IMMEDIATE`, so one writer at a time validates availability and changes state, including across independent SQLite connections. After acquiring the lock, the transaction records `max(stored, now())` as trusted time and expires any held booking with `expiresAt <= at`. The domain operation then runs inside a savepoint. A rejected operation rolls back its own writes but keeps the trusted clock advance and expiry cleanup. Commit happens before the HTTP response.

A slot is available only when it is in the future, not staff-closed and has no confirmed booking or held booking with `expiresAt > at`. A hold expiry is `min(at + 300000, slot.startsAt)`. Equality is expired. Payment confirmation requires the booking to still be held and the verified event time to be strictly less than `expiresAt`.

## Failure, retry and recovery

- Hold attempts carry a client-generated UUID key scoped to the member. The unique `(actor, key)` row makes replay return the original booking and deadline. Reusing a key for another slot is rejected. A lost response is recovered by checking the member's bookings and retrying the same key, never by minting a new one.
- Payment requests carry no client amount or verification time. The service sets `pending`, then the simulator records one charge and verifies success or failure. Subsequent pay calls return the current state without creating charges. On an unknown response the client reads the booking; it never repeats a payment to resolve uncertainty.
- Trusted test delivery accepts an event ID. Replaying the same ID is idempotent. A new ID creates a distinct charge; if it cannot confirm the hold, it records one full refund and leaves the current claimant untouched.
- Schema changes must preserve existing fixtures across restart. Use a fresh file for incompatible experiments. The local demo does not claim production migrations, provider recovery or multi-host behavior.

## Test and QA seams

- `createApp({file, now, preview, testControls})` accepts an injectable clock for API tests. With `testControls`, the CLI exposes `POST /api/test/clock` and `POST /api/test/payments`; both return 404 otherwise. Test controls are for loopback QA only and must stay disabled for any shared deployment.
- All API responses carry `X-Server-Time` with the trusted instant. `GET /api/time` provides a public clock sync for the checkout countdown.
- `node --test app-tests/api.test.mjs` proves domain, concurrency, payment and persistence rules. `checks/preview-check.mjs` proves the fixture preview. `checks/acceptance.mjs` drives the integrated browser flows against real storage. Evidence limits are recorded in the plan and runbook.
