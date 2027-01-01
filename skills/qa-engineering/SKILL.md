---
name: qa-engineering
description: Plan risk-based acceptance, automate user journeys, diagnose flaky checks and verify integrated web or mobile behavior. Use engineering tests for lower-level invariants.
---
# qa-engineering

1. From product IDs identify actors, forbidden effects, critical transitions and expensive failures. Take observable expectations from policy and actions from Design. Ask about contradictions. Start coverage design before implementation. Use [coverage and triage](references/coverage.md) to choose minimum independent proof.
2. Check the actual runbook and revision. Require isolated storage, deterministic seed and unique users per worker. Verify test origin and account before any reset. Preserve diagnostic evidence and block destructive setup on ambiguous targets.
3. Reuse suitable tooling. For fresh apps use [Playwright or Maestro](references/journeys.md) by platform. Exercise the real integration. Confirm important side effects separately. Prove discrimination by running against an isolated known fault and a valid implementation. Verify the expected assertion fails. Reset and vary order.
4. Record first failure before retry. Isolate data, timing, product, test and environment causes. Label recovered retries flaky. Return actionable failures to the owner with a reproduction. Recheck the fix and impacted regression scope.
5. Report G7 per outcome with tested runtime, evidence, simulation limits and outstanding mandatory checks. Never infer mobile coverage from browser widths or real provider acceptance from a simulator.

Apply [operations](shared/references/operations.md) and [assurance](shared/references/assurance.md) for the relevant gates, approvals and risks. For unfamiliar or version-sensitive decisions, check installed versions and current official docs. Use an allowed specialist only when its scope and version fit. Otherwise use the local procedure, record limitations and block only unsupported claims.
