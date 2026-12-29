# startup-skills

**12 agent skills for building and maintaining web and mobile apps.**

Give your coding agent a goal. [`start`](skills/start/SKILL.md) picks the smallest workflow that fits, from a single regression test to a new app with an interactive design, a shared API contract, and end-to-end checks. Each skill also works independently.

[Quick start](#quick-start) · [Workflow](#how-it-works) · [Booking example](#two-players-one-court) · [All 12 skills](#skill-directory) · [Preview scope](#preview-scope)

## How it works

### Choose a route

Tell `start` what you want to achieve and where to stop. It checks local instructions and work in progress before choosing a route. Existing projects need no migration or configuration.

```mermaid
flowchart LR
    S([start]) -->|New app| P[Confirm product scope and success criteria]
    S -->|Feature| F[Trace affected callers and changed rules]
    S -->|Bug| B[Reproduce and isolate the cause]
    S -->|Refactor| R[Capture behavior to preserve]
    P --> D[Plan and build in slices]
    F --> K{Local, reversible and low risk?}
    B --> K
    R --> K
    K -->|Yes| Q[Protect behavior, edit and verify]
    K -->|No| D
    S -->|Resume| A[Recheck plan, approvals and tests]
    A --> N[Continue at the next ready task]
    S -->|Onboarding only| O[Map relevant code and hand off]
    S -->|Focused request| X[Deliver the requested work and stop]
```

- **Quick** changes skip the formal plan. For a receipt formatting bug, reproduce the error, add a regression test, fix the formatter, inspect the diff, and verify the numeric total.
- **Standard** work spans several dependencies. Adding offline scanning to an Android app might touch device storage, sync, and recovery tests. Revisit only the affected decisions.
- **Complex** work includes new products, irreversible data changes, and risks to money or permissions. Even a one-line change to the amount charged belongs here.

For a focused request, try *"Use my screenshots to build an interactive rescheduling flow. Show empty and conflict states, then stop for feedback."* You can invoke [ui-ux-design](skills/ui-ux-design/SKILL.md) directly for the same result.

### Build and verify one slice

This example follows a new app from an approved brief to one working feature. For an existing app, reuse valid decisions and enter at the first affected step.

```mermaid
flowchart TD
    P([Approved product requirements]) --> A[Choose stack and define boundaries]
    P --> U[Design user flows and states]
    P --> Q[Define acceptance scenarios]
    A --> F[Scaffold and smoke-test if needed]
    A --> C[Agree on data, actions and errors]
    U --> C
    U --> V[Preview reusable UI in the chosen stack]
    V -->|Feedback| U
    C --> L[Plan the next testable slice]
    Q --> L
    L --> B[Backend and provider tests]
    L --> W[Frontend and consumer tests]
    F --> B
    F --> W
    V -->|Approved UI| W
    B --> I[Integrate through the real app]
    W --> I
    I --> T[Review risks and run acceptance checks]
    T -->|Defect| H[Diagnose, fix and retest affected paths]
    H --> I
    T -->|Verified or blocked| E([Report evidence and gaps])
```

Architecture, UX, and QA preparation can begin together. Once the relevant contract and inputs are ready, authorized subagents can work on backend and frontend in parallel with separate write scopes. A single agent follows the same [handoffs](skills/start/references/dispatch.md) in sequence.

If a payment provider is unavailable, the agent can still build the schedule and test interactions with fixtures. Live payment verification stays **BLOCKED**. The [quality gates](references/operations.md#handoff-and-gates) apply to each slice, so unrelated work can continue.

## Quick start

| Your setup | Where to begin |
| --- | --- |
| Any agent that can read Markdown | [Use the source directly or build a portable bundle](#use-any-harness) |
| Codex desktop or Antigravity CLI | [Install the preview](#install-the-preview) |
| Claude Code or OpenCode | Experimental support for [Claude Code](docs/hosts/README.md#claude-code) and [OpenCode](docs/hosts/README.md#opencode) |

### Use any harness

Clone the repository somewhere your agent can read. Using the source directly requires no build step.

```sh
git clone https://github.com/tondikii/startup-skills.git
```

Open your application as the working directory. Replace `<checkout>` with the absolute path to the cloned repository. Try this read-only task in an existing booking app.

~~~text
Read <checkout>/skills/start/SKILL.md. When it calls for another skill,
read <checkout>/skills/<skill-name>/SKILL.md. Follow relevant links
relative to each file. Inspect this app and propose a regression test
for two players booking the same court. Stop before editing.
~~~

**Need a portable copy?** On the current main branch, run the [build steps](docs/hosts/README.md#universal-bundle) and give the agent `dist/full/universal/START.md`. The bundle includes a skill directory and self-contained references. You can also import individual skill folders into a compatible harness. Tool access determines which checks the agent can run.

### Install the preview

Use **Git and Node.js 26** to build the tagged preview in a fresh checkout. The build uses only Node core modules. Keep this checkout separate from your application.

```sh
git clone --branch v1.0.0-rc.1 --depth 1 https://github.com/tondikii/startup-skills.git
cd startup-skills
mkdir dist
node scripts/check.mjs
node scripts/package.mjs dist/full
```

Choose one host below. Run the install commands from the checkout, then open **your application** in the host.

#### Codex

```sh
codex plugin marketplace add ./dist/full/codex --json
codex plugin add startup-skills@startup-local --json
```

Copy `installedPath` from the result. In Codex desktop, replace the placeholder in this prompt with that path.

```text
Read <installedPath>/skills/start/SKILL.md and follow its linked resources.
Inspect this app's booking flow. Show me where two users could claim
the same slot and propose a regression test. Stop before editing.
```

#### Antigravity

Close Antigravity and replace the example path with your existing application directory.

```sh
node scripts/portable.mjs antigravity "/absolute/path/to/your-app" - dist/full
```

Reopen the app, check `/skills`, and try the same task.

```text
/start Inspect this app's booking flow. Show me where two users could
claim the same slot and propose a regression test. Stop before editing.
```

**Want just one skill?** Build `node scripts/package.mjs dist/one debugging` and substitute `dist/one` for `dist/full` during installation. Invoke `debugging` directly. Full and standalone editions share an ID. [Switch editions, update, or uninstall](docs/hosts/README.md).

## Two players, one court

Imagine two players tapping **Reserve** for the last court at 7 PM. What should the second player see? That question connects a product rule to a test you can watch run.

| Stage | What the next person or agent can use |
| --- | --- |
| [Product discovery](skills/product-discovery/templates/PRD.md) | An acceptance criterion that only one player can hold the slot and the other can choose again. |
| [Architecture](skills/architecture/examples/decisions.md) | A reservation contract with a slot ID, a retry key, and two concrete responses — `201` for the hold and `409 SLOT_UNAVAILABLE` for the conflict. |
| [UI/UX design](skills/ui-ux-design/templates/design.md) | An interactive schedule using reusable components. After a conflict, keep the date and message visible, clear the selection, and disable confirmation until another slot is chosen. |
| [Engineering](skills/planning/examples/slices.md) | Backend tests race two requests against storage. Frontend tests exercise the same conflict response with a fixture. Both teams share the contract. |
| [QA](skills/qa-engineering/references/journeys.md) | Two real sessions compete for the slot. Check that storage has one owner and the other player can book a different court. |

Try it with `start` in a new project.

~~~text
Build a badminton court booking web app. Two players must never hold
the same court at the same time. Let me try the schedule on my phone
before connecting the backend. Then verify the race with two sessions.
~~~

## Skill directory

Use `start` when you want the agent to coordinate work. Pick a specialist when you already know the deliverable. Each link opens the instructions the agent reads.

| Skill | Use it to |
| --- | --- |
| [start](skills/start/SKILL.md) | Route a build, feature, fix, refactor or resumed task. |
| [product-discovery](skills/product-discovery/SKILL.md) | Clarify users, requirements, constraints and acceptance criteria. |
| [architecture](skills/architecture/SKILL.md) | Make technical decisions and define contracts across boundaries. |
| [scaffold](skills/scaffold/SKILL.md) | Set up a runnable foundation and prove an initial integration path. |
| [planning](skills/planning/SKILL.md) | Turn outcomes into verifiable implementation slices. |
| [ui-ux-design](skills/ui-ux-design/SKILL.md) | Design flows, states and reviewable previews. |
| [backend-engineering](skills/backend-engineering/SKILL.md) | Implement services, persistence and durable behavior. |
| [frontend-engineering](skills/frontend-engineering/SKILL.md) | Implement and integrate client interfaces and recovery states. |
| [code-review](skills/code-review/SKILL.md) | Find material defects and verify corrections against callers. |
| [qa-engineering](skills/qa-engineering/SKILL.md) | Design and run acceptance and regression checks. |
| [debugging](skills/debugging/SKILL.md) | Reproduce a failure, isolate its cause and verify the repair. |
| [onboarding](skills/onboarding/SKILL.md) | Understand an existing project or resume work from its artifacts. |

## Working with your agent

- **Choose your checkpoints.** The default `Balanced` mode asks for input on product scope, major technical choices, visual direction, and rendered results. [Guided and Autonomous modes](references/operations.md#scope-and-decisions) adjust how often you step in.
- **Review the UI early.** Bring your own references or ask for [visual research](skills/ui-ux-design/references/research.md). Try representative screens in the chosen stack, give feedback, and reuse approved components during integration.
- **Verify user journeys.** The [journey guide](skills/qa-engineering/references/journeys.md) covers Playwright for web and Maestro for mobile.

## Preview scope

**1.0.0-rc.1** was tested with explicit skill invocation. Codex desktop and Antigravity CLI completed the receipt regression with full and standalone installs. Claude Code and OpenCode have partial verification. The full booking benchmark remains open, so there is no accepted speed comparison. See the [release notes](docs/release-notes.md) and [verification record](docs/release-evidence.md#rc1-preview-verification).

Production deployment and app store distribution are outside the current scope.

## Contributing

Edit the canonical [skills](skills/) and [shared references](references/). With Node 26, check the linked resources and run the repository tests from the root.

```sh
node scripts/check.mjs
node --test tests/*.test.mjs tests/fixtures/*.test.mjs tests/scenarios/*.test.mjs
```

Read the [design specification](docs/specs/startup-skills-v1.md) and [implementation plan](docs/plans/startup-skills-v1-implementation.md) for project decisions.
