# v1 candidate evidence

Candidate 1.0.0-rc.1 at 79af411. Windows, Node 26.13.0, SQLite 3.54.0, Chrome 159, Codex in-session workers. Exact model identifier and aggregate token telemetry unavailable. No external model sessions authorized.

## Task and gate ledger

| Milestone | Task | Verdict and evidence |
|---|---|---|
| A | T01 | PASS detached baseline 819c354 |
| A | T02 | PASS feasibility inventory with named access limits |
| A | T03–T04 | PASS reproducible synthetic controls and resource graph rejection |
| A | T05 | BLOCKED full routing matrix. Explicit Quick and fresh paths observed. Automatic routing, full config replay and blocked work scheduling outstanding |
| A | T06 | PASS early explicit installed price path with staged, unstaged and same-file edits preserved. Legacy race diagnosed separately |
| B | T07 | BLOCKED full discriminating suite. Rally discovery asked about late verification and obtained policy before dependent work. PRD supported design, architecture and QA |
| B | T08 | BLOCKED comparative live architecture cases. Rally contract and SQLite rationale observed |
| B | T09 | BLOCKED existing app scaffold trial. Fresh Rally runbook, restart and real read passed |
| B | T10 | BLOCKED complete, partial and absent reference comparisons with timing. Supplied Rally direction implemented directly |
| B | T11 | PASS scoped preview, render, revision, wrong-slot control and reusable components |
| B | T12 | PASS consumer workers used named dependencies, writer scopes and criteria from Rally plan |
| C | T13–T14 | PASS HTTP, SQLite, consumer vectors, integration and actual renders. Simulator and browser emulation limits apply |
| C | T15 | PASS independent seeded high finding and corrected control. Candidate audit added explicit Balanced default and unsupported Markdown reference rejection, with targeted reruns |
| C | T16 | PASS Playwright detected swapped ID, repeat in reverse order passed. Seeded gateway FAIL on first cold invocation, retry passed on both clean seeds, recorded as flaky |
| C | T17 | PASS concurrent and serial reservation outcomes and additive closed field recheck. See timing below |
| D | T18–T19 | PASS deterministic clean build and 48 standalone host outputs, dependency closure and portable lifecycle controls. Host behavior tracked under T20 |
| D | T20 | BLOCKED native live matrix and natural routing |
| D | T21 | BLOCKED cross-host transfer, migration exercise and refactor control. Local price, race, conflicting reschedule policy and stale Done recovered in fresh agents |
| E | T22 | PASS stepped in-session agent-produced Rally web flow. Human visual approval and matched web benchmark remain outstanding |
| E | T23 | PASS Android 11 API 30 emulator, two fresh Maestro runs with separate SQLite checks. iOS BLOCKED on Windows |
| E | T24 | BLOCKED complete invocation matrix, restricted handoff negatives and human visual review. Representative installed role runs and producer-consumer links exercised |
| E | T25 | BLOCKED matched baseline. Two observed price runs below, no ranked conclusion |
| E | T26 | N/A execution, conditional protocol delivered under tests/scenarios/benchmark.md |
| E | T27 | BLOCKED release criteria remain open |

G1 approved for Rally, G2 contract consumed by two engineers, G3 clean local runbook read, G4 preview and integrated Chrome inspections with owner visual approval outstanding, G5 executable slices, G6 observed integration with scoped review corrections, G7 web and Android scenario evidence. Product R3 → AC3 → Schedule selection → POST /api/holds → SQLite claim → acceptance.mjs race and SQL readback is a representative trace.

## Host matrix

| Host | Source and installation | Explicit route and resource | Maintenance and standalone | Natural routing and lifecycle |
|---|---|---|---|---|
| Codex 0.180.0-alpha.5.1 | PASS isolated native marketplace and full and standalone install | PASS in-session desktop worker using explicit installed files for fresh and bug routes. CLI picker BLOCKED | PASS in-session price. Standalone behavior BLOCKED | BLOCKED natural routing and native upgrade/rollback |
| Claude Code | PASS generated native artifacts, CLI unavailable | BLOCKED | BLOCKED | BLOCKED |
| Antigravity 1.6.4 | PASS portable lifecycle rehearsal | BLOCKED | BLOCKED | BLOCKED natural routing, portable lifecycle PASS |
| OpenCode 1.18.30 | PASS portable lifecycle rehearsal and offline partial discovery | BLOCKED | BLOCKED | BLOCKED natural routing, portable lifecycle PASS |

See [host feasibility](hosts/feasibility.md) and [commands](hosts/README.md). External live proof requires authorization for isolated synthetic sessions on each missing host, suitable installation and model access. Cross-host recovery requires two proven hosts.

## Integration and reproduction

- Clean checkout ran all 19 tests. Run `node --test tests/check.test.mjs tests/package.test.mjs tests/release.test.mjs tests/fixtures/lab.test.mjs tests/scenarios/measure.test.mjs`. Native hard links and junctions were checked with sandbox escalation. Fresh build content matched the working build.
- Local retained agent artifacts are in ignored work/v1-rally. Run `node --test foundation.test.mjs server/api.test.mjs`, `node preview/check.mjs`, `node client/check.mjs`, `node client/live.mjs` and `node acceptance.mjs --reverse` there with Chrome and Playwright. Use the scenario protocol from a clean checkout to produce a new trial.
- Provider and consumer shared contract 5fe1c983. Provider event range on 2026-12-28 UTC was 17:55:31–17:58:21, inside server/. Consumer event range began 17:55:49 and extended past 17:57:49, inside client/. Provider edited at 17:56:53 UTC and consumer completed vectors at 17:56:54 UTC. Root owned shared interface and integration. Contract e144eeb added closed with foundation, preview fixture, frontend and tests updated. HTTP and browser races proved one S1 owner and loser recovery through S2. Serial subset passed in 102.5 seconds in work/v1-serial. The parallel workers implemented a larger scope, so these durations cannot rank execution modes.
- Independent review reproduced clock rewind after reassignment and unbounded hold retries. Root persisted expiry during successful writes and limited same-key retry in client storage. Foundation and server rerun passed 13 tests including clock rewind. Browser acceptance and consumer vectors reran. Follow-up independent review of these corrections remains open.
- Android isolated AVD booted with WHPX. Initial Maestro device handshake hung with split ADB ports. Retried using standard ADB. Both completed flows selected S2, stopped the app, relaunched, saw the same hold and confirmed an independent SQLite row for A on S2 only. See work/v1-mobile2.log and work/v1-rally/mobile. This was a native synthetic client authored by the main agent. No physical device, iOS runtime or real payment provider was exercised.
- Research and approval timing, aggregate tokens and tool traces were incomplete. Available price samples from first to last worker clock were 25.254 s without added skills (6 tool calls) and 40.668 s with explicit installed start (7 tool calls). Both passed the price oracle. These single-run observations do not meet the matched trial protocol. Fresh web baseline remains unmeasured.

Recommendation for this revision is local evaluation only. Resolve the host and cross-host gaps, complete the missing behavioral controls and visual approvals, and collect matched web and maintenance trials before calling v1 release-ready.

## Follow-up checkpoint for host transfer

The source candidate remains 79af411 (1.0.0-rc.1). The follow-up changed only local applications and evidence under Git-ignored work/, plus this report and the plan. Reopen the same checkout on Antigravity to retain those artifacts. A Git-only copy omits them.

| Task | Follow-up verdict and reproduction |
|---|---|
| T05, T10, T24 | PASS for the scoped complete-reference dashboard case. The main Codex agent explicitly read installed start, dispatch, operating rules and design guidance. It produced a design-only interactive preview without research or a service. Run `node work/v1-followup-design/check.mjs`. Chrome keyboard filtering and inline assignment preserved focus and the selected row at 390 and 1280 px. Renders and index.html are beside that check. Full routing, reference comparisons and human review remain BLOCKED. |
| T09, T21 | PASS for local existing-app scaffold, interface preservation and migration recovery. Scoped Codex workers exercised installed guidance. Run `node work/v1-followup-legacy/evaluator/check.mjs migration work/v1-followup-legacy/app` or `node work/v1-followup-legacy/evaluator/check.mjs refactor work/v1-followup-legacy/app work/v1-followup-legacy/original`. Use the retained evaluator for the clean scaffold replay. The retained trial used a real browser, HTTP and SQLite, checked 25 public interface cases, verified rollback on invalid input and a mid-backfill failure, and preserved pre-existing index and working-tree edits. The worker initially opened an older cache and then used verified candidate files before completing work. Cross-host recovery remains BLOCKED. |
| T13–T17, T22 | PASS for the affected Rally web checks after two independent review findings. The previous implementation returned expired or free and still confirmed a pending payment after a 1 ms clock rewind. Three regressions failed before correction (inventory read, booking read, rejected write). SQLite now persists the greatest observed booking time and rolls back rejected business operations within a savepoint. Two browser tabs also reproduced three same-key requests. The client now coordinates one retry across same-origin tabs and reloads. From work/v1-rally run `node --test foundation.test.mjs server/api.test.mjs` (16 PASS), `node client/retry.mjs`, `node client/check.mjs`, `node client/live.mjs`, `node preview/check.mjs` and `node acceptance.mjs --reverse` (PASS). Rerendered Rally screenshots are under work/v1-rally/preview and the Rally root. Owner approval is pending. |
| T18–T20 | PASS for local packaging and 19 tests with Windows link permissions. The default sandbox run returned EPERM for native hard-link creation and used a junction simulation. The escalated rerun passed all 19. Antigravity 1.6.4 and OpenCode 1.18.30 portable install and removal passed. OpenCode offline `opencode debug skill --pure` found all 12 roles after isolating XDG data, config, cache and state. The four-host live matrix remains BLOCKED. Claude Code was absent from PATH. |
| T23 | BLOCKED for fresh Android evidence against the Rally server correction at this checkpoint. The previous two Android runs remain historical evidence. Verify the disposable API 30 Rally AVD, install work/v1-rally/mobile/out/app.apk and run `node mobile/run.mjs` from work/v1-rally. iOS still requires an authorized macOS runtime. |
| T24 | PASS for restricted PRD-to-QA coverage planning. Fresh Codex consumers used the installed QA role. The complete PRD yielded AC1–AC7 coverage. The version omitting the late-payment disposition yielded explicit escalation of the missing late-success recovery policy and continued planning for inventory and confirmation. See work/v1-followup-handoff/qa-coverage.md and qa-restricted.md. Both are planning evidence. Other role pairings and owner visual review remain BLOCKED. |
| T25–T27 | T25 BLOCKED. No comparable new trials were collected. Freeze and validate the isolated environment and source identities before collecting three clean attempts per condition. Do not pool Codex and Antigravity timings. T26 remains N/A for execution. T27 remains BLOCKED. |

For the first Antigravity behavioral trial, use a disposable app and the current candidate package. Record native explicit invocation, its resolved start file and a linked supporting-file read, then independently verify a real maintenance change with the external oracle. Test natural routing separately. A successful Antigravity trial and the existing explicit Codex route can unlock the synthetic cross-host transfer. Use the [host guide](hosts/README.md) for local installation and the [scenario protocol](../tests/scenarios/protocol.md) for the actual probes.
