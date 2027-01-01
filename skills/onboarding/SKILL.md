---
name: onboarding
description: Locate the relevant code and decisions in an unfamiliar app, assess change impact, protect work in progress or resume from a prior session or host. Use debugging for causal diagnosis.
---

# Onboarding

Produce enough verified context for the requested change. Read applicable instructions and [operating rules](shared/references/operations.md) for approval, Git and continuity. Establish the requested outcome, repository root, branch, revision, staged and unstaged changes and untracked paths before editing. Keep secrets and private data out of notes.

1. Start **local** for narrow fixes. Search the visible label, value formatter, route or failing test. Read the nearest caller, implementation and focused test. Reproduce with synthetic input. If the behavior is local and the expected result is settled, hand off directly. Skip a map, PRD and formal plan.
2. Expand to **domain** when behavior crosses callers, permissions, business rules or durable state. Trace one representative action from user intent to persisted result, then find other users of the changed interface. Compare product rules with observed behavior. For shared interfaces use [contract checks](shared/references/contracts.md). Use [maintenance probes](references/maintenance.md) for conflicts, refactoring or dirty files.
3. Expand to **system** for migrations, broad refactoring or cross-app dependencies. Identify supported clients, oldest data, lifecycle jobs, deploy boundaries, external owners and recovery mechanisms. Use [assurance](shared/references/assurance.md) for data and verification risks. Check current official documentation when behavior depends on a specific version. Consult authorized, compatible specialists if useful. If unavailable, rely on local evidence and name unresolved limits.
4. For a **resume**, locate the active plan via existing instructions or index. Compare approved scope and prior evidence with the current revision, actual files, environment and tests. Rerun the smallest check that could refute a Done claim. Correct stale status and affected dependents in the same plan. Preserve valid work, name blockers and select the next ready task. Do not assume another host has inherited permissions, tools or credentials.
5. Report confirmed policy, observed behavior, technical constraints and unresolved conflicts separately. Identify the safe edit scope, existing user hunks, baseline command and result, impact, evidence to rerun and next owner. Ask once about consequential ambiguity after exhausting reliable sources. Continue independent work. Reuse existing documentation. Add a [project map](examples/project.md) only when navigation is repeatedly expensive.

Stop at a verified entry point and actionable handoff for an onboarding-only request. For an authorized change, transition to the owning role with these findings. Recheck protected edits after work.
