# Workflow rules

## Scope and project memory

Read the nearest repository instructions first. Inspect the current branch, staged and unstaged changes, package commands, and relevant project index if present. For local maintenance, follow imports, routes and tests from the affected code and expand only when they cross a boundary. For a new product, start from the brief. For resume, use the current plan as a pointer and check code, diffs, and verification output before accepting its status.

Reuse the repo's paths and formats. If no equivalent exists, use `docs/product/PRD.md` and `docs/product/<domain>.md`, `docs/architecture/ARCHITECTURE.md`, `docs/design/DESIGN.md` or scoped design sections, and `docs/plans/<change>.md` when coordination adds value. The product docs own rules and acceptance outcomes. Architecture owns system boundaries and links to contracts. Design owns user navigation, interaction and visual decisions. Code, tests, and tokens provide their own evidence. The plan tracks slices, dependencies, blockers, and verification. Link to each source of truth. Reuse `AGENTS.md` or existing indexes. Use optional `.startup-skills/project.md` only when navigation remains hard.

Optional project settings in `.startup-skills/config.yaml` can set `autonomy: balanced`, `guided`, or `autonomous`, and `platforms` as a list containing `web`, `ios`, or `android`. Read it if present. Explicit user instructions and applicable repo policies govern. Default to Balanced and infer platforms from the brief or repo. Create configuration only when it carries an actual project preference.

## Approvals

| Mode | Decision points |
| --- | --- |
| Balanced | Confirm product baseline, consequential architecture choices, visual direction and final affected UI. Confirm the plan when dependencies or risk warrant it. |
| Guided | Use Balanced plus user-requested checkpoints before significant slices. |
| Autonomous | Use confirmed requirements and preferences to make reversible implementation and visual choices, and provide evidence for review. |

Ask once per unresolved material decision. Reuse confirmed policies and assets. Keep questions focused on answers that change behavior, scope, or irreversible commitments. Follow user authorization for external actions. During approval wait, advance independent work. A small fix with established behavior can run directly.

## Scheduling and integration

After product approval, progress architecture, UX flow and visual research, and QA preparation independently. Synchronize on data, permissions, actions, errors, and state early. Start production-stack UI after the stack and necessary interfaces are stable. Put foundational work on the critical path only when downstream work depends on it. Group vertical slices by demonstrated user behavior and record dependency, owner, paths, criteria and evidence in the plan. Parallelize independent owners when time savings justify coordination. For each delegation give the exact input links and write scope. Use serial execution on hosts without delegation.

Engineers share the typed contract and stable fixtures, then integrate early and run cross-layer checks. Consider a slice complete after its code is integrated and required verification passes. Summarize blockers with the smallest next action. Choose tests by risk and use documented app commands. Scope review and regression coverage to the affected paths and their callers.

Preserve unrelated user changes and staged state. Follow the repository's Git rules. Use selective worktrees for concurrent edits, and scope commits to validated changes when authorized. Obtain authorization for publishing, merging or pushing when required. Deployment and production provisioning are outside this workflow.
