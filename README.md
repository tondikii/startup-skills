# startup-skills

**Give your coding agent a workflow for building and maintaining web and mobile apps.**

Describe the outcome you want. The `start` skill picks the smallest workflow that fits the job. A receipt formatting bug gets a focused regression test. A new checkout flow brings product decisions, interface design, API contracts, and end-to-end tests into the same conversation.

[Any harness](#use-any-harness) · [Quick start](#quick-start) · [Example workflow](#two-players-one-court) · [All 12 skills](#skill-directory) · [Release notes](docs/release-notes.md)

> **1.0.0-rc.1 preview** · Verified on Codex desktop and Antigravity CLI with explicit skill invocation. [See what was tested](docs/release-evidence.md#rc1-preview-verification).

## What do you want to build?

| Start with | Try asking your agent |
| --- | --- |
| **New app** · `start` | Build a badminton court booking app. Let me try the home page and schedule on my phone before we integrate checkout. |
| **Existing app** · `start` | Add offline equipment scanning to our Android app. Follow our existing sync conventions and test what happens if the app closes mid-scan. |
| **Design only** · `ui-ux-design` | Use my screenshots as references. Show me an interactive rescheduling flow with empty and conflict states. Stop for feedback. |
| **Bug fix** · `debugging` | The receipt shows Rp 150000 instead of Rp 150.000. Reproduce it through the receipt screen, fix the display, and verify the amount charged stays the same. |
| **Resume work** · `onboarding` | Compare the checkout plan with the current branch and test results. Which parts can we safely pick up today? |

You can start in an existing repository even if it has never used these skills. The agent reads local conventions, current changes, and the resources relevant to the task. Project configuration is optional.

## Quick start

Use **Git and Node.js 26** to build the tagged preview in a fresh checkout. The build uses only Node core modules. Keep this checkout separate from your application.

```sh
git clone --branch v1.0.0-rc.1 --depth 1 https://github.com/tondikii/startup-skills.git
cd startup-skills
mkdir dist
node scripts/check.mjs
node scripts/package.mjs dist/full
```

Choose one host below. Run the install commands from the checkout, then open **your application** in the host.

### Codex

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

### Antigravity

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

## How it works

`start` chooses a route based on what needs to change. Here’s how a full app build compares with a small, low-risk fix.

```mermaid
flowchart TD
    S([Start]) -->|New app| P[Product discovery]
    S -->|Existing app| O[Onboarding]
    O -->|Feature| D[Identify changed requirements]
    O -->|Small bug| B[Reproduce and isolate]
    P --> R{What needs work?}
    D --> R
    R --> A[Architecture]
    R --> U[UI/UX flows]
    R --> Q[QA scenarios]
    A -->|Stack chosen| F[Scaffold if needed]
    A --> C[Agree on the interface]
    U --> C
    C --> L[Plan testable slices]
    F --> L
    Q --> L
    L --> BE[Backend + tests]
    L --> FE[Frontend + tests]
    BE --> I[Integrate and review]
    FE --> I
    I --> T[Run acceptance tests]
    B --> X[Add regression test and fix]
    X --> V[Inspect diff and verify]
    V --> E([Report evidence and gaps])
    T --> E
```

**Read parallel branches as opportunities.** Architecture, user flows, and QA scenarios can take shape together. Once the contract is stable and file ownership is clear, authorized subagents can build both sides in parallel. A single agent can use the same [handoffs](skills/start/references/dispatch.md) in sequence.

For a feature, follow only the affected branches. For a design review or another focused request, go straight to the [specialist](#skill-directory) and stop at the requested deliverable.

## Use any harness

If your agent can read Markdown files, give it the path to this checkout. Open your application as the working directory and replace the placeholder below.

~~~text
Read <checkout>/skills/start/SKILL.md. When it calls for another skill,
read <checkout>/skills/<skill-name>/SKILL.md. Follow relevant links
relative to each file. Inspect this app and propose a regression test
for two players booking the same court. Stop before editing.
~~~

**Need a portable copy?** On the current main branch, run the [build steps](docs/hosts/README.md#universal-bundle) and give the agent `dist/full/universal/START.md`. The bundle includes a skill directory and self-contained references. You can also import individual skill folders into a compatible harness. Tool access determines which checks the agent can run.

## Two players, one court

Imagine two players tapping **Reserve** for the last court at 7 PM. What should the second player see? That question connects a product rule to a test you can watch run.

| Stage | What the next person or agent can use |
| --- | --- |
| [Product discovery](skills/product-discovery/templates/PRD.md) | An acceptance criterion that only one player can hold the slot and the other can choose again. |
| [Architecture](skills/architecture/examples/decisions.md) | A reservation contract with a slot ID, a retry key, and two concrete responses — `201` for the hold and `409 SLOT_UNAVAILABLE` for the conflict. |
| [UI/UX design](skills/ui-ux-design/templates/design.md) | An interactive schedule using reusable components. After a conflict, keep the date and message visible, clear the selection, and disable confirmation until another slot is chosen. |
| [Engineering](skills/planning/examples/slices.md) | Backend tests race two requests against storage. Frontend tests exercise the same conflict response with a fixture. Both teams share the contract. |
| [QA](skills/qa-engineering/references/journeys.md) | Two real sessions compete for the slot. Check that storage has one owner and the other player can book a different court. |

Architecture, design, and test planning can begin together once the product rules are clear. With authorized subagents, backend and frontend can work in parallel once they agree on the contract and own separate files. A single agent can follow the same handoffs sequentially. Both paths meet at the integrated test.

For a small, reversible fix, the agent can go straight from reproduction to repair and verification. If the receipt bug changes the amount charged, the [risk and approval rules](references/operations.md#scope-and-decisions) call for a closer look.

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
- **Ask for evidence.** Have the agent report what ran, what used fixtures, and what remains unverified. For new projects, the [journey guide](skills/qa-engineering/references/journeys.md) covers Playwright for web and Maestro for mobile.

## Preview scope

Codex desktop and Antigravity CLI completed the receipt regression with full and standalone installs. Claude Code and OpenCode have partial verification. The full booking benchmark remains open, so there is no accepted speed comparison. See the [release notes](docs/release-notes.md) and [verification record](docs/release-evidence.md#rc1-preview-verification).

## Contributing

Edit the canonical [skills](skills/) and [shared references](references/). With Node 26, check the linked resources and run the repository tests from the root.

```sh
node scripts/check.mjs
node --test tests/*.test.mjs tests/fixtures/*.test.mjs tests/scenarios/*.test.mjs
```

Read the [design specification](docs/specs/startup-skills-v1.md) and [implementation plan](docs/plans/startup-skills-v1-implementation.md) for project decisions. The default branch is `main`. The `rebuild` branch records preview preparation, and the [archive](https://github.com/tondikii/startup-skills/tree/archive/pre-rebuild) preserves earlier experiments.
