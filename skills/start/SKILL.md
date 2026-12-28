---
name: start
description: Route a request to build a new web or mobile app, add a feature, fix a bug, refactor, or resume app work. Choose scope, roles, approvals, and verification.
---

# Start application work

1. Read project instructions and the [workflow rules](../../references/workflow.md). Inspect the brief, repo and existing plan enough to select a route. State the route and the next concrete action.
2. Apply the smallest path that satisfies the request. Use the host's skill loader by name. If a role is hidden from automatic selection, read its sibling `../<role>/SKILL.md` from this skill's installed directory. If a needed role is missing, request the full skill set or follow the applicable workflow steps directly and disclose the missing role.
3. Honor confirmations already given. While a product decision or visual approval is pending, continue independent work within scope. Integrate slices as soon as their dependencies are ready and verify the actual changed behavior.

| Route | First action | Follow-through |
| --- | --- | --- |
| `fresh-build` | `product-discovery` | Start `architecture`, UX direction in `ui-ux-design`, and QA testability once the baseline is approved. Use `scaffold` for the shared foundation. Plan cross-layer slices once their needs and contracts are clear. |
| `add-feature` | Inspect affected domain, contracts, UI and tests | Use `onboarding` if context is missing. Resolve new product and design decisions for the affected scope. Plan coupled changes and assign roles by layer. |
| `bug-fix` | `debugging` on the smallest affected path | For a clear local fix, reproduce, fix, and verify directly. Escalate scope for uncertain policy, shared contracts, or broader risk. |
| `refactor` | Identify behavior to preserve and a verification baseline | Plan larger moves and review interfaces as needed. Confirm any behavior change with the product owner. |
| `resume` | Read the active plan and current evidence | Check actual file and test state with `onboarding`. Resume the first ready slice or report the next blocker. |

Use `backend-engineering` and `frontend-engineering` for the affected behavior. Use `code-review` and `qa-engineering` when directed by risk and the plan. Finish with verified behavior, evidence, and any actionable gaps.
