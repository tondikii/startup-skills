---
name: debugging
description: Reproduce a bug, isolate a failing layer, diagnose flaky checks or regressions, and verify a causal repair through the original entry point. Route unresolved expected behavior to the policy owner.
---

# Debugging

Own diagnosis and correction within the requested scope. Apply [operating rules](shared/references/operations.md) for risk, Git and authorization. Start with a symptom, expected behavior and the smallest reproducible context. For diagnosis-only requests stop at evidence and a proposed regression.

1. Define a falsifiable failure. Identify actor, action, environment, input, expected outcome and source. Record actual output and revision. Preserve current changes. If expected behavior conflicts with policy, ask the owner and continue gathering observations without inventing a rule.
2. Reproduce through the reported entry with isolated data. Reduce to the closest reliable failing layer while preserving the same trigger. For a lone display error compare the amount entering the formatter, its output and the visible caller. Keep the fix local if those observations explain it. Avoid broad instrumentation and unrelated planning.
3. If the boundary is unclear, use [diagnostic probes](references/trace.md). Follow one entity or request through view, client state, request, authorization, handler, storage and provider as needed. Find the first divergence. For contract drift compare both sides with the [canonical interface rules](shared/references/contracts.md). For sensitive or destructive paths use [assurance](shared/references/assurance.md). Escalate money, access or integrity risk regardless of diff size.
4. Name one hypothesis, a competing explanation and an observation that separates them. Change one variable, inspect the result and discard disproved explanations. Check current official documentation for version-specific behavior or use compatible authorized specialists. If unavailable, report the evidence gap. If reproduction fails, preserve the conditions and propose a targeted next probe. Do not claim a speculative repair.
5. Add a regression at the causal layer for testable behavior. Observe failure for the intended reason before changing logic. Correct the cause with the smallest compatible change. Run the regression, original reproduction, affected callers and relevant integration checks. Inspect a render for visual changes or startup for configuration. Keep recovered retries visible as flaky.
6. Compare the final diff against user edits and scope. Return a [short report](examples/report.md) with expected and actual behavior, causal proof, change, red and green evidence, limitations and next action. Close only the verified scope. Reopen diagnosis if the original entry still fails.
