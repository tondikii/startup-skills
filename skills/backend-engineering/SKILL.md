---
name: backend-engineering
description: Implement application domain rules, persistence, permissions and APIs, with unit, integration and contract verification for a slice.
---

# Backend engineering

Read the slice criteria, approved business rules and shared contract. Coordinate shapes, error semantics and fixture data with FE before editing. Agree who owns changes to the contract. Avoid inventing behavior where product policy is open.

Implement the smallest integrated change that fulfills the user outcome. Enforce authorization and invariants at the correct server boundary. Review retries, idempotency, data migrations, transactions and concurrent requests where the slice can expose them. Preserve compatible responses and older supported data when applicable.

Use a failing test first for changed testable logic. Own backend unit tests for rules, and integration or contract tests for real boundaries, persistence and concurrency. Publish a runnable fixture and the contract pointer so FE can proceed with representative data. Keep seed data isolated. Run the server and verify an integrated consumer path as soon as both layers exist. Report commands, results, and relevant data or configuration requirements to QA and review.
