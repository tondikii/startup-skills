# startup-skills v1 — Design specification

**Status** — Sections 1–8 record agreed decisions. Sections 9–11 contain final proposals for review. The English language requirement for repository resources and parallel delegation are confirmed. This specification guides planning once the user activates `plan`.

**Project** — `D:\Documents\skills\startup-skills`, branch `rebuild`. Start from fresh sources. The snapshot on `archive/pre-rebuild` at `ce0b460` preserves previous experiments. Use earlier test results to inform new evaluations.

## 1. Product goals and scope

startup-skills helps coding agents build and maintain web and mobile applications, from initial ideas to integrated behavior that users can run, review, and test. The user acts as product owner. The agent presents consequential decisions with recommendations, coordinates work, and provides evidence of results.

Optimize quality, consistency across sessions and hosts, time to verified outcomes, token usage, user interruptions, and rework. Measure efficiency across the entire task. Provide deep knowledge and load only what each task requires.

V1 supports fresh builds, features, bug fixes, refactoring, onboarding existing applications, resuming work, and focused requests such as a PRD, design, audit, or review. Stop at the requested outcome. Include local development infrastructure and basic CI where appropriate. Defer the DevOps role, cloud provisioning, production deployment, and app store distribution.

## 2. Orchestration and autonomy

`start` is the primary entry point. The main agent orchestrates work and may execute roles directly. Individual skills also work independently. Roles define responsibilities, skills describe procedures, and agents perform work. Use native host capabilities and selective scripts for deterministic operations. A single agent can execute the core workflow.

### Routing and scheduling

| Intent | Entry and scope expansion |
|---|---|
| Fresh build | Run `product-discovery`, then start architecture, UX, and QA preparation from the approved baseline. |
| Add feature | Assess impact, onboard as needed, then scope product, design, contract, and verification changes. |
| Bug fix | Reproduce through `debugging`. Expand for policy questions, shared contracts, or critical invariants. |
| Refactor | Identify behavior to preserve and establish baseline evidence. |
| Resume | Reconcile plans and approvals with Git, code, tests, and current blockers. |
| Focused request | Invoke the relevant role and stop at the requested output. |

Use Quick for low-risk local changes, Standard for focused work with several dependencies, and Complex for fresh builds or significant risk or coordination. Reclassify as evidence emerges. A one-line payment bug can carry high risk.

Prioritize ready work that unlocks downstream tasks. Check product, contract, design, environment, approval, and file ownership dependencies per task. Advance independent work while decisions are pending. Integrate each slice as early as possible.

Delegate when the host and authorization allow it and time savings, context isolation, or independent review justify coordination costs. Initial active subagent guidelines are Quick 0, Standard 0–2, Complex 2–3. Measure the benefits. The main agent manages delegation and user communication. Reuse agents for related contexts and use fresh agents for different domains or independent evaluation. Supply objectives, minimal references, decisions, write boundaries, dependencies, checks, and return format. Assign one active writer per shared file and use worktrees selectively.

**Parallel backend and frontend example** — Once the relevant contract, foundation, and UI inputs are ready, the orchestrator can launch two subagents concurrently. One implements backend rules and provider tests. The other connects the approved UI using contract-compatible fixtures and tests consumer behavior. Give them disjoint write scopes and one shared contract owner. Integrate against the real service as soon as both sides are ready. If concurrent delegation is unavailable, execute the roles directly or sequentially.

### User decisions

| Mode | Behavior |
|---|---|
| Balanced, default | Confirm the product baseline, consequential architecture choices, visual direction, and relevant UI results. Plan approval depends on risk. |
| Guided | Add user-requested checkpoints for significant work. |
| Autonomous | Delegate more reversible technical, visual, and routine decisions according to confirmed goals. |

Reuse valid approvals. Escalate unresolved material business questions and actions requiring authorization. Group related questions. Report milestones, decisions, changes of direction, evidence, and blockers concisely.

## 3. Handoffs and quality gates

Keep each decision in its canonical source. Product owns policy and expected outcomes. Principal owns system boundaries and technical decisions. Schemas or API definitions own data shapes. Design owns navigation, interactions, tokens, and presentation components. Code, migrations, and tests capture implementation details. The plan tracks status and evidence.

At each handoff, provide the objective, specific input references, decisions, constraints, open items with impact, and expected output. Use the working context or existing plan. Producers check readiness from each consumer's perspective. Consumers validate inputs as they read, retrieve available details, and return material conflicts to the decision owner. Use stable IDs for rules, acceptance criteria, and flows that need cross-artifact traceability.

| Gate | Minimum evidence when applicable |
|---|---|
| G1 Product | Outcomes, actors, rules, constraints, failures, open decisions, and approvals are sufficient for relevant consumers. |
| G2 Architecture & Contract | Stack choices have rationale. Ownership, invariants, data, permissions, failure semantics, and contracts are ready for consumers. |
| G3 Foundation | Setup, build or startup, basic tests, and relevant connections have run successfully. |
| G4 Design | UX supports alignment, direction is selected, components are ready for frontend integration, and final coverage is verified. Assess each stage and surface. |
| G5 Implementation | Slice outcome, dependencies, approvals, edit boundaries, references, and verification steps are clear. |
| G6 Engineering & Integration | Real paths demonstrate behavior and contract compliance. Risk-based review is complete and blocking findings are closed. |
| G7 Acceptance | Required outcomes are verified, affected documentation is accurate, and evidence and limitations are visible. |

Apply gates by risk, artifact, and slice. Use PASS, FAIL, BLOCKED, and N/A. Record failures that recover on retry as flaky. Critical or high findings and failed mandatory acceptance criteria block completion of the affected work. Missing required devices or services keep the corresponding gate BLOCKED. Reuse valid evidence. When decisions change, trace affected consumers and invalidate only relevant evidence. User approval and technical verification serve separate purposes.

## 4. Product discovery

The PM uses one `product-discovery` skill in discover, extend, validate, or clarify mode. Default to a product consultant who challenges assumptions, identifies implicit needs, and presents options and recommendations. Add product strategy, market research, or competitor research when relevant or requested.

- Read the brief, conversation, documents, references, designs, and relevant existing behavior. Analyze gaps before asking questions.
- Prioritize one fundamental decision that changes product direction. Group roughly 2–4 related operational questions where helpful. Explain reversible assumptions and trade-offs. Leave unconfirmed material policies open.
- Analyze objectives, actors, permissions, platforms, release scope, exclusions, domains, dependencies, integrations, constraints, data needs, lifecycle, invariants, and relevant success, conflict, timeout, failure, duplicate, and recovery scenarios. Load domain guidance as needed.
- Keep global decisions and the index in the PRD. Group details by domain and split further only when useful. Use Lightweight for small changes, Standard for typical requirements, and Extended for high-risk domains such as booking or payment. Give criteria preconditions, actions, and observable outcomes.
- Check consistency and readiness for Principal, Design, and QA. Summarize decisions, source locations, assumptions, ready work, and blocking questions so the user can review efficiently.

## 5. Architecture, scaffold, and planning

**`architecture`** — Principal works in design, extend, assess, evolve, or clarify mode. Identify mandatory constraints, preferences, and assumptions. Consider platforms, rendering, consistency, data, connectivity, devices, integrations, privacy, security, load, operations, team capabilities, and cost. Eliminate incompatible candidates. Explain material trade-offs and choose the simplest suitable stack. Verify decisive technology capabilities and compatibility using relevant official sources.

Establish the cross-domain baseline early and deepen details near implementation. Cover system context, module boundaries, ownership, data relationships and lifecycle, transactions, authorization, recovery, necessary observability, testability, and web or mobile foundations. Add system flows, migration strategies, decision records, and risk analysis where valuable. Engineers own local implementation details.

Align the stack and UI conventions with Design, then data and action requirements, then component interfaces and contracts. Match contracts to the stack, including typed schemas, APIs, events, or local interfaces. Define ownership, requests, responses, errors, permissions, types, fixtures, compatibility, and verification. Use generators where appropriate. Contract changes trigger checks of providers, consumers, generated clients, mocks, fixtures, and tests. Return policy changes to Product.

**`scaffold`** — Prepare the minimum runnable foundation for early slices. Set up the framework, dependencies and lockfile, secret-free environment examples, persistence, migration tooling, shared interfaces, styling, preview, testing, and basic CI as needed. Release downstream work as its prerequisites become available. Demonstrate a small technical path through UI, handler, and real storage where relevant. Document setup, startup, tests, healthy results, and data reset in the project runbook. Fill only necessary gaps in existing applications.

**`planning`** — Organize vertical slices around demonstrable or testable outcomes. Detail near-term work and known dependencies. Record IDs, owners, write scopes, product, UX and contract references, approvals, verification, status, and evidence or blockers with next actions. Use Planned, Ready, In Progress, Blocked, and Done. The main agent updates status from observed conditions. A task description and focused test can suffice for small work.

## 6. UI/UX design

**`ui-ux-design`** — One Design Engineer handles design, research, extend, revise, redesign, audit, and validate modes. Product defines business processes, Design defines user flows, and Principal defines system flows.

1. Understand actors, goals, context, task frequency, risks, product character, and differences between actor needs. Derive information architecture, journeys, entry and exit points, actions, recovery, screens, and relevant states. Link them to product criteria. Use a matrix when coverage is difficult to assess.
2. Prioritize user references, assets, and existing design systems. For visual gaps, run focused parallel searches across galleries such as Dribbble, Behance, and Pinterest, relevant live products, interaction references, and platform guidance. Screen thumbnails before inspecting top candidates. Skip blocked sources and disclose limitations for requested sources. Check asset rights. Initial hypotheses are 3–5 queries, 10–20 thumbnails, 3–6 deeper inspections, and 30–60 seconds for standard research. Stop early when evidence suffices.
3. Present 2–3 distinct directions when useful, with displayable previews, sources, rationale, trade-offs, and one recommendation. Users may choose or combine references. Define design intent, hierarchy, character, content priorities, and patterns to avoid. Create original results suited to the product.
4. Build 1–3 representative screens in the production stack once relevant foundations are ready. For Rally use the homepage and schedule selection. Inspect actual renders for composition, typography, spacing, color, assets, information, accessibility, focus, touch, navigation, responsiveness, and interaction. Consider mobile keyboards, safe areas, text scaling, and lifecycle. Correct material issues and render again.
5. Show an interactive preview early. Share presentation components, tokens, and event interfaces between preview and application. Isolate resettable deterministic fixtures from production. Verify both data shape and action effects on the correct slot or entity. Use isolated preview routes, an existing component workshop, or device previews as appropriate.
6. Grow the design system progressively and complete relevant screens and states. Hand off ready components incrementally. Prevent concurrent edits to shared tokens and primitives. Check consistency across screens. Use independent review selectively for demanding visual work.
7. Accept feedback at any point. Assess local, global token, flow, contract, and policy impact. Update affected consumers, show revised results, and preserve other valid decisions. Confirm direction and results according to autonomy mode. Link design documentation to flows, criteria, components, props, callbacks, previews, fixtures, approvals, and unverified areas.

## 7. Engineering, review, QA, and debugging

**Shared discipline** — Read the scope, callers, existing patterns, and relevant evidence. Keep dependencies proportionate. Write failing tests for testable logic changes and reproducible bugs. Confirm the expected failure, correct it, verify, and refactor. Inspect styling visually. Verify configuration through builds or startup. Preserve compatibility and older data, and handle partial failures. Integrate each slice as soon as it is ready.

**`backend-engineering`** — Implement domain rules, persistence, validation, permissions, transactions, idempotency, external integration, recovery, and diagnostics as needed. Own unit, integration, and contract tests. Prove database-dependent invariants with representative persistence. Provide contracts, commands, seed and reset instructions, error behavior, and evidence to frontend, review, and QA.

**`frontend-engineering`** — Reuse approved UI. Connect routing, identity, forms, queries, mutations, caching, state, and recovery. Separate UI state, server data, sessions, and derived values. Check stale data, repeated submission, refresh, loading, permissions, and input preservation. Own relevant unit, component, and integration checks. Inspect integrated visuals with real data, long content, empty states, errors, and relevant viewports. Demonstrate actual service operations and verify preview isolation.

**`code-review`** — Self-review changes and verification. Use an independent reviewer for significant changes when available. Trace the diff against product criteria, contracts, architecture, correctness, data, security, UX, maintainability, and coverage. Report severity, location, trigger, impact, evidence, correction, and verification method. Validate findings before editing. Re-review affected areas.

**`qa-engineering`** — Prepare from product requirements. Use acceptance criteria for expected outcomes and user flows for interactions. Prefer suitable existing tooling, with Playwright as the web default and Maestro for mobile. Select smoke, acceptance, regression, and exploratory testing by risk. Use isolated data, repeatable starting conditions, stable selectors, observable waits, and persisted-state checks where relevant. Avoid duplicating evidence across layers. Record platform, outcomes, tests run, simulation boundaries, failure evidence, and unavailable checks.

**`debugging`** — Establish expected behavior, reproduce at the closest reliable layer, and trace evidence through UI, state, API, persistence, and provider boundaries. Distinguish product defects, tests, environment, configuration, contracts, policy, intermittent failures, and external dependencies. Test specific hypotheses, adapt to new evidence, protect against regression, and rerun the reproduction and caller checks. Summarize cause, changes, and evidence.

## 8. Maintenance, Git, and resume

**`onboarding`** — Start with local context for small fixes, expand to the domain for features or integration, and inspect the system for migrations, broad refactoring, or cross-application dependencies. Follow repository instructions and inspect relevant source and tests. Reuse existing documentation. Adopt startup-skills incrementally in unfamiliar repositories.

Distinguish confirmed policy, observed behavior, technical constraints, and unresolved conflicts. Ask only about material decisions that reliable sources cannot resolve. Analyze feature impact on product, architecture, design, data, contracts, consumers, and tests. Preserve a behavioral baseline during refactoring. Consider compatibility, partial failure, existing data, and recovery for migrations.

Inspect branches, staged and unstaged changes, and user edits within shared files. Follow repository Git policies. Make atomic commits when authorized, using repository conventions or Conventional Commits. Follow user authorization for merges, pushes, and pull requests.

Resume from the repository index and active plan. Compare status with the working tree, revision, evidence, and blockers. Rerun checks that determine whether status is valid. Correct stale claims and continue the most useful ready work. Keep cross-host recovery information in the repository so a fresh session can understand it independently.

## 9. Final proposal — structure and authoring standards

Maintain one canonical source for twelve skills. Use the following structure as needed. Decide supporting file names and grouping during planning based on usage patterns.

~~~text
startup-skills/
  README.md
  skills/<skill-id>/
    SKILL.md
    references/
    templates/
    examples/
  references/
  scripts/
  tests/
    scenarios/
    fixtures/
  docs/
  <host metadata and adapters>
~~~

- **L1 Discovery** covers names, triggers, scope, and differentiation from adjacent skills.
- **L2 Core procedure** covers minimum inputs, actions, decision rules, conditions for loading L3/L4, outputs, ownership, validation, failure recovery, and applicable completion criteria. Standalone skills can find the rules they need when invoked directly.
- **L3 Engineering references** provide specific techniques, decision rules, examples, easily missed failure modes, and verification methods. Cross-role knowledge has one shared source. Templates guide artifact creation. Examples demonstrate good results in realistic contexts.
- **L4 Specialist knowledge** uses relevant available skills within permissions and official documentation when decisions depend on versions, platform capabilities, or sensitive details. Check relevance and compatibility. Use internal guidance as a fallback and disclose material limitations when sources are unavailable.

Assess each skill by its decisions and the usability of its artifacts. For difficult cases, provide normal examples, boundaries or conflicts, and ways to prove outcomes. For simple cases, show the shortest sound path. Avoid line quotas, empty mandatory files, and loading the whole knowledge base. Use scripts for recurring deterministic checks. Keep orchestration in skills and native host capabilities.

## 10. Final proposal — language, configuration, and distribution

**Confirmed language policy** — Write every resource in the startup-skills repository in English, including specifications, plans, skill sources, references, templates, examples, scripts, comments, tests, fixtures, metadata, and documentation. Exclude Git-ignored files from this requirement.

Communicate in the user's language. For applications built with startup-skills, follow explicit instructions and repository conventions for generated artifacts, then use the conversation language for new projects. UI copy follows the target product language. Keep IDs stable across languages.

Support installation without a setup wizard or configuration file. Respect applicable host and repository instructions. Apply explicit user preferences over project defaults when permitted. Read `.startup-skills/config.yaml` when present. Start with only `autonomy` and `platforms` as preferences and infer other context from the brief and repository. Reuse `AGENTS.md`, README, or an existing index. Add `.startup-skills/project.md` only when it saves repeated navigation. Keep secrets and conversation history out of these files.

For new applications without equivalent structures, suggest `docs/product/PRD.md` with domain files, `docs/architecture/ARCHITECTURE.md`, `docs/design/DESIGN.md`, and `docs/plans/<change>.md` as needed. Track work status in the relevant active plan only. Follow stack conventions for contracts, previews, and tests.

Target native plugins through repository marketplaces for Codex and Claude Code. Target portable Agent Skills in supported locations for Antigravity and OpenCode. Verify formats, locations, commands, and invocation support against official documentation and clean installations during implementation. Favor native discovery with explicit invocation as a fallback. Consider hooks only when evidence demonstrates a need.

Build full and standalone packages from the same source. Include all relevant transitive local dependencies in each package. Provide a guide per host for installation, version checks, invocation, updates, rollback, and removal. Keep versions consistent. Prevent naming conflicts, duplicate installation, source modifications, and overwriting user files. Test upgrades from a prior installation while preserving unrelated skills. Evaluate early releases locally. External publication and licensing require owner decisions.

## 11. Final proposal — evidence for the new version

Distinguish evidence of package structure, agent behavior, application quality, and comparative efficiency. Keep scenario briefs, user response rules, snapshots or fixture generators, pass criteria, and reproduction instructions usable from a clean checkout. Store large temporary outputs in isolated test workspaces. Associate evidence with revision, host, model, tooling, starting conditions, and limitations. Exclude credentials and user data from fixtures.

### Behavioral evaluation

Exercise each skill through actual invocation on at least one host. Combine scenarios when the contribution of each role remains traceable. Include a normal case and a discriminating case that would fail if the agent missed a key decision.

| Skill | Required behavioral evidence |
|---|---|
| `start` | Route a fresh brief and price bug differently. Stop a design-only request at design. Advance independent work during a blocker. On a capable, authorized host, demonstrate overlapping backend and frontend subagent execution with separate write scopes and a verified integration. |
| `onboarding` | Find relevant legacy code, protect user edits, and correct a false Done claim after a session change. |
| `product-discovery` | Ask about late payment, detect conflicts, and produce domain requirements usable by three consumers. |
| `architecture` | Respond to different constraints with justified choices. Produce implementable contracts, concurrency controls, and recovery strategies. |
| `scaffold` | Run an actual application path in an empty repository. Reuse suitable foundations in an existing repository. |
| `ui-ux-design` | Filter references or use complete supplied input, render, revise selectively, and deliver directly reusable components. |
| `planning` | Make dependencies, ownership, verification, blockers, and ready work clear from the plan. |
| `backend-engineering` | Produce one winner under contention. Preserve invariants during retries and duplicate payment events. |
| `frontend-engineering` | Use approved UI, real services, and contract-aligned recovery. |
| `code-review` | Find a seeded defect with its location, impact, trigger, and evidence. |
| `qa-engineering` | Write and run automation that detects a known failure and recognizes a flaky test. |
| `debugging` | Identify the causal layer, demonstrate regression coverage, and verify the correction through the real entry point. |

### V1 readiness criteria

1. **Packages** — Check names, metadata, references, resources, source isolation, and full and standalone packages. Require evidence of clean installation, explicit invocation, resource access, and one verified small maintenance task on each of the four hosts. Report natural-language routing separately. Provide a proven explicit path where automatic routing is weak.
2. **Fresh web build** — Starting from the Rally brief, an agent session produces a product baseline, technical decisions, reviewed UI, real integration, and Playwright evidence. Test two customers competing for a slot, recovery, and preview parity with the application when selecting the second slot. Exercise late payment and duplicate handling separately with controlled time. Document payment simulator limits.
3. **Mobile** — Run one agent-produced booking flow on an emulator or device through Maestro. Verify both UI and backend state. Record the actual platform and limit conclusions to the operating systems tested.
4. **Maintenance and resume** — Test a lightweight price fix, rescheduling with confirmed policy, conflicting documentation, user Git edits, a race correction, and stale status recovery. Include one cross-host transition to evaluate context portability.
5. **Design quality** — Inspect renders and interaction against product fit, visual quality, usability, coverage, consistency, platform behavior, and accessibility. Use contrasting dashboard, mobile productivity, commerce, or editorial briefs to assess design diversity. Record human review for key visual decisions.
6. **Evidence integrity** — Resolve critical and high findings and mandatory acceptance failures. Report PASS, FAIL, BLOCKED, or N/A with reasons. Disclose unavailable checks. Manual fixture tests validate the harness. Workflow readiness requires evidence of agents using the new package.

### Benchmark

Start with startup-skills and a baseline without added skills on equivalent scenarios. Once inputs and scoring stabilize, compare identified versions of Superpowers and Matt Pocock Skills as separate evaluation participants subject to the user's instructions at that time. Match host and model where possible, tools, permissions, prompts, snapshots, feedback, criteria, and endpoints. Record differences that limit comparison. Repeat variable cases, initially at least three times per condition, and report medians and ranges.

Measure time to verified acceptance, active time, user wait, setup, tools, total tokens across agents where available, interruptions, rework, visual quality, correctness, maintainability, and handoff quality. Measure research duration separately. The proposed initial release requires measured web and maintenance baselines. Comparative claims require equivalent results for the workflow being compared. Failed acceptance remains disqualifying regardless of speed.
