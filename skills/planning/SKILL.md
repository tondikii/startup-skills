---
name: planning
description: Convert accepted product, UX and contract decisions into verifiable vertical slices, coordinate dependencies and write scopes, or repair stale execution plans. Keep a low-risk local fix to a task and check.
---

# Planning

The main agent owns the active plan and readiness decisions. Use [operations](shared/references/operations.md) to apply approval, Git and scheduling rules. Start from the requested endpoint, relevant criteria, available artifacts and observed repository state. A plan-only request stops after readiness assessment.

1. **Choose granularity.** For one local formatting fix, state the symptom, edit boundary and focused regression. Skip a plan file. For coupled outcomes use the existing active plan or [slice pattern](templates/plan.md). Detail the next demonstrable outcome first. Keep later work coarse until decisions stabilize.
2. **Work backward.** For each acceptance ID specify the smallest proof a consumer can observe. Trace prerequisites to product, system, UX, [contract](shared/references/contracts.md), setup, approval, test data and owner. Split an outcome at a stable seam when this unlocks real work. Retain a joining task for the integrated outcome. Track policy in its canonical source.
3. **Check the graph.** Walk each prerequisite chain until evidence or an open decision is reached. A repeated ID on the active chain is a cycle. Break it with an earlier interface agreement or isolate an experiment. Expand globs, renames, generated files, lockfiles, migrations, snapshots and shared test data before assigning writers. Resolve overlaps by one owner or sequencing. Map every mandatory criterion to a proof and every task back to an outcome or enabling dependency.
4. **Apply G5 per task.** A concrete owner, inputs, resolved blocking decisions, safe edit scope and executable check are required. Validate claimed prerequisites against actual code, revisions, environment and evidence. Missing setup may permit fixture work while blocking integration. See [coupled work](examples/slices.md) for ordering and invalidation.
5. **Schedule and observe.** Prefer ready work that unlocks the most blocked outcomes or reduces critical uncertainty. Delegate only when authorized and worthwhile. Give each worker the exact row, linked inputs, ownership exclusions, dependencies, check and return format. Without delegation, execute in dependency order. Integrate once both sides can run together.
6. **Maintain one record.** Planned means scoped but awaiting a normal predecessor. Ready means prerequisites verified. In Progress requires an active owner. Blocked records the obstacle, impact, owner and next action. Done requires the promised evidence, applicable review and approvals. A child task may finish while integration is still pending. Recheck after changes, interruptions and host switches. Reopen stale rows and affected descendants only, preserving previous evidence as superseded.

Return ready work, decisions needing attention, proof locations and the next integration check. Never infer Done from a worker assertion or a passing unrelated suite.
