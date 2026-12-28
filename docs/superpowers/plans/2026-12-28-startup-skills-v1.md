# startup-skills v1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and validate the startup-skills v1 workflow for fresh builds and maintenance of web and mobile applications.

**Architecture:** Maintain one canonical Markdown source for twelve skills. Keep routing, approval, project memory, and handoffs in skill instructions and ordinary project files. Use local tests and checks for package structure, then validate workflow behavior on actual hosts.

**Tech Stack:** Agent Skills Markdown and YAML frontmatter, platform plugin manifests, Node.js built-in tooling for package checks and release assembly, Playwright and Maestro for validation of sample apps.

**Spec:** [startup-skills-v1-design.md](../specs/startup-skills-v1-design.md)

The [release verification report](../../../tests/release-verification.md) records local results and identifies the remaining live-host and benchmark work.

## Global Constraints

- Execute from the existing `startup-skills` project at `D:\Documents\skills\startup-skills`. All paths below are project-relative.
- Treat Codex, Claude Code, Antigravity, and OpenCode as v1 validation targets. Require successful explicit invocation and test implicit routing separately.
- Preserve one canonical skill source. Deliver an installable set of twelve skills. An individual skill install includes its supporting files.
- Default to Balanced autonomy. Keep user approvals and existing repository conventions intact.
- Choose application stacks from the product's needs. Use Playwright and Maestro as defaults and respect frameworks already present in a maintenance target.
- Use progressive context loading, links into existing docs, and risk-based verification. Keep optional config, project maps, and plan status in their respective files.
- Keep deployment, production provisioning, DevOps, and app store distribution outside v1.
- Use local Git only when authorized. Commit each validated milestone by explicit paths and preserve unrelated work. Keep hosting and remote publication separate.

## Review Focus

| Scenario | Test or exercise |
|---|---|
| A host fails to discover `start` automatically | `explicit-start-when-discovery-misses` in Task 5 proves the packaged workflow can start explicitly. |
| The existing repo includes user edits and conflicting documentation | `dirty-repo-and-policy-conflict` in Task 4 checks that edits are preserved and the policy is not inferred from current code. |
| A preview component includes simulated data | `preview-and-live-share-ui` in Task 3 checks that both render the same component and production excludes preview fixtures. |
| A standalone skill points outside its installed directory | `single-skill-install-resolves-assets` in Task 5 checks resource paths after copying one standalone skill. |
| A run resumes with a stale completion claim | `resume-checks-evidence` in Task 4 checks that completion follows verified repo state. |

---

## File Map and Execution Waves

| Paths | Responsibility | Task |
|---|---|---|
| `skills/start/SKILL.md`, `references/workflow.md`, `tests/check-source.test.mjs`, `scripts/check-source.mjs` | Entry point, routing, approval rules, source validation | 1 |
| `skills/{product-discovery,architecture,scaffold,planning}/SKILL.md`, `templates/{PRD,ARCHITECTURE,PLAN}.md`, `tests/scenarios/product-foundation.md` | Product through runnable and planned foundation | 2 |
| `skills/{ui-ux-design,backend-engineering,frontend-engineering,code-review,qa-engineering}/SKILL.md`, `templates/DESIGN.md`, `tests/scenarios/web-booking.md` | Design and integration of a complete web slice | 3 |
| `skills/{onboarding,debugging}/SKILL.md`, `references/maintenance.md`, `tests/scenarios/maintenance.md` | Existing applications, recovery, and low-overhead fixes | 4 |
| `.codex-plugin/plugin.json`, `.agents/plugins/marketplace.json`, `.claude-plugin/{plugin,marketplace}.json`, `scripts/package-skills.mjs`, `tests/package-skills.test.mjs`, `README.md` | Distribution, install recipes, and release packaging | 5 |
| `tests/scenarios/mobile-booking.md`, `tests/scenarios/host-matrix.md`, `tests/benchmark.md` | Cross-host execution, app evidence, and benchmark protocol | 6 |

Tasks 2 and 4 can start after Task 1. Task 3 depends on Task 2. Task 5 packages the skill set after Tasks 3 and 4, while package checks can be developed against temporary sample skills earlier. Task 6 uses the packaged workflow. Expand benchmark runs after the first valid web run.

## Task 1 — Routing and source validation

**Consumes** the approved design. **Produces** twelve canonical skill IDs, `references/workflow.md`, and a source check that runs with `node --test tests/check-source.test.mjs`.

- [x] Write source checks using temporary fixtures. Assert that a skill without name or description fails, a name that differs from its folder fails, duplicate IDs fail, broken local Markdown resource links fail, and a valid fixture passes. Add a final-release mode that checks the exact twelve names listed in the spec.
- [x] Run the source tests and confirm they fail because `scripts/check-source.mjs` is absent.
- [x] Implement `checkSource(root, { expectedIds } = {}) => string[]` in `scripts/check-source.mjs`. Return an empty array for valid source and one actionable message per finding. Use only the documented frontmatter fields needed here. Treat Markdown hyperlinks with URL schemes as external. Ignore fenced examples when checking resource links.
- [x] Write `start` and its workflow reference. Use the intent routes `fresh-build`, `add-feature`, `bug-fix`, `refactor`, and `resume`. Onboarding is a conditional step within a route. Put the config, context loading, autonomy, Git protections, and scheduling defaults in the shared reference. Record platform-specific invocation in packaging metadata or the README.
- [ ] Run `node --test tests/check-source.test.mjs`. In a host session, explicitly invoke `start` on a fresh app brief and on a clear one-line bug report. Check that it selects different routes and that the bug route skips formal planning.
- [x] Review the diff and record the checkpoint.

## Task 2 — Product, architecture, scaffold, and planning

**Consumes** workflow and scope rules from Task 1. **Produces** a product baseline, a shared foundation, and a plan with independently verifiable slices. Keep links to approved inputs in the plan.

- [x] Add the scenario `booking-foundation` in `tests/scenarios/product-foundation.md`. Use a brief that specifies booking slots but leaves the outcome of late payment open. Assert that requirements surface the unresolved decision, that global decisions and module details have one home each, and that no stack choice invents requirements.
- [x] Run the scenario against Task 1 and record the missing role instructions as the initial failure.
- [x] Write the PM and Principal skills and templates. Specify owner, canonical location, and consumer of each handoff. Require a PRD acceptance criterion and observable failure outcome for critical behavior. Preserve existing tooling for maintenance. For fresh builds, tie new tooling and infrastructure to stated product constraints.
- [x] Write the `PLAN.md` template with rows for slice ID, dependencies, status, and evidence. Slice details reference acceptance criteria and relevant contracts. Foundation work is ready when the app and relevant dependencies can run together locally.
- [ ] Rerun `booking-foundation` with a confirmed late-payment outcome. Verify the scenario completes product approval, proposes a stack with reasons, and produces at least one bookable vertical slice whose dependencies and verification are visible. Run the source check.
- [x] Review the diff and record the checkpoint.

## Task 3 — Design, engineering, and QA through a web slice

**Consumes** Task 2 product modules, contracts, and plan. **Produces** reusable UI, connected behavior, documented review results, and automated evidence of successful and failed booking.

- [x] Write `web-booking` in `tests/scenarios/web-booking.md`. Scenario inputs include one complete user-provided design direction and a request to adjust the booking button after review. Assert that existing references are reused, the preview renders every in-scope screen and relevant state, and the change stays scoped to the button and affected screens.
- [x] Add `preview-and-live-share-ui` and `two-players-one-slot`. Assert that preview and production point to the same presentation component, the production route uses live services, and competing reservations produce one confirmation and one slot-unavailable result. Assign concurrency to backend integration tests and user-visible recovery to web E2E.
- [x] Run the scenario and record the missing role instructions as the initial failure.
- [x] Write the five role skills and the design template. Specify targeted research and early stopping, preview fixtures, visual review and revisions, typed contracts, test responsibility, independent review for significant changes, and verification evidence. Keep the design template linked to its tokens, components, and product scenarios.
- [x] Run the local web fixture. Inspect desktop and mobile-width renders, run backend concurrency tests and Playwright against the integrated app, and run the source check.
- [ ] Exercise the design feedback and review handoffs on the packaged workflow in a live host session.
- [x] Review the diff and record the checkpoint.

## Task 4 — Maintenance and recovery

**Consumes** Task 1 routes and repository protections. **Produces** progressive onboarding, reproducible debugging, and resume based on current evidence. Reuse Task 2 plans where the task has an active plan.

- [x] Add `quick-format-fix`, `dirty-repo-and-policy-conflict`, and `resume-checks-evidence` in `tests/scenarios/maintenance.md`. Assert that the quick fix avoids full onboarding, unknown business intent stays unresolved, unrelated staged and unstaged files remain intact, and a stale status cannot mark a failing slice complete.
- [x] Run the manual scenario with Task 1 rules and record the missing maintenance and recovery instructions.
- [x] Write `onboarding`, `debugging`, and the maintenance reference. Distinguish observed behavior from approved policy. Include product, test, environment, and specification failure paths. Require evidence of reproduced failure where possible and proportional regression verification. Check repo and tests before trusting plan status.
- [x] Reproduce the price regression, dirty-worktree invariants, and stale completion in local temporary Git fixtures.
- [ ] Re-run maintenance through a live host, including fresh-session resume and the booking reschedule scenario against the web sample's product and contracts.
- [x] Run the source check, review the diff, and record the checkpoint.

## Task 5 — Packaging and installation

**Consumes** canonical skill source and resource links. **Produces** repo plugin metadata for Codex and Claude Code, plus full and single-skill installation directories for Antigravity and OpenCode.

- [x] Write packaging tests. Assert that the full package has twelve IDs, the source is unchanged, generated metadata applies platform invocation rules where supported, and `single-skill-install-resolves-assets` passes against a freshly copied installation. Assert that missing dependencies are actionable packaging errors.
- [x] Run `node --test tests/package-skills.test.mjs` and confirm the missing packager failure.
- [x] Implement `packageSkills({ sourceRoot, outputRoot, skillId, host }) => Promise<void>` in `scripts/package-skills.mjs`. Omitted `skillId` means the full set. Copy each selected canonical skill and its referenced support files inside the installed folder, rewriting only the generated links that need relocation. Keep assets inside the declared source root. Reject an existing nonempty destination. Verify current host metadata against official docs before pinning manifest fields.
- [x] Write manifests and README install/update instructions. Keep one version per release and one active installation path per host. Document explicit invocation and package without a startup hook.
- [ ] Run `explicit-start-when-discovery-misses` in live host sessions with clean installations.
- [x] Run `node --test tests/check-source.test.mjs tests/package-skills.test.mjs`. Verify source and packaged output and inspect a clean install of both distribution styles. Use the host matrix in Task 6 for full compatibility evidence.
- [x] Review the diff and record the checkpoint.

## Task 6 — Mobile, compatibility, and benchmarking

**Consumes** installed packages, scenario inputs, and evidence from Tasks 1–5. **Produces** an evidence report separating verified outcomes, failures, and unavailable checks.

- [x] Write `mobile-booking.md` for one booking flow exercised with Maestro. Write `host-matrix.md` with a row per host and distinct columns for installation, explicit invocation, natural-language routing, support-file access, and a completed maintenance task.
- [x] Define `tests/benchmark.md` with fixed prompt sets, initial repo states, a scoring rubric, and evidence fields. Use wall time, agent time, approval wait, tool or setup time, input/output tokens when available, rework, and acceptance results. Record model and tool availability. Keep generated apps in isolated test workspaces.
- [ ] Run the web scenario first with the packaged workflow and with an agent without additional skills. Confirm equivalent requirements and fixtures before comparing. Record quality and time to verified completion. Capture unavailable measurements as such.
- [x] Run the mobile scenario with Maestro on a clean Android AVD and check the backend state.
- [ ] Run the remaining live checks from the four-host matrix. A host with weak implicit routing can pass the explicit workflow requirement. A host with unverified installation or a broken explicit path remains unverified for v1.
- [ ] Repeat variable runs. Compare Superpowers and Matt Pocock Skills after inputs and scoring stabilize. Report evidence and known limits. Treat the 30–60 second design research target as a measured hypothesis, without blocking a valid workflow solely on that target.
- [x] Run the source and package tests again, verify traceability to the design's readiness criteria, and review the release candidate.
