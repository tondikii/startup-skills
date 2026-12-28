# Worked scheduling decision

Consider a project where B2 requires exclusive holds, A2 requires a losing customer to recover and H1 permits viewing one's history. Flow F2 already identifies slots by ID. The owner has approved these rules and the shared SlotPicker presentation. The following paths are illustrative project inputs.

- Read product/booking.md sections B2, A2 and H1 and design/schedule.md F2. Principal alone writes api/reservation.schema.json and generated types. Design owns ui/SlotPicker.tsx and tokens. The foundation owner controls the lockfile.
- Before releasing parallel work inspect schema revision 3 for attempt identity, response deadline and conflict code. Check the seed has two free slots, the preview selects by ID and the test database accepts writes. If a check fails, withhold just the work that needs it.

Assume those checks have passed and the provider integration is undecided.

| ID | Outcome and owner | Dependency and write scope | Verification | Status and next action |
|---|---|---|---|---|
| R1 | B2 provider, backend | Schema 3 and storage. server/holds/ and tests/provider/ | Race two members, inspect one claim and one conflict, replay winner | Ready. Run failing contention test first |
| R2 | A2 recovery, frontend | Schema 3 and F2. client/schedule/ and tests/consumer/ | Select second slot, simulate conflict, preserve date and choose another available ID | Ready. Bind the approved component to a fixture adapter |
| R3 | B2 and A2 integration, QA | R1 and R2. tests/journeys/ | Two real sessions contend, loser books other slot, compare database with both UIs | Planned. Wait for both builds |
| H | H1 history, history owner | Existing authenticated read model. client/history/ and tests/history/ | Refresh shows own records only, switch account and verify no stale rows | Ready. Run while provider selection is open |
| P | Payment capture, backend | Provider decision. server/payments/ | Simulate unknown result and reconcile once | Blocked. Principal must verify provider capabilities and obtain required approval |

Launch R1 and R2 first to unlock R3. If only one writer is available, finish R1 then R2 and integrate immediately. H remains independent. A passing R2 fixture is insufficient for R3.

## Replanning

If expiresAt changes from UTC text to epoch milliseconds, freeze the affected interface. Principal updates schema and generated clients. Check fixtures, parser, provider serialization, timer, snapshot and refresh assertions. Reconfirm policy only if meaning changes. Reopen R1, R2 and R3 for affected checks. Preserve H if its read model excludes this field.

Reject a proposed R1 dependency on the R3 result because R3 already requires R1. Use an agreed schema example for the provider check. Reject simultaneous R2 and Design edits to SlotPicker. Assign the interface change to Design and schedule consumer work after it. If a resumed plan marks R3 Done but the trace contains only a mock request, reopen R3 and run the real service.
