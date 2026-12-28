---
name: code-review
description: Review significant app changes for contract drift, product mismatches, correctness, integration defects, and verification gaps before completion.
---

# Code review

1. Identify the actual changed scope and the intended criteria. Read relevant contract, design decisions, diff, tests and verification evidence. Use an independent reviewer for significant changes when available, and give it the same scope and evidence. Otherwise record that the review is self-performed.
2. Follow the changed behavior through app layers. Consider unapproved business assumptions, permissions, data lifetime and migration, concurrency, stale state, loading and error recovery, compatibility, design consistency and accessibility, as relevant. Verify claims and look for missing regression coverage.
3. Report actionable findings in severity order with file and location, trigger, user or system impact, and the smallest correction or test that proves the fix. Distinguish observed defects, missing evidence and optional polish. Acknowledge what was examined.
4. Block completion for critical or high findings. Rerun affected verification after fixes and update the plan with evidence. Route ambiguous product outcomes through Product Discovery and confirmed defects through Debugging.
