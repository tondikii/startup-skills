---
name: scaffold
description: Set up the approved shared development foundation for a web or mobile app and verify the application and dependencies run locally.
---

# Scaffold the shared foundation

Read the accepted architecture and repo instructions. Establish only the shared structure, run and test commands, typed contract location, dependency setup and cross-layer wiring that early slices need. For maintenance, add the missing shared foundation only where the task requires it. Keep domain-specific behavior with the feature engineers.

Write sample environment keys to the existing example config and keep secrets out of it. Commit only when authorized. Use local or isolated dependencies and deterministic seed/reset commands when integration needs them. For web or mobile, verify the relevant build or development run and a real cross-layer connection when applicable. Add basic build and test checks in existing CI or repo conventions if the project needs them.

Handoff through the project README or existing runbook. Include setup and start commands, an expected healthy result, shared paths, test data reset and any environment blockers. Record the observed build, test and connection results in the relevant plan. A frontend that only shows mocked data supplies preview evidence, with integration verification still pending.
