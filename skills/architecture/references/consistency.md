# Consistency and change

## Choose the enforcement point

A read followed by an unconditional write permits two winners. For discrete capacity one, use a unique claim on the canonical slot or a conditional update guarded by current state and version. Keep historical reservations separate so expired records cannot occupy a permanent unique key. For capacity above one, condition an atomic decrement on remaining inventory and record the claimant in the same transaction. For arbitrary overlapping ranges, two different start times can still conflict. Use supported exclusion constraints or serialize on a stable resource before checking intersections. Verify the chosen database's actual isolation and retry semantics.

Use trusted time at the agreed decision point, including after lock waits. In one transaction resolve the attempt identity, evaluate ownership and deadline, change the claim and record the result. Serialize duplicate attempts with an enforceable unique key. Bind keys to actor, operation and normalized payload. Reject conflicting reuse. After a lost response, recover the recorded outcome with the same key. Keep external calls outside a held database lock.

## Recover external effects

Persist outgoing intent with business state and deliver with stable keys. A crash between delivery and acknowledgement can replay the effect. Require provider deduplication or status reconciliation before retrying an ambiguous charge. Verify callbacks at the trusted adapter, deduplicate delivery and enforce the business transition independently. Two event IDs can refer to one payment. Reject amount, currency and identity mismatches. Never let an old event regress a terminal state. Preserve unresolved cases for reconciliation with bounded retries and an escalation owner.

Test moments before, exactly at and after expiry, callback reordering, repeated delivery, reassignment, crash after commit, timeout after provider acceptance and restart. Inspect durable balances, active claims and pending effects. A simulator establishes local transition behavior only.

## Evolve without losing supported data

Inventory oldest supported readers and writers, schema versions, background jobs and offline clients. Expand compatibly, deploy tolerant readers, backfill in restartable bounded batches, verify counts and semantic checks, switch writers and monitor divergence. Retire old fields only after the compatibility window closes. Name a stop condition, backup and restore proof before destructive steps. Reverting binaries cannot undo incompatible data.

Example: moving from display prices to integer minor units requires a currency source and rounding policy. Quarantine ambiguous strings for resolution. Rehearse a mid-batch failure, resume without double conversion and compare totals per currency. Keep legacy reads available until every relevant record passes.
