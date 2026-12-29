# Rally delivery plan

Baseline: branch `test/badmintoon-book-court` at `581f475`, with pre-existing untracked `opencode.json` preserved. Work is local; nothing is staged or committed. Product policy is in [PRD](../product/PRD.md). System decisions are in [Architecture](../architecture/ARCHITECTURE.md) and [Contract](../architecture/CONTRACT.md). Presentation is in [Design](../design/DESIGN.md). Coverage is in [QA coverage](../qa/COVERAGE.md).

## Slices

| ID | Outcome and criteria | Single writer / scope | Inputs | Observable proof | Status |
| --- | --- | --- | --- | --- | --- |
| F | Runnable foundation, seeded storage and shared interface (G3) | Main: `foundation.mjs`, `server/`, `package.json`, `RUNBOOK.md` | PRD R1-R6, contract | Fresh run yields two slots; API read and preview static route work; `node --test app-tests/api.test.mjs` passes foundation case | In Progress |
| D | Home and schedule preview, reusable screens and tokens (G4) | Main as Design: `ui/`, `preview/`, `checks/preview-check.mjs` | Product flows, contract data needs | Preview renders at 320-1280; S2 emitted; conflict, sold out, loading, offline states; owner direction and revision decision | In Review |
| S | Inventory, access, staff and holds (AC2-AC5) | Main as Backend: `server/store.mjs`, `server/api.mjs` | F, contract R2-R4 | API tests for access, hold replay, cutoff, staff both orders, concurrent one-winner race | Planned |
| P | Payment simulator, deadlines, refunds, recovery (AC6-AC7) | Main as Backend after S | S, contract R5-R6 | Clock matrix -1/0/+1 ms, duplicate and distinct charge, pending reassignment, failure release, restart, rollback | Planned |
| C | Live client integration and checkout recovery (AC1-AC7) | Main as Frontend: `client/` | Approved D components, contract | Session-aware routing, sign-in, hold, checkout, status checks, My bookings, staff console, conflict and privacy states; client checks pass | Planned |
| J | Integrated acceptance, review and runbook closure (G6-G7) | Main: `checks/acceptance.mjs`, `app-tests/`, docs | S, P, C | Separate live contexts, real storage, staff close/reopen, race, reload, payment, expiry, refund, screenshots; review findings closed; docs reconciled | Planned |

## Dependency order

1. F starts immediately after product baseline and contract freeze. It unlocks D, S and P.
2. D uses the slot shape from the contract and never imports server or API code. Early preview is shown to the owner before full integration.
3. S and P share `server/store.mjs`; one writer (main) sequences them. S is proven before payment builds on it.
4. C starts after the preview revision is known and while S/P finish; it uses the same `ui/` components and keeps preview-only code out of the live graph.
5. J joins through the real server entry on a clean database after F, S, P and C pass.

## Status and evidence log

- 2026-12-29: Product baseline confirmed (members hold/pay, one Jakarta venue, Rp 150.000, staff close/reopen free slots, simulator, five-minute capped hold, strict deadline, one late-payment refund). PRD, architecture, contract, design handoff and QA coverage drafted.
- 2026-12-29: First working preview delivered at 14:38 WIB. `node checks/preview-check.mjs` passed all five widths and interaction states; 14 screenshots recorded under `artifacts/preview/`. Baseline `.schedule-confirm` color is `rgb(11, 58, 44)`. Foundation static serving and fixtures are working; backend API, live client and full tests remain to be built.
- Next: owner preview review and button revision, then F/S/P backend, C live client and J acceptance.

## Open decisions and approvals

- Owner preview feedback and requested button revision are pending.
- No provider, compliance or production access decision blocks this local release. Simulated payment boundary is explicit.
- Limits carried to final report: loopback HTTP, synthetic identity, no real device or screen-reader testing, no live payment provider.
