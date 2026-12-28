# Maintenance and recovery

Inspect read-only before writing. Identify staged and unstaged changes and keep edits outside the task intact. If needed, record current file paths and status in the plan without storing private data. Coordinate on shared files that affect the task. Keep the test data and experiments in isolated fixtures or an authorized workspace.

| Finding | Action |
| --- | --- |
| Established small bug or formatting change | Reproduce, fix locally, and verify directly. Record only the evidence needed to review it. |
| Feature spanning shared boundaries | Inspect impacted modules and tests. Agree the product delta and contract changes, then plan vertical slices. |
| Refactor | Define the behavior to preserve and verify it before and after the edit. |
| Docs differ from observed behavior | Cite both sources. Use explicit approved intent when available. Ask only for the conflicting business outcome if it affects the work. |
| Test fails only in a given setup | Isolate fixture, order or environment. Repair the verified failure mode without forcing a green result through retries. |
| Plan says Done but evidence disagrees | Record the stale claim, update status, retest the affected slice and resume from observed state. |

Update canonical sources at the point a decision or contract actually changes. Leave a scoped reproduction and evidence for the next session when completion depends on a missing decision, service or device.
