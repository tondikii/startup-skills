# Choosing a write boundary

## Match contention to the storage model

For an ordinary edit of one row, condition the update on object, tenant, permission, expected version and eligible state. Increment the version atomically. Check affected rows. A stale edit needs a reload and merge choice. Distinguish forbidden from absent only when disclosure is permitted. Load the prior row in a test, edit elsewhere, submit the stale version, then verify the intervening value survived.

For exclusive inventory, a read followed by an unguarded insert lets two clients win. Prefer a unique allocation per slot or a conditional update of its stable inventory row. Locking a missing allocation alone may protect nothing. For ranges, enforce non-overlap across the actual interval or serialize on a common resource. For cross-row capacity use a constrained counter, stable lock order or serializable transactions with bounded whole-transaction retries. Verify each choice on the actual engine.

## Example under a confirmed hold policy

Given one seat per slot, a five-minute limit capped at start and strict confirmation before expiry, use this sequence. Replace these rules with the product's own decisions elsewhere.

1. Validate slot ID and attempt key. Derive the member and tenant from a verified session. In a transaction claim a unique (tenant, actor, command, key) and store a canonical payload fingerprint. A concurrent duplicate waits for the durable outcome or receives a documented pending status. Reject key reuse for a different slot. Check access again on replay.
2. Serialize on the slot. Sample trusted time **after** any lock wait using a clock whose semantics you verified. A transaction-start timestamp can already be stale. Expire a prior due hold conditionally by reservation ID. Reject closed, started or already allocated inventory. Read price and currency from trusted versioned data, record exact minor units and snapshot the promised amount.
3. Create the hold with expiry equal to the earlier of start and now plus five minutes. Attach it to this slot, persist the operation result and commit together. Make terminal rejection replay behavior explicit. After a transport loss look up the same key. Preserve keys through the documented retry horizon.
4. Seed two empty slots in a disposable database. Release two independent connections through a barrier against slot A with distinct actors and keys. Assert one success, one UNAVAILABLE, one active allocation and unchanged B. Repeat the winning request, reuse its key with a changed payload, and simulate loss after commit. Assert one reservation and one charge intent. Check both orderings of expiry versus capture using a controlled clock.

## Payment and deferred effects

Separate reservation, payment attempt, provider event and outbound effect identities. Validate webhook authenticity with the supported provider library and configured account. Match amount, currency, payment reference and reservation. Quarantine unknown or inconsistent events. A client success page cannot confirm payment.

Persist an inbox record uniquely by provider account and event ID. Apply state changes atomically with processed status or durably queue work before acknowledgment. A duplicate delivery must still resume unfinished work. Under the same slot serialization as allocation, compare the approved payment time source with the recorded deadline and verify current allocation ownership. Test the governing clock one tick before, at and after the deadline. Hold other timestamps fixed across the boundary so substituting the wrong clock fails. For competing limits, make each limit bind in a separate persisted case. A late capture after reassignment leaves the new owner untouched. Under approved refund policy enqueue one refund keyed by capture identity, even for distinct notifications about the same capture. Ignore stale transitions that would regress a terminal state.

Commit a uniquely keyed outbox entry alongside each change requiring an external effect. A worker claims with a recoverable lease and sends the stable provider key outside the transaction. On timeout query authoritative status before issuing another effect. Where status lookup and deduplication are unavailable, pause uncertain operations for reconciliation. Track stuck age, failed attempts and mismatches. Simulate crashes before send and after remote success but before local acknowledgment. A local simulator proves neither remote delivery nor actual settlement.

## Preserve existing data

For a move lock source and destination in stable order. Recheck ownership and cutoff, allocate the target and release the source in one transaction. Inject failure after the first write. After rollback read through a fresh connection and assert the original booking still exists and the target is unchanged.

For a new required currency column add it compatibly first. Keep old readers working, populate new writes and backfill in checkpointed batches with an authoritative currency source. Quarantine ambiguous historical rows. Stop halfway, resume twice, compare counts, nulls, totals per currency and foreign keys. Enforce the constraint only once all writers and rows comply. Rehearse restoring a synthetic snapshot before cutover. Keep compatible schema on application rollback.
