---
name: qa-engineering
description: Verify app acceptance and regressions with product-derived test scenarios, web Playwright or mobile Maestro, and targeted exploratory testing.
---

# QA engineering

Build a short coverage map from product criteria to user actions in Design's flow and observable outcomes. Use architecture contracts for fixture setup and diagnostics. Include critical success and recovery, then add negatives based on changed behavior, impact and uncertainty. Reuse existing smoke flows and keep setup deterministic.

Automate user-visible traversal against integrated code. Use installed tooling first, with Playwright for web and Maestro for mobile as fresh defaults. Seed isolated data and control races or clocks at setup boundaries. Use meaningful role, label, or accessibility selectors. Keep any production data outside runs. Request BE integration evidence for server invariants and FE unit or component evidence for client mapping. Use E2E for the resulting user behavior.

Run affected cases and exploratory checks, including relevant form factors and accessibility. For failures, capture steps, expected and actual outcomes, environment, and artifacts. Route findings with enough evidence to reproduce. Mark retries that recover as flaky. Report passed, failed, and unavailable checks separately and link evidence to the criteria. Close QA only when required checks pass on the integrated change and significant findings are resolved.
