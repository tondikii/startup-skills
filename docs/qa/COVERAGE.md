# Rally QA coverage

Coverage is planned before implementation and updated with evidence. Product policy lives in `docs/product/PRD.md`; the interface is in `docs/architecture/CONTRACT.md`; flows are in `docs/design/DESIGN.md`.

## Risk-based proof matrix

| Criterion | Flow | Risk | Seed / precondition | Action | Observable and durable outcome | Layer / owner | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AC1 | F1, F2 | Guest cannot tell free from unavailable or failed | Fresh DB; S1 closed or both unavailable | Browse as guest; fail schedule read | Both states named; empty distinct from error; retry works | Preview + integrated / QA | preview-check, acceptance |
| AC2 | F2, F3 | Guest writes inventory or stale selection confirms | Fresh DB, S2 free | Guest selects S2; confirm; change S2 before member confirm | Sign-in prompt, zero bookings, then UNAVAILABLE clears selection and refreshes | Preview + API + E2E / QA | preview-check, api.test, acceptance |
| AC3 | F2, F4 | Two members both win S1 or one holds two slots | Fresh DB, two independent sessions A and B | Submit S1 holds concurrently; winner tries S2; hold at 09:58 for 10:00 | One 200 and one 409; one stored owner; ACTIVE_HOLD for second; hold expires at 10:00 | API race + integrated / Backend, QA | api.test race, acceptance |
| AC4 | F6, F2 | Staff closure displaces booking or stale member claims closed slot | Fresh DB, staff and member sessions | Close/reopen before claim; claim then close; member attempts staff route | Stale claim UNAVAILABLE; held slot closure UNAVAILABLE; records unchanged; member 403 | API + E2E / Backend, QA | api.test, acceptance |
| AC5 | F3, F5, F4 | One member reads, lists or pays for another's booking | A owns booking; separate B session | B lists, opens A id, pays A id; logout/login; reload as A | B sees empty list, 404 on id/pay; private UI cleared; A restored after reload | API + E2E / Backend, QA | api.test, acceptance |
| AC6 | F4 | Confirmation at or after expiry; duplicate or second charge | A holds at 09:00, expiry 09:05:00 | Verify at -1s, 0, +1s, +5s; replay same event; deliver second event | -1s confirms once; 0/+1s expire with one full refund; replay no new effect; second distinct charge refunds once; inventory correct | API clock matrix + storage / Backend | api.test payment matrix |
| AC7 | F4, F2 | Pending late capture displaces B or refunds twice; failure blocks slot | A pending or fails; B attempts S1 | B attempts before/at expiry; after expiry B holds; deliver A success twice; failure before expiry | B blocked before expiry, holds at expiry; A refunded once, B intact, no confirmation for A; failure frees immediately | API + restart / Backend, QA | api.test reassignment, acceptance |
| Persistence | F4 | Refund, deadline or owner lost on restart | File-backed DB | Restart process; read slots and booking; replay refund event | Inventory, refunds, original deadline and owner survive; replay idempotent | API restart / Backend | api.test restart |
| Recovery | F2, F4 | Duplicate hold from lost reply; duplicate pay on unknown | Faulting request or dropped response | Retry hold same key; pay with dropped response; check booking status | One hold and original deadline; one charge; UI offers status check not auto-pay | API fault + client check / Backend, Frontend, QA | api.test fault, client check |
| A11y / layout | F1-F6 | Clipped control, inaccessible state, horizontal scroll | Phone 320/390, transition 760/761, desktop 1280 | Keyboard select/confirm, conflict focus, dialog escape, screenshots | No overflow; focus visible and restored; states announced; targets >=44px | Preview + E2E / Design, QA | render checks, screenshots |

## Minimum independent evidence

- API integration against real SQLite with independent connections, two-process race and a frozen injectable clock. This is the authority for AC3, AC4, AC5, AC6, AC7 and persistence.
- Preview Playwright check against fixture adapter only. It proves UI states and exact emitted IDs; it cannot prove server behavior. A swapped-ID negative control must fail.
- Live Playwright acceptance on a clean file with separate browser contexts for guest, Member A, Member B and staff. It proves the real entry, session isolation, stored outcomes and UI recovery. Payment remains a labeled simulator.
- Screenshots at 320, 390, 760, 761 and 1280 for Home, Schedule, checkout, confirmed and staff. Hardware devices and screen readers are not available; report that limit rather than imply device coverage.

## Evidence conventions

- First failures are recorded before fixes. Recovered retries are labelled flaky. Deterministic outputs store runtime, command, seed/reset rule and result.
- Test-only clock and payment routes are enabled only with `--test-controls`; acceptance runs use a fresh temporary DB per run. Live mode keeps them 404.
- Final report maps PASS, FAIL, BLOCKED or N/A per gate with links to commands and artifacts. Limits: simulated payments only, loopback HTTP, synthetic accounts, no real provider acceptance.
