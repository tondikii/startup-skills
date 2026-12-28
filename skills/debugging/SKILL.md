---
name: debugging
description: Reproduce and diagnose app bugs, broken tests, environment failures or unclear expectations, then verify the smallest justified fix.
---

# Debugging

1. Capture the exact symptom, expected outcome, input and environment. Reproduce at the closest reliable layer. If reproduction is unavailable, record what was tried and the evidence still needed.
2. Trace the failure across its boundaries, comparing actual observations with the relevant criteria and contracts. Distinguish a product defect, a test defect, environment or configuration failure, and ambiguous requirements. Use the [maintenance reference](../../references/maintenance.md) to handle scope and conflicts.
3. Form one concrete hypothesis and test it. Add a failing regression for changed logic where possible. Fix the cause with the smallest supported change. Preserve unrelated files and keep the test meaningful. Ask for the intended behavior if sources disagree and the choice changes product policy.
4. Rerun the original reproduction, targeted regression and affected caller checks. For app-facing effects, include a relevant UI or integration run. Treat inconsistent reruns as flaky and report the uncertainty. Return the cause, change, verified commands and any remaining blocker.
