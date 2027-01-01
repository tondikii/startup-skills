---
name: backend-engineering
description: Implement or change service rules, endpoints, persistence, migrations, jobs and provider integrations. Prove server behavior and invariants. Route unresolved policy to Product and cross-system interface decisions to Architecture.
---

# Deliver a trusted operation

1. Locate the outcome, allowed actors, current caller, handler, storage, relevant tests and failure contract. Check [ownership and gates](shared/references/operations.md) before edits. With parallel UI work own provider code, migrations and provider tests only. Agree on who writes shared schemas, generated artifacts and dependencies.
2. Write the invariant in observable terms. For a local read, check allowed and denied examples, ordering and response projection. For a mutation, identify the state transition, trusted data, commit point and recovery after a lost reply. If policy is missing, continue unrelated reads and test setup. Use [contract change checks](shared/references/contracts.md) for new interfaces or disagreement with clients.
3. Reproduce a failure at the lowest faithful layer per [verification and recovery](shared/references/assurance.md). Use rule tests for decisions, request tests for access and serialization, real storage for constraints and transaction semantics. Confirm the failed assertion before implementing. Preserve the public interface unless a change is agreed.
4. Parse and bound inputs, resolve identity, authorize the specific operation on the actual object, enforce current state and derive trusted values. Keep domain decisions independent of transport. Map expected failures to agreed codes, sanitize internal failures and expose correlation IDs. Never report a write as successful before durable commit.
5. For contention, money, asynchronous effects or data changes use [transaction and recovery patterns](references/durability.md). Verify database isolation, adapter retry semantics or event authentication against current official docs for the deployed version. Use a compatible specialist if available. If uncertain, isolate the adapter, test controlled behavior and leave real capability open.
6. Rerun the failing test, affected callers, provider vectors and a real service operation. Inspect persisted effects independently. Check query growth on realistic page sizes for changed lists. Review diffs and applicable security, migration and failure paths. Request independent review for consequential work.

Return the operation and criterion IDs, actual contract and handler paths, seed/reset and start commands with environment constraints, representative requests and errors, observed test results, unverified integrations and next action. Release usable endpoints to Frontend and QA immediately. Keep integrated acceptance open until a real consumer exercises the path.
