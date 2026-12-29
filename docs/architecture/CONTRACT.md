# Rally v1 contract

Principal owns this interface. Server, client and preview ship together. Consumers ignore additive response fields. Change required fields, states or meanings only with every consumer and its checks updated. No generated types.

## Local entry

- `foundation.mjs` exports `async createApp({file=':memory:', now=Date.now, preview=false, testControls=false}={})` returning `{db, server, deliver}`. The caller owns listening and shutdown. `now()` returns epoch milliseconds. `deliver` is the internal trusted simulator hook and is `undefined` only if no service is installed.
- `server/api.mjs` exports `install({db, now})` returning `{handle, available, deliver, snapshot}`. Tables and seeding are idempotent. `handle(req, res)` answers every `/api/` route except `GET /api/slots`, which `foundation.mjs` reads through `snapshot`. Unknown API routes return `404`.
- `foundation.mjs` serves `/` as `client/index.html` when present, assets under `/client/` and `/ui/`, and `/preview/` only with `--preview`. Application routes `/schedule`, `/bookings`, `/staff` and `/booking/:id` fall back to the client shell. Non-API unknown paths return `404`.
- UI modules under `/ui/` export `Home`, `Schedule`, `Checkout`, `Bookings`, `StaffConsole` and `SignInDialog`. `Home` and `Schedule` are also the preview entry. Props are defined in `docs/design/DESIGN.md`.

## Same-origin HTTP

JSON objects only. Responses are `Cache-Control: no-store` and carry `X-Server-Time` (epoch milliseconds from the trusted clock). POST requires `Content-Type: application/json` and exactly the listed fields; unknown or malformed fields return `400 INVALID`. Success is `200`. All timestamps are epoch milliseconds except display `date` and `time`. Only synthetic login accepts a caller-selected actor. Every other identity is resolved from the opaque `rally` session cookie (HttpOnly, SameSite=Strict, Path=/). Bound SQL is used throughout.

### Public reads

- `GET /api/slots` returns `{"slots":[...]}` ordered by start. Allowed shape:
  `{"id":"S1","venue":"Rally Jakarta","court":"Court 1","date":"2030-01-02","time":"10:00","price":150000,"closed":false,"available":true}`
  `closed` is true only for a staff closure. `available` is true only for a future slot that is not closed and has no confirmed or live held booking. The second seeded slot is `S2` at `11:00`. A slot already at or past `startsAt` is unavailable.
- `GET /api/time` returns `{"now":<epoch ms>}` from the trusted clock.
- `GET /api/session` returns `{"actor":null|"A"|"B"|"staff"}`.

### Session

- `POST /api/login` with `{"actor":"A"|"B"|"staff"}` returns `{"actor":...}` and sets a rotated session cookie.
- `POST /api/logout` with `{}` returns `{"actor":null}` and clears the cookie. The old token is invalid immediately.

### Members

- `POST /api/holds` with `{"slotId":"S1","key":"<uuid-v4>"}`, member only, returns `{"booking":...}`. `key` is a fresh `crypto.randomUUID()` per logical hold. The same `(actor,key)` with the same slot returns the original booking with its original `expiresAt`. The same key with another slot returns `409 KEY_REUSED`.
- `GET /api/bookings` returns `{"bookings":[booking,...]}` for the current member, newest first. Empty is allowed.
- `GET /api/bookings/:id` returns `{"booking":...}` for its owner. A foreign booking and an unknown booking both return `404 NOT_FOUND`.
- `POST /api/pay` with `{"id":"<booking id>","outcome":"success"|"failure"|"pending"}`, owner only. Starts at most one controlled simulation per booking and returns `{"booking":...}`. The client never supplies amount, timestamp or a callback result. If the booking already has a payment state other than `none`, return its current state without creating another charge. If the booking is no longer held, return `409 EXPIRED`. `pending` leaves the hold active and records no charge. `failure` releases the hold. `success` follows the trusted verification rule below.

Booking shape (exact base fields):

```json
{"id":"<opaque>","slotId":"S2","status":"held","expiresAt":1893557100000,"payment":"none","refunds":0}
```

- `status`: `held`, `confirmed`, `expired`, `failed`.
- `payment`: `none`, `pending`, `success`, `failure`.
- `refunds`: count of distinct full simulated refunds. It is independent of booking status.
- Display details join by `slotId`.

### Staff

- `POST /api/staff` with `{"slotId":"S1","closed":true|false}`, staff only, returns `{"slotId":"S1","closed":true}`.
- Staff may close a free future slot or reopen a staff-closed future slot. Setting the same desired state on a free future slot is harmless and returns success. A held, confirmed, started or past slot returns `409 UNAVAILABLE` and leaves state unchanged. Staff cannot access member booking endpoints.

## Trusted payment rule

The first pay simulation uses the booking ID as its charge event ID. Test-only delivery may use another event ID. For a success event:

1. The booking must have a payment initiated (`payment` is not `none`).
2. If the event ID already has a charge, return the current booking without another charge, refund or confirmation.
3. Otherwise record one charge of the booking amount in IDR. Confirm only when the booking is still `held` and trusted verification time is strictly less than `expiresAt`. On confirmation, keep the charge unrefunded. In every other case record one full refund on that charge and do not change the claimant or revive the hold. A held booking that misses the deadline becomes `expired`.
4. Set `payment` to `success`; never change a `confirmed` or `failed` status to another state because of a later event.

A failure event ends a pending hold immediately when verified before expiry (`failed`); at or after expiry the status is `expired`. Repeating a distinct failure event after a terminal state changes nothing.

## Errors and recovery

Errors return `{"code":...}` only: `400 INVALID`, `401 AUTH_REQUIRED`, `403 FORBIDDEN`, `404 NOT_FOUND`, `409 UNAVAILABLE | ACTIVE_HOLD | EXPIRED | KEY_REUSED`, `500 INTERNAL`.

- `UNAVAILABLE`: refresh the schedule, clear the selection and explain the conflict.
- `ACTIVE_HOLD`: resume the member's existing held booking; do not create a parallel hold.
- `EXPIRED`: refresh the booking and schedule; stop offering payment for it.
- `KEY_REUSED`: clear the local attempt and require a new selection.
- On `500`, an unreadable response or a timeout, the client treats the effect as unknown. For holds it checks the member's bookings, then may retry once with the same key if no matching booking appears. For payments it only reads the booking and never repeats a payment to resolve uncertainty.
- Session loss or actor change discards private state. Ignore responses that arrive after the actor changed.

## Test-only controls

Enabled only when `testControls: true` (CLI `--test-controls` or `RALLY_TEST_CONTROLS=1`). Without it these routes return `404 NOT_FOUND`.

- `POST /api/test/clock` with `{"at":<epoch ms or ISO string>}` or `{"advanceMs":<nonnegative integer>}` sets or advances the manual clock and returns `{"now":...}`. Effective business time remains monotonic because of `booking_clock`; use a fresh database for a new scenario.
- `POST /api/test/payments` with `{"bookingId":"<id>","eventId":"<opaque, default bookingId>","outcome":"success"|"failure"}` calls the trusted delivery hook without a session. It is the provider-side seam for late and duplicate events. It returns `{"booking":...}`.

The preview under `/preview/` uses fixtures only and never calls `/api/`.
