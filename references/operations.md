# Operating rules

Use the applicable section on direct invocation too. Follow host and repo instructions. Match conversation language. For artifacts respect explicit direction, then project conventions, then conversation language. Use product language in UI. Keep IDs stable.

## Scope and decisions

Default to Balanced when no valid autonomy preference is supplied.

Read the brief and nearest index, applicable instructions and current changes first. Read .startup-skills/config.yaml if present. Treat autonomy (Balanced, Guided, Autonomous) and platforms as preferences only. Ignore unknown keys, flag invalid values, infer missing context from the repo and brief. Explicit allowed user choices win. No wizard or new file required.

Balanced confirms product baseline, material architecture, visual direction and relevant rendered results. Confirm plans for high risk or expensive commitments. Guided adds requested checkpoints. Autonomous decides reversible details toward established goals. Reuse approvals within scope in every mode. Separate approval from test evidence. Present unresolved business decisions together with impact, options and recommendation. Don't guess policy or infer authorization for destructive changes, paid services, disclosure or remote writes. Keep unaffected work moving.

Quick means local, reversible and low risk. Use the nearest caller, relevant test and focused diff. Standard spans several dependencies. Complex includes new products, permission or money risk, irreversible data changes and coordination across boundaries. Reassess when facts change. Load domain material only where the decision arises. If missing a role package, follow the applicable checks here and request missing expertise when it materially limits safety.

## Ownership and continuity

Check branch, status, staged and unstaged diffs and untracked files. Preserve user hunks even inside touched files. Assign a single writer per path including generated files and lockfiles. Serialize collisions or isolate with separate worktrees and explicit integration ownership. Avoid restoring or stashing others' edits. Compare both diffs again before handoff. Commit only when authorized, stage owned hunks, verify the exact staged scope and exclude pre-existing changes from the commit. Use project style or Conventional Commits. Check permission separately for push, PR and merge.

Prefer existing indexes. For new projects use docs/product/PRD.md, docs/architecture/ARCHITECTURE.md, docs/design/DESIGN.md and docs/plans/<change>.md as needed. Only add .startup-skills/project.md for costly navigation. Store status in the active plan alone. No secrets or transcripts. On resume compare HEAD, tree, approvals and evidence with claimed state. Rerun decisive checks and reopen unsupported work.

## Handoff and gates

Send objective, canonical pointers with stable IDs, decisions and constraints, open items with impact, requested output and proof. For a high-risk rule, carry one distinguishing input and expected effect under its ID from decision to verification. As consumer, check whether a plausible wrong implementation could pass the proposed proof. If so, refine that check before accepting. Retrieve missing facts locally. Return material ambiguity to its owner. Example: "Expose history for AC-8 per PRD §History. Only owner's records via listMine v2. Design F4 provides HistoryList(items,onRetry). Provider selection blocks payment only. Frontend owns history/, prove refresh and denied access in integrated tests." Quick example: "Correct price display in format(), retain numeric totals, prove with receipt regression."

| Gate | Required evidence per affected slice |
|---|---|
| G1 Product | Actors, outcomes, rules, exceptions, constraints and applicable approvals suffice for consumers |
| G2 Architecture | Rationale, ownership, invariants, permissions, shapes, failure and compatibility rules |
| G3 Foundation | Relevant startup, real connections and basic tests run |
| G4 Design | Flow alignment, chosen direction, inspected reusable UI and state coverage per surface |
| G5 Implementation | Observable outcome, references, approvals, dependencies, writer and checks |
| G6 Engineering | Integrated behavior, contracts and risk-based review with blocking findings closed |
| G7 Acceptance | Mandatory outcomes verified, current docs, evidence and limits visible |

Use PASS with observations, FAIL for observed violations, BLOCKED for missing required proof or access, N/A with reason for irrelevant checks. Retried successes are flaky. Critical/high findings and failed mandatory outcomes block affected closure. Trace changes through direct consumers and invalidate affected proof only. Record next action and owner.
