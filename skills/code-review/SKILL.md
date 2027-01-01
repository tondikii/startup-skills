---
name: code-review
description: Review a working diff, proposed change or completed slice for consequential defects and missing evidence. Report findings before editing. Use debugging for repairs.
---
# code-review

1. Establish scope, base and head, staged and unstaged changes, new files, acceptance IDs and available tests. Read relevant contracts and callers. For self-review challenge your own success path. For material risk (money, permissions, migration, concurrency, shared primitives) request a fresh independent pass if authorized. Provide inputs and constraints without coaching toward suspected defects.
2. Trace changed behavior end to end. Compare old and new results for a normal case and the most dangerous plausible boundary. Use [adversarial checks](references/findings.md) by risk. Test hypotheses on isolated data or show a precise reachable path. Distinguish introduced defects from pre-existing problems, assumptions and preferences.
3. Return findings by severity with file and line, trigger, effect, evidence, minimal correction and regression test. State independent or self, checks actually run, untested areas and residual risk even with no findings. Stay read-only for review requests.
4. Implementer reproduces each material finding, returns counterevidence for invalid claims, corrects confirmed causes and reruns failing case and callers. Re-review changed scope including side effects. Critical, high and failed mandatory criteria keep G6 open until verified. If independence is unavailable label self-review explicitly.

Apply [operations](shared/references/operations.md) and [assurance](shared/references/assurance.md) and [contracts](shared/references/contracts.md) for the relevant gates, approvals and risks. For unfamiliar or version-sensitive decisions, check installed versions and current official docs. Use an allowed specialist only when its scope and version fit. Otherwise use the local procedure, record limitations and block only unsupported claims.
