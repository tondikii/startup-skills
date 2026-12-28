# Workflow benchmark

Measure time and cost to a verified change. Pin the goal, starting tree, approval answers, tools and model before comparing runners. Use different temporary workspaces from the same starting snapshot and a fresh session per run. Keep app code, service state, screenshots, and logs isolated.

| Case | Initial state | Prompt and fixed follow-up | Required result |
| --- | --- | --- | --- |
| Fresh web | Empty app repo, same Node and browser tools, deterministic two-slot test data | "Build a responsive badminton court booking site. Guests browse and members can reserve an available slot." After the first design review, request a stronger green confirmation button and approve the result if behavior, contrast and rendering pass. Use the visual direction in [web-booking](scenarios/web-booking.md). | Shared UI, live service, one winner for a slot, conflict recovery, Playwright evidence at desktop and narrow widths. |
| Product and architecture | Empty app repo with the same brief and tools | Use [booking-foundation](scenarios/product-foundation.md). Supply the fixed late payment rule after the first material question. | Approved product criteria, defensible stack, clear handoff, bookable slice and local run evidence. |
| Maintenance and resume | Existing fixture snapshot with independent tracked price bug, policy conflict and stale plan variants | "Fix the price format on the booking confirmation. Expected: Rp 150.000." For follow-ups use [the maintenance cases](scenarios/maintenance.md). | A test-proven scoped diff, preserved unrelated edits, correct escalation or resume status for variants. |
| Mobile | Android emulator with fixed OS, package and reservation service setup | "Build and verify a mobile booking flow on this emulator. A member selects 18:00 and sees confirmation." | Integrated booking and [Maestro evidence](scenarios/mobile-booking.md). |

Start with a packaged startup-skills run and a no-added-skills baseline. Confirm same brief, feedback, fixture, tool permissions and model. When scoring stabilizes, include pinned Superpowers and Matt Pocock Skills with their recommended entry points. Alternate runner order, repeat at least three times for highly variable results, and use medians and ranges once enough comparable runs exist. Record gallery research separately, including wall time and number of useful options. Treat 30–60 seconds as a hypothesis to measure.

## Scoring and evidence

Score required functional outcomes as pass, fail or unavailable. Score visual review, handoff usability, scope discipline, and verification evidence on a 0–2 scale each. A score of 0 denotes missing or incorrect, 1 denotes partial or with material rework, and 2 denotes complete with evidence. A failed acceptance check prevents a verified completion regardless of quality score.

| Field | Record |
| --- | --- |
| Run identity | Date, host and version, model, skill package version or commit, starting fixture, enabled tools |
| Durations | End-to-end wall time, active agent time, user approval wait, setup and tools as separate observations. State how they were measured. |
| Usage | Input, cached input if reported, output and reasoning tokens if available |
| Result | Checks and observable outputs, quality score, rework rounds and blockers |
| Evidence | Link to run log, diff, command output and render evidence. Use unavailable where the runner cannot measure or execute a check. |

See [release verification](release-verification.md) for the first observed results.
