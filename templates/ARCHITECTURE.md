# Application architecture

Owner — Principal Engineer. Consumers — Scaffold, Design, BE, FE and QA.

- Scope and constraints with links to product criteria
- Stack and runtime choices with rationale tied to those constraints
- Modules, boundaries, owners and dependencies
- Data, invariants and state transitions with sources
- Security boundaries, failure semantics and recovery where relevant
- Local foundation and build or test commands, linked to the runbook
- Consequential decisions and pending approvals

## Integration contract index

| Boundary | Owner | Canonical contract | Criteria | Verification |
| --- | --- | --- | --- | --- |
| Availability and reservation | BE | Link to typed API or schema | Link to product criteria | Link to contract test and shared fixture |

Keep shapes, errors and fixtures in the canonical contract or its tests. Coordinate changes with each consumer before updating the shared boundary.
