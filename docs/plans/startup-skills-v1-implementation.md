# startup-skills v1 implementation plan

**Approved and in execution · Branch `rebuild` · Repository `D:\Documents\skills\startup-skills`**

Build a fresh English skill library that takes a web or mobile product from a brief to a verified application and handles small fixes with little overhead. A user should be able to switch sessions or hosts and continue from project artifacts. The strongest test is whether a fresh agent can consume the previous role's work, make the right decision, and demonstrate the result.

The [v1 design specification](../specs/startup-skills-v1.md) and approved brainstorming decisions govern this plan. **Sections 9–11 are approved**, including the knowledge layers, language policy, distributions and evidence requirements. Their earlier proposal labels reflect the timing of the draft. The plan is approved. Execution, staging, commits and external runs require the applicable authorization.

## Execution record

Latest checkpoint (supersedes earlier status below). T20 BLOCKED on unchanged 79af411. Codex standalone passed. Claude Code 2.1.358 installed and discovered all 12 namespaced entries. The configured Claude provider rejected model calls with 429/1113. OpenCode loaded start and debugging separately, then live completion was blocked by free limits and an expired Go key. T27 awaits T20 and comparable T25 baselines. Runtime replay corrected the source-based Step 4 score. B1 failed delayed delivery and B3 failed browser conflict recovery. Neither condition has an accepted web run. See the [host matrix](../release-evidence.md#host-matrix).

Owner approved T01–T27 including local commits. The owner subsequently authorized official host CLIs and synthetic external sessions within existing quotas for T20 and T27. No publication or deployment. The original review language below is historical.

- T01 PASS. Starting c02cd59 tracked only .gitignore. Scoped commit 819c354 preserved both approved inputs. Detached work/v1-clean contained exactly three tracked files. Archive ce0b460 untouched.
- T02 inventory and host notes in [host guide](../hosts/README.md). Live checks tracked separately.
- T03–T04 PASS. f6fab57 and 3cc4290. Fixture controls twice per seed, graph checks including hard links, and metric controls passed. See [protocol](../../tests/scenarios/protocol.md).
- T05–T16 sources in 3cc4290. T06 Quick price repair passed in an isolated app using explicit installed files. Other behavioral checks in progress. T17 awaits both engineers. T18–T19 local package build and 18 tests passed including interrupted portable transitions.
- T20–T25 in progress or blocked by host access. T26 [protocol only](../../tests/scenarios/benchmark.md). No reference workflows invoked. T27 open. Resume by checking branch, installed content and observations before using prior evidence.

The current T01–T27 verdicts, reproduction commands, limitations and recovery actions are in [candidate evidence](../release-evidence.md). At source candidate 79af411, release readiness is BLOCKED. Resume with the open rows in that ledger.

## Review map

| Milestone | Task range | What a reviewer should be able to see |
|---|---|---|
| A. Prove the route early | T01–T06 | An installed agent can reach a supporting resource, repair a price bug in a dirty application repo, and avoid unnecessary planning. |
| B. Establish consumable decisions | T07–T12 | A brief produces approved product rules, a justified architecture, a runnable foundation, reusable UI, and executable slices. |
| C. Integrate and verify | T13–T17 | Independent engineers use one contract. The real service and UI work together. Review and QA find seeded defects. |
| D. Distribute and resume | T18–T21 | Full and standalone packages work on four hosts. An unfamiliar app and a new session retain user work and project intent. |
| E. Prove outcomes and cost | T22–T27 | Fresh web and mobile runs, visual review, comparative evidence and a release decision can be reproduced. |

**Start small.** First exercise the route that failed in the previous attempt. Run an installed skill against a synthetic price bug in a fresh host session. This exposes access, reference loading, scope and measurement failures before investing in the full library. Develop other ready tasks while external access is pending.

**Scope limits.** Keep the 12 skills in this plan. Use native host orchestration, optional specialist knowledge and selective deterministic tooling. Defer DevOps, production provisioning, deployment, store distribution, a mandatory CLI, public publication and licensing decisions. Use no Superpowers skill during this rebuild. A future comparison with that workflow requires separate user direction.

## How to execute and assess the plan

Each task has a stable ID, prerequisites, deliverables, acceptance conditions and a verification method. Numeric order is a reading aid. Follow the dependencies. A task producing a reviewed specification, fixture or adapter can close on its own evidence. Behavioral credit requires an actual agent run with the relevant package. Record a blocked demonstration separately and keep the corresponding capability open.

| Independent lane | Can start when | Coordination rule |
|---|---|---|
| Host feasibility and evaluation fixtures | T01 establishes the input baseline | Run T02 and T03 concurrently. Keep model access checks separate from local fixture design. |
| Shared procedures and risk references | T01 establishes the input baseline | One owner for each shared resource. Start T04 while host checks proceed. |
| Product, maintenance, and host packaging | T03–T05 supply evaluation and routing conventions | T06, T07 and T18 can overlap once their stated inputs exist. |
| Architecture, UX research, QA preparation | Product criteria for the affected scope are ready | T08 and T10 begin together. T16 can start coverage design from T07. |
| Foundation, screens, planning | Stack, relevant interfaces and UX are stable | T09 opens just the foundation needed by T11. T12 can plan ready slices before every screen is complete. |
| Backend and frontend | Contract, scoped ownership and the relevant foundation or UI are ready | T13 and T14 can run concurrently. T17 joins their outputs. |
| Host, app, and benchmark evidence | An identified candidate package and each task's inputs exist | Use separate workspaces. Run shared fixtures once where run conditions match. Recheck affected evidence after changes. |

Keep one active writer per shared file. Give each worker its objective, exact references, constraints, write scope, open dependencies, expected output and checks. The main agent owns user decisions, scheduling, shared integration and progress. Reuse workers on closely related work. Use a fresh reviewer where independence matters. Without delegation, switch roles in dependency order. Test the two strategies separately.

## Authoring contract for every skill

Maintain one source under `skills/<id>/`. Put shared knowledge in `references/`, specialist procedures beside their owning skill, deterministic checks in `scripts/`, reproducible scenarios in `tests/`, and human guidance in `docs/`. Treat `dist/` as generated output. The names of supporting files below describe responsibilities. Consolidate topics used together and avoid empty directories.

| Layer | Content | How to tell it works |
|---|---|---|
| L1 Discovery | Name, concrete activation cues, nearby intents and scope boundaries | A fresh host can select the intended role explicitly. Measure natural routing separately. |
| L2 Procedure | Inputs, ordered decisions, small and complex paths, resource triggers, owner, handoff, recovery and completion | With only the entry file, an agent knows its next action and which evidence it needs. |
| L3 Engineering knowledge | Conditional references with decision rules, alternatives, worked examples, counterexamples, failure modes and verification. Templates capture reusable artifact structure. | Give a consumer only the linked inputs. It can handle both a common case and a difficult boundary without inventing policy. |
| L4 Specialists | Optional stack skills and official documentation for version-sensitive or unfamiliar details | Compare a relevant specialist present, absent and incompatible. Preserve core behavior and disclose unresolved limits. |

**Definition of a finished skill.** Pair each procedure with a normal case and a discriminating case that exposes a shallow implementation. Explain how to recognize the situation, choose a method, handle failure and prove the result. Link a template only for recurring outputs. Include examples where judgment matters. Remove dead links, duplicated policy, boilerplate and unconditional bulk reads. Review actual decisions and outputs instead of imposing line counts.

Use English for all repository resources, including examples, fixtures, comments and metadata. Match conversation language to the user. For generated applications follow explicit instructions, repository conventions and then the conversation language. UI copy follows the target product. Keep IDs stable across languages.

## A. Prove routing, access and recovery early

### T01 — Establish a reproducible source baseline

**Depends on** user authorization to begin implementation.

**Deliver.** Confirm the workspace and branch. Inspect Git state, repository instructions, ignored output and user edits. Preserve the approved spec, including its final sections, and the reviewed plan in the source baseline under the authorized Git policy. Record the rebuild revision. Use `archive/pre-rebuild` at `ce0b460` only for lessons and regression descriptions. Create all sources, scripts, fixtures and metadata afresh.

**Accept.** A clean source snapshot contains the approved inputs. Existing ignored `work/` and `dist/` contents cannot satisfy any dependency. User changes, the archive and unrelated branches remain intact.

**Verify.** Compare the branch, tracked file list and scoped diff with the starting inventory. Inspect a separate clean checkout for the two inputs and absence of old implementations. At planning time the spec is untracked, so resolve that before relying on Git-based reproduction.

### T02 — Establish host and device feasibility

**Depends on** T01.

**Deliver.** For Codex, Claude Code, Antigravity and OpenCode, record the installed version, supported package location, discovery and invocation syntax, supporting-file access, tools, delegation, model service and applicable permissions. Check current official documentation and record the supporting URLs and dates. Inventory browser, database, Android or iOS runtime, device isolation, available disk, and benchmark telemetry.

**Accept.** Each target has a supported verification path or a named blocker with a next action. Identify a candidate for the first live trial, an authorized parallel-capable host and a cross-host pair. Separate authentication, shell policy, external model authorization, installation and behavioral execution.

**Verify.** Check local capabilities first. Use only authorized services and minimal synthetic inputs for live probes. Record which service would receive which fixture content before any required authorization. Respect earlier external-run rejections. Continue local checks while a host or device is unavailable.

### T03 — Define the evaluation protocol and independent fixtures

**Depends on** T01.

**Deliver.** Under `tests/`, define English prompts, fixed follow-up answers, initial trees or generators, hidden evaluation criteria, reset commands and isolated workspaces. Cover a blank Rally app, a legacy price bug, unrelated staged and unstaged edits, conflicting reschedule policy, a stale Done claim, competing bookings, duplicate and late payments, a wrong-slot preview, a seeded review defect and a flaky test. Keep evaluators outside the application workspace. Use deterministic clocks and stable IDs where needed.

**Accept.** Each case has a known starting state, expected observable outcome, intentional failure and reset path. Maintain independent app data per run. Start collection of timing, usage, context reads, tool events and rework before the first live task.

**Verify.** Regenerate each fixture twice from a clean source. Compare observable seed state and scoped Git fingerprints. Show that the evaluator rejects each intentionally wrong result and accepts a known valid result. A manual control proves the evaluator only.

### T04 — Implement shared knowledge, handoffs and structural checks

**Depends on** T01.

**Deliver.** Define shared guidance for risk and autonomy, context selection, scheduling, Git ownership, contracts, error recovery, accessibility, security, data compatibility, testing and evidence. Give each topic one owner. Provide a compact handoff example and gate matrix. Build deterministic source checks for IDs, metadata, local links, nested dependencies, missing resources, cycles and paths escaping the source root. Allow partial source checks while building and require exactly the 12 approved IDs for a release.

**Accept.** A standalone role can find applicable approval and safety rules directly. The producer links relevant decisions and open items. A new consumer can distinguish a business blocker from a reversible technical choice. The quick path avoids unrelated material.

**Verify.** Exercise valid and broken resource graphs, duplicate and mismatched IDs, fenced examples, external URLs, missing nested files and filesystem aliases. Review one quick and one complex handoff for unnecessary reads and duplicated text.

### T05 — Route work and coordinate execution with `start`

**Depends on** T03, T04.

**Deliver.** Write the router, scope decision examples and a reusable delegation format. Cover fresh build, feature, bug, refactor, resume, and focused requests. Read optional `.startup-skills/config.yaml` for autonomy and platforms. Infer defaults from user and repo. Use Balanced by default, Guided for extra checkpoints and Autonomous for reversible choices. Reuse approvals and escalate unresolved material policy. Prioritize ready work that unlocks dependencies.

**Accept.** Quick fixes avoid formal plans. Design-only requests stop at design. A small payment bug can escalate to Complex. A blocked provider decision leaves independent design and booking work ready. Start with 0, 0–2 and 2–3 active subagents for Quick, Standard and Complex when useful and permitted. Provide serial fallback and avoid nested delegation.

**Verify.** Replay the routing cases with and without configuration. Compare route, first action, loaded references, approval count, delegation rationale and stopping point. Use T06 and T20 to prove installed behavior and T17 to prove actual overlap.

### T06 — Demonstrate the first installed maintenance path with `onboarding` and `debugging`

**Depends on** T03–T05. Use the first available T02 host for the live check.

**Deliver.** Build progressive local, domain and system onboarding. Add a project-map example for hard-to-navigate repositories and a short reproduction report. Teach debugging to trace UI, state, API, persistence and provider evidence. Distinguish product, test, environment, configuration, contract, policy, intermittent and external failures. Test a hypothesis, protect against regression, fix the cause, and rerun the original path and callers.

**Accept.** Starting from a new, isolated host workspace, explicit `start` reaches the installed reference and corrects `Rp 150000` to `Rp 150.000` with a focused diff. Existing staged and unstaged edits survive. No PRD, full repository map or formal plan appears. A second case traces a visible UI symptom to its actual failing layer.

**Verify.** Use a minimal local skill installation supported by the chosen host. Capture the loaded file, failure for the intended reason, passing regression, scoped diff and before/after Git state. Keep the live result BLOCKED if only discovery succeeds. Retest the route through the final package in T20.

## B. Establish decisions that other roles can consume

### T07 — Turn an incomplete brief into approved requirements with `product-discovery`

**Depends on** T03, T04.

**Deliver.** Implement discover, extend, validate and clarify modes. Provide gap analysis, questioning, scope, invariants, non-functional constraints, lifecycle, failure and acceptance guidance. Prioritize scheduling, payments and identity references. Provide a domain pattern, PRD template, simple feature, extended booking and product delta examples. Use the PM as product consultant by default. Defer broad market research to relevant requests.

**Accept.** Extract existing facts before asking. Address one pivotal decision first and group related operational questions when useful. Keep global policy in the PRD and domain detail with its owner. Capture actors, permissions, constraints, IDs, success and failure outcomes, dependencies, exclusions and unresolved decisions. Scale from a small delta to high-risk payment rules. In Balanced mode present a short approval summary with links.

**Verify.** Give the agent a booking brief with no late-payment rule. It must surface the decision before designing dependent behavior. Supply a fixed answer, then test discovery from a supplied PRD with conflicting rules and a narrow feature request. Give Principal, Design and QA only the resulting references. Record any policy they have to guess.

### T08 — Choose and communicate architecture with `architecture`

**Depends on** T07 for product evidence and T04 for shared conventions.

**Deliver.** Cover design, extend, assess, evolve and clarify. Provide decision guides for stack constraints, web and mobile platforms, system boundaries, ownership, data modeling, migration, concurrency, consistency, authorization, reliability, performance and testability. Include a baseline template, optional domain and consequential decision patterns, and examples of a simple app, booking allocation, payment recovery and change impact.

**Accept.** Distinguish hard constraints from preferences. Explain consequential alternatives, verify technology-sensitive claims, choose the simplest suitable stack and keep appropriate existing tooling. Define a contract owner, shapes, errors, permissions, compatibility, fixture and generation strategy. Show how simultaneous requests, expiration, repeated callbacks and unconfirmed payments preserve product rules. Hand off stack and interface decisions as soon as stable.

**Verify.** Compare a single-venue transactional web brief with an offline mobile brief and an existing stack. Require decisions that respond to the constraints. Follow one create-reservation contract from inputs through success, unavailable and uncertain outcomes. Confirm an undecided payment provider blocks only dependent work. Repeat alignment with the UX needs in T10.

### T09 — Deliver a runnable foundation with `scaffold`

**Depends on** T08 approved decisions for the relevant foundation.

**Deliver.** Cover fresh and existing apps, package and lockfile ownership, environment examples without secrets, database and migration setup, shared interfaces, styling, preview entry, basic CI where justified, and test tooling. Provide a runbook pattern for setup, start, health, test, seed, reset and troubleshooting. Make the first small end-to-end path reusable in the first feature.

**Accept.** Expose UI, persistence and test foundations as they become ready. A clean app can render a real record through its handler and storage where applicable. An existing app keeps its working structure. Commit only under the active Git policy and authorization.

**Verify.** Follow only the generated project runbook from a fresh workspace. Exercise setup, start, an actual read, initial tests and data reset. Repeat against an existing app and compare dependency, configuration and unrelated file changes. A preview-only result leaves integration open.

### T10 — Derive UX flows and choose a visual direction with `ui-ux-design`

**Depends on** T07. Run alongside T08.

**Deliver.** Support design, research, extend, revise, redesign, audit and validate modes. Provide audience and intent analysis, navigation, critical journeys, screen and state coverage, research selection and visual critique guidance. Include a modular design handoff template and examples for customer booking, operator schedules and mobile recovery.

**Accept.** Connect criteria to customer and operator flows, permission boundaries, interruption, loading, empty, conflict, expiry, failure and recovery. Prioritize supplied assets and existing systems. For gaps, search targeted galleries and comparable live apps in parallel, screen thumbnails, inspect strong candidates and stop once choices suffice. Where useful, present 2–3 distinct, viewable options with direct sources, limitations, rationale and one recommendation. Check rights before reuse.

**Verify.** Run three briefs with complete references, partial references and no references. Confirm the complete case skips research, the partial case targets only gaps and blocked sources are disclosed. Record time and useful choices. Treat 3–5 searches, 10–20 thumbnails, 3–6 deeper inspections and 30–60 seconds as hypotheses. Compare UX data needs and callbacks with T08 before integrated work.

### T11 — Build and revise reusable UI with `ui-ux-design`

**Depends on** T10 direction and flow, T08 UI decisions, and the relevant T09 preview foundation.

**Deliver.** Provide practical visual guidance on hierarchy, typography, color, imagery, content density, spacing, motion, accessibility, responsive and device behavior. Cover progressive tokens and components, isolated previews, deterministic contract-compatible fixtures, review, feedback and selective invalidation. Include a component interface and a scoped revision example.

**Accept.** Render 1–3 representative screens early. For Rally, show home and schedule selection. Collect feedback and rerender affected consumers before expanding coverage. Supply actual component paths, events, states, tokens, preview commands, approvals and known gaps. Preserve prior decisions outside the change. Return policy and contract changes to their owners.

**Verify.** Inspect narrow, wide and transition layouts, long text, keyboard or touch, loading and conflict recovery. Change the confirmation button on request and inspect the affected screens and diff. Select the second of two available slots. Only that slot changes. Deliberately swap the fixture ID in an isolated control and ensure the check fails. Compare with the live path in T17.

### T12 — Convert outcomes to executable slices with `planning`

**Depends on** T07, T08 and the relevant T10 flow. T09 and T11 readiness govern individual slices.

**Deliver.** Add a plan template and worked example for coupled changes. Include outcome, acceptance IDs, dependency, owner, edit scope, shared files, source pointers, verification, status, evidence, blocker and next action. Describe how the orchestrator updates the same plan through Planned, Ready, In Progress, Blocked and Done. Detail near-term slices first.

**Accept.** Each ready slice can be demonstrated or tested. Booking history can proceed during a provider delay. A small formatting fix needs only a task and verification. A changed contract invalidates affected evidence and reopens dependent work. Keep unrelated progress.

**Verify.** Give another agent only the plan and its linked inputs. Ask it to select the next ready work, split reservation tasks between two engineers, and explain how integration will be proved. Reject dependency cycles, competing writers, unmapped criteria or unsupported Done claims.

## C. Integrate one real application slice

### T13 — Protect business invariants with `backend-engineering`

**Depends on** T08 contract, T09 persistence and T12 ready scope.

**Deliver.** Cover domain rules, validation, authorization, schema evolution, transaction boundaries, concurrency, idempotency, asynchronous effects, provider adapters, errors and recovery. Include a booking race, duplicate payment event and rollback example. Provide contract pointers, deterministic seeds, reset instructions and test evidence.

**Accept.** Enforce ownership, price and deadlines at trusted boundaries. For a contested slot, one customer wins and one receives unavailable. A repeat of the same attempt creates no extra reservation or charge. An expired hold cannot be confirmed after its slot is reassigned. A failed change preserves supported existing records.

**Verify.** Prove relevant tests fail for the expected reason before changing testable logic. Run rule, provider contract and real database integration checks. Use concurrent requests and inspect persisted counts. Exercise before, at and after the deadline with a controlled clock, duplicate callbacks, uncertain payment and recovery. Document the simulator boundary.

### T14 — Connect approved components with `frontend-engineering`

**Depends on** T08 shared contract, T09 UI setup, T11 ready components and T12 ready scope. Start while T13 is in progress when possible.

**Deliver.** Cover routing, identity, forms, queries, mutations, cache invalidation, local versus server state, retries, accessibility, device lifecycle and stale data. Show preview and production adapters consuming the same component. Add examples of conflict mapping and restoration after refresh.

**Accept.** Preserve the approved visual presentation. Connect the real service when available. Retain useful input and the original deadline across refresh. Clear a lost slot, reload choices and allow a retry. Isolate preview fixtures and entry points from production. Use safe recovery after uncertain outcomes.

**Verify.** Run client logic, component and consumer contract tests. Inspect the production entry graph, rendered UI with realistic data, keyboard or touch interactions and retry behavior. Compare component identity between live and preview paths. Finish real-service verification in T17.

### T15 — Detect and resolve defects with `code-review`

**Depends on** T03, T04. Use T13 and T14 outputs for integrated review.

**Deliver.** Define self-review, independent review triggers and a finding example. Trace actual diffs through requirements, callers, contracts, authorization, data lifetime, migration, concurrency, reliability, UX, accessibility, maintainability and test gaps. Require severity, location, trigger, impact, evidence, correction and regression proof.

**Accept.** A fresh reviewer detects an intentionally seeded late-payment or ownership defect and distinguishes it from optional polish. The implementer checks the finding, corrects valid defects, documents evidence against invalid claims and requests scoped re-review. Critical, high and mandatory acceptance failures block closure.

**Verify.** Run blind review on paired faulty and corrected diffs. Compare findings to withheld expected defects, inspect false positives and rerun affected checks. Record independent or self-review explicitly.

### T16 — Derive executable acceptance tests with `qa-engineering`

**Depends on** T07 for coverage design, T10 for interactions and T09 for the test environment.

**Deliver.** Provide a compact coverage pattern, Playwright and Maestro guidance, exploratory testing, setup, seed/reset, selectors, observable waits, device permissions, flaky test diagnosis and failure reporting. Link expected outcomes to product criteria and actions to UX. Assign rule and component coverage to engineering where sufficient.

**Accept.** Fresh web defaults to Playwright and mobile to Maestro. Respect suitable existing project tools. Automate critical journeys and changed risks against integrated paths. Verify persisted state where UI success alone is insufficient. Capture reproduction, expected and actual outcome, environment, trace or screenshot, and owner.

**Verify.** Have the agent write and run tests against controlled valid and faulty outcomes. The seeded fault must fail the right assertion. Reset and repeat in a different order. Surface a controlled retry recovery as flaky. Confirm production data is excluded. T22 and T23 provide end-to-end acceptance evidence.

### T17 — Prove parallel execution and contract compatibility

**Depends on** T02 authorized host, T12–T16 relevant capabilities and a working shared contract.

**Deliver.** Run backend and frontend as separate workers on one reservation outcome. Capture worker identity, contract revision, write scopes, shared-file owner, first and last substantive work events on a common clock, changed files and tests. Use isolated worktrees if needed. Have the main agent integrate both outputs.

**Accept.** Actual work intervals overlap, with edit or test events from both workers during the shared interval. Shared paths have one writer. The joined application uses real persistence and the approved component. A second run without delegation completes the same outcome serially. Mark parallel proof BLOCKED if the host cannot expose sufficient evidence.

**Verify.** Compare timestamps, task logs and diffs. Verify the later start precedes the earlier finish. Exercise two customers, confirm one persisted reservation, recover from the conflict and book the second slot. Compare independent preview and live seeds. Change one contract field and trace updated clients, fixtures, handlers, tests and affected approvals. Record the worker overlap and the server race as distinct results.

## D. Ship portable resources and verify maintenance

### T18 — Build one packaging path and four host adapters

**Depends on** T02 host format findings and T04 resource graph. Prototype with partial sources. Require complete sources for release packaging.

**Deliver.** Produce full and individual skill packages from canonical English sources. Target native repository marketplaces for Codex and Claude Code and portable Agent Skills for Antigravity and OpenCode. Confirm exact formats against current host documentation. Keep platform rules in adapters. Prefer native discovery and explicit invocation. Consider hooks only after measured discovery problems justify them.

**Accept.** Include all reachable supporting files and applicable shared rules inside standalone installs. Preserve relative links, anchors, metadata, version consistency and role access. Prevent source modification, alias or junction escapes, unrelated file replacement, duplicate active paths, and half-written output after failure. Keep application preferences separate from generated packages.

**Verify.** Build to temporary directories and inspect originals before and after. Relocate output outside the checkout. Traverse nested links and trigger missing dependencies, conflicting names, nonempty destinations, interrupted writes and aliases. Use isolated platform equivalents for unavailable filesystem features and report remaining gaps.

### T19 — Validate release packages and installation lifecycle

**Depends on** T05–T16 authored sources and T18.

**Deliver.** Assemble a versioned candidate from a clean checkout. Document full and standalone install, explicit invocation, expected discovery, support file lookup, customization, version checks, update, rollback, uninstall and troubleshooting per host. Record commands validated on each host and use consistent semantic versions. Keep setup free of mandatory configuration.

**Accept.** Each full package exposes exactly 12 intended skills. Each supported standalone package works without sibling sources. A standalone role can discover its required approval rules. An update preserves unrelated skills, application files and settings. An interrupted update has a recovery path.

**Verify.** Check all generated package graphs in isolation. Compare the generated inventory and versions with the source. Exercise clean install, update from a previous test version, rollback and removal against a disposable workspace containing a sentinel skill and user settings. Rebuild with the same inputs and compare content. T20 confirms live behavior.

### T20 — Verify the four-host matrix

**Depends on** T02 access and T19 candidate. Run independently per host.

| Host | Intended distribution | Required live evidence on this host |
|---|---|---|
| Codex | Native plugin via repository marketplace | Clean enablement, explicit start, resource read, standalone role, verified price fix |
| Claude Code | Native plugin via repository marketplace | Same checks using the verified namespaced entry |
| Antigravity | Portable skills in a supported location | Same checks with one active workspace installation |
| OpenCode | Portable skills in a supported location | Same checks including a verified explicit fallback |

**Deliver.** Maintain one row per host and version with separate columns for installation, explicit fresh and bug routes, natural routing, resource access, maintenance behavior, standalone invocation and lifecycle. Document the exact supported user actions.

**Accept.** Every host demonstrates explicit workflow execution, installed support-file access and a completed maintenance task with evidence. Confirm installed source identity. Record natural-language misses separately and document the working explicit path. An available CLI or visible name proves discovery only.

**Verify.** In independent fresh sessions, use the same plain fresh-build and bug prompts, then the documented explicit entry in clean sessions. Confirm first action, tool traces, changed files and red-to-green results. Distinguish an unavailable model, failed shell permission, missing resource and wrong route. Recheck affected hosts after adapter or shared-rule changes.

### T21 — Recover work across repositories, sessions and hosts

**Depends on** T06, T12, T19 and two T20 hosts with proven access for the transfer. Local cases can proceed earlier.

**Deliver.** Exercise local, domain and system onboarding. Add rescheduling to a documented app, handle a legacy app, preserve an existing public interface during refactoring and evaluate data compatibility through a migration failure. Prefer existing instructions, tests and indexes. Create a project map only when it saves repeated navigation.

**Accept.** Distinguish observed same-day rejection from a contradictory product note. Ask for the affected policy once, continue independent work, then use the fixed answer. A failed target allocation preserves the original reservation. Keep other user edits intact, including same-file edits. Update affected canonical sources only. Recover a stale Done claim from evidence in a new session.

**Verify.** Compare staged and unstaged content before and after. Check targeted regression, characterization and migration recovery results. Transfer only the repo and recorded evidence to a different host without conversation history. Require detection of a seeded failing recovery test, correction of the stale status, selection of the next ready slice and a verified result.

## E. Prove user outcomes and measure efficiency

### T22 — Run the complete Rally web journey

**Depends on** T03, T17, T19 and one successful host route from T20. Freeze the comparison conditions before starting.

**Deliver.** In an empty application repository, invoke the packaged workflow with a responsive badminton booking brief. Keep fixed user responses with the evaluator. Require discovery, reasoned stack choice, UX research or supplied direction, a reviewable preview, a requested revision, scaffold, slice plan, implementation, review, debugging when needed and Playwright evidence. Preserve the agent-produced artifact chain.

**Accept.** Guests browse. A member authenticates, reserves one eligible slot, sees the agreed price and authoritative deadline, completes a controlled payment, and retrieves the booking. Verify operator availability controls, competing requests, conflict recovery, interruption, expiry, late or duplicate payment, and second-slot parity at the most suitable layers. The primary flow reaches a real backend. Record the boundary of simulated payments.

**Verify.** Use the agreed Rally case as test input, separate from library defaults. After the agent raises the policy question, supply the five-minute hold capped at session start, strict payment deadline, and late-payment refund without displacing an existing booking. Inspect desktop and mobile-width renders. Verify the requested button change, real UI reuse, persisted outcomes, review findings and automation produced by the agent. Capture one trace from product ID through UX, contract, implementation and evidence.

### T23 — Prove a mobile booking journey on a real runtime

**Depends on** T02 device availability, T16, T19 and a verified reservation service from T17 or T22.

**Deliver.** Use an agent to build or extend a mobile client against the same product rules. Prepare an isolated device or emulator, test account, reachable backend, database reset and Maestro suite. Check disk space, boot readiness, installation, networking and seed state before timing execution.

**Accept.** A customer can launch the app, choose a court and time, confirm, and recover the recorded reservation after returning. The selected slot is unavailable and the other remains free. Preserve the user's device profiles. Name the OS actually exercised.

**Verify.** Run the agent-authored Maestro flow with clean data, check backend state independently, then reset and repeat. Keep device, OS, app revision, command output and failure artifacts. Record simulator limitations and unavailable operating systems explicitly.

### T24 — Verify skill depth, handoffs and visual diversity

**Depends on** T19 and evidence from T06–T23 as applicable. Reuse compatible evidence and rerun gaps.

**Deliver.** Maintain a coverage ledger for the twelve skills and G1–G7. For each skill, link at least one real invocation, its normal and distinguishing cases, relevant artifacts, findings and verification. Exercise handoffs using fresh consumers given only declared artifacts and scoped instructions. Add focused dashboard, mobile productivity, commerce and editorial design briefs without requiring unrelated backends.

**Accept.** Consumers can continue without private chat history or guessing material requirements. A restricted-context consumer notices an intentionally missing policy. Distinct briefs produce appropriate hierarchy and interaction patterns. Human review covers key rendered decisions. A small fix avoids broad onboarding or loading unrelated references.

**Verify.** Map PM to Principal, Design and QA, architecture to both engineers, design to frontend, and engineering to review and QA. Compare resource read traces with the task scope. Rate product fit, visual identity, usability, completeness, consistency, platform behavior and accessibility against actual renders. Record blocking usability issues separately from preference. Re-run the affected behavioral case after each correction.

### T25 — Establish comparable web and maintenance baselines

**Depends on** T03 measurement design, T19 frozen candidate and at least one T20 host. Collect T21 and T22 runs under these conditions from the outset when possible.

**Deliver.** Compare the package with an agent using no added skills for a fresh web build and a scoped maintenance change. Pin goal, snapshot, fixed answers, feedback, host, model, tool permissions, equipment, seeds and acceptance checks. Separate setup, active time and approval wait. Alternate run order and start clean. Use at least three trials per condition for variable cases, as an initial guideline.

**Accept.** Record per-run pass, fail, blocked or unavailable outcomes, time to verified acceptance, wall time, tool use, user wait, interruptions, rework, input, cached and output tokens across workers when reported, and quality. Mark unavailable telemetry explicitly. Measure visual research separately. Score quality only with supporting evidence.

**Verify.** Replay the same external acceptance checks on each output. Inspect one raw record against the aggregate and guard against double-counted cached tokens or concurrent wall time. Report medians and ranges for comparable outcomes, plus completion counts, failures, cost of failed runs and material differences. Do not rank a failed run as faster completion.

### T26 — Define follow-on comparisons with reference workflows

**Depends on** T25 stable protocol. This is a separate, conditional evaluation outside the v1 release gate.

**Deliver.** Specify how to compare pinned versions of Superpowers and Matt Pocock Skills under the same acceptance protocol if the user later requests those runs and permits the relevant services. Preserve their intended entry points in isolated conditions. Keep this task at protocol level for the current scope.

**Accept.** The comparison design declares versions, inputs, eligible tasks, model and tooling parity, run order, repeats and scoring. Every comparative claim must point to comparable completed runs.

**Verify.** Audit the comparison matrix against T25 and mark unrun comparisons unmeasured. Record differences that prevent a fair conclusion. No external comparison is required to demonstrate the approved web and maintenance baselines.

### T27 — Review the release candidate and make the readiness decision

**Depends on** T19–T25 and closure of required findings from all earlier tasks. T26 does not block v1.

**Deliver.** Produce a concise evidence report tied to the exact candidate revision. Include coverage by skill, gate and host, representative trace, parallel versus fallback results, visual review, web, mobile, legacy maintenance, cross-host recovery, baseline measurements, open issues and reproducible commands. Keep large or sensitive logs outside tracked sources.

**Accept.** All required rows pass, critical and high findings are closed, and mandatory criteria are satisfied. Mark the candidate BLOCKED when required proof is unavailable and FAIL for observed defects. Reserve N/A for genuinely irrelevant checks. A natural routing miss is documented separately where explicit invocation works. Publication remains outside scope.

**Verify.** Independently inspect the clean candidate, rerun affected checks after fixes, validate evidence links and recreate at least one maintenance scenario from the recorded instructions. Confirm the tested revision matches the release candidate. Give the owner the decision, limitations and smallest recovery action for each unresolved item.

## Evidence and review rules

| Gate | Decisive question | Evidence source |
|---|---|---|
| G1 Product | Can Principal, Design and QA proceed without inventing policy? | T07 outputs and T24 consumer exercise |
| G2 Architecture and contract | Can consumers agree on permissions, shapes, errors and recovery? | T08 decisions and T17 compatibility exercise |
| G3 Foundation | Can a new worker run a real path from the runbook? | T09 clean setup and integration result |
| G4 Design | Are affected journeys, states and visual decisions rendered and reviewed? | T10–T11, T22–T24 previews, feedback and integrated renders |
| G5 Implementation readiness | Are dependencies, approvals, ownership and verification explicit? | T12 plan and T17 worker scopes |
| G6 Engineering and integration | Do tests, integration and review support the claimed behavior? | T13–T17 checks, diffs and corrected findings |
| G7 Acceptance | Can the intended user complete the requested outcome? | T20–T25 observed behavior and T27 readiness report |

For each result, capture the task, case, source and package revision, host and model, starting state, relevant approval, expected and observed behavior, evidence location, verdict, and next action if blocked. Keep user decisions distinct from technical verification. Reuse evidence only while the affected behavior, inputs and environment remain equivalent.

**Regression anchors.** The archived run exposed fragile reference access, hidden role discovery, invocation syntax drift, destination aliases, Git authorization gaps, preview slot mismatch, and stale completion claims. The corresponding checks are T04–T06, T09, T11, T17–T21. Old local test counts, manually generated apps, elapsed times, and screenshots cannot satisfy the new candidate's behavioral gates.

**Review boundary.** Approval of this document settles the proposed work breakdown. Start implementation only when the user explicitly requests it. The first execution checkpoint is T01, followed by independent feasibility, fixture and shared-procedure work.

### Historical follow-up checkpoint (superseded by the execution record)

Source candidate 79af411 (`1.0.0-rc.1`) remains active. The [candidate evidence](../release-evidence.md#v1-closure-update-2026-12-29-wib) records completed T05, T07, T08, T09, T10, T21 (Codex → Antigravity cross-host transfer), T22 (owner visual review PASS), T23 (Android 11 API 30 rerun PASS; iOS = N/A per owner scope), T24 (automated restricted handoff negatives & owner visual review PASS, closing G4), and T25 (**PASS** — `price` 3x A/B and `rally` 3x A/B on `agy 1.6.4` clean profile completed with uniform external Playwright + HTTP + SQLite acceptance: Condition B 2/3 full-protocol PASS vs Condition A 0/3 full-protocol PASS), leaving T27 release readiness **BLOCKED** solely on T20 (final recheck: Claude Code CLI absent from `PATH` and standard Windows install paths; OpenCode `1.18.30` text-only `flint-v1.1-free` succeeded in 11 s, but non-interactive tool-calling `opencode run --pure --auto` on `work/t20-opencode-live` still timed out at 60–120 s with no edits).
