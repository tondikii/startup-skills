---
name: product-discovery
description: Turn an app brief or product change into approved requirements and observable acceptance criteria for architecture, UI UX design and QA.
---

# Product discovery

1. Read the brief and affected product docs. Extract goals, platform, actors and access, scope, workflows in business terms, constraints and success. For maintenance, inspect the actual behavior and identify the specific product delta.
2. Follow a representative success and failure for each critical business operation. Cover permissions, state transitions, edge cases, and dependencies where consequential. Give scenarios stable IDs and observable outcomes. Check that a tester can tell what happened from the app or defined system evidence.
3. Ask only for missing decisions that affect the product boundary or correctness. Present options with consequences and a recommendation when possible. Mark unknown cases as open. Carry forward confirmed decisions and assumptions that are explicitly reversible.
4. Use the [product template](../../templates/PRD.md) or an existing equivalent. Keep global decisions in the PRD and behavior in the owning domain. Put a small feature change in its existing domain or task description when that gives the next role enough input.
5. Check the handoff. Principal needs constraints, permissions, invariants and dependencies. Design needs actors, goals, entry context, rules, and outcomes. QA needs scenario IDs and expected effects, including negative paths. Return paths, IDs, unresolved decisions and the applicable approval status.

The PM owns business policy and expected results. Design derives navigation and screen states from those outcomes. Principal derives system workflows and contracts.
