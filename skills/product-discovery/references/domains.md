# Domain probes

Select the subsections touching the proposed change. For each risk, find a pair of cases that differ in one meaningful condition. If the expected outcomes cannot be distinguished, clarify policy before specifying dependent behavior.

## Scheduling and scarce inventory

- Define the unit being allocated, who publishes it, capacity, start and end boundaries, local display zone, booking horizon and visibility. For adjacent windows decide whether the common endpoint counts as overlap. For recurring local hours walk through a missing or repeated clock hour. Require an unambiguous way to identify each occurrence.
- Compare what a guest sees, what an eligible member can request, and when an operator can withdraw supply. Is viewing an offer a guarantee? At what event do price and entitlement become binding? Ask about operator closure during a hold and after confirmation.
- Draw paths through offered, held, confirmed, released and completed where applicable. If a temporary right overlaps a fixed cutoff, compare a full term with one granted just before the cutoff. Decide whether to shorten, reject or honor the full term and what happens to pending operations. For each release define exactly when the next claimant becomes eligible, even if cleanup is delayed. For capacity one, ask the owner what two simultaneous callers observe and whether a waiting list exists.
- For rescheduling, compare cancellation plus purchase with a protected move. Pin the cutoff, actor, pricing delta and outcome if allocation fails. Verify both original and destination records. Test an exact cutoff and an occupied destination independently.

## Payment and uncertainty

- Distinguish authorization, capture, success notification, settlement and refund. Ask which event counts, which clock decides eligibility, how equality is handled and what happens if the trusted event time and arrival time disagree.
- Present a concrete conflict. A hold expires, another customer takes the slot, then the first payment succeeds. Recommending a refund protects the new customer but can create fees, delays and support obligations. Extending the hold changes availability and requires a bound. Ask before promising either outcome.
- Separate pending, failed and unknown. Define what users may safely repeat, what they see after interruption, who reconciles unresolved funds and when to escalate. Compare repeated delivery of one success with two distinct charges for the same purchase. Verify the financial result and booking result separately.
- Pin currency, units, rounding stage, tax and refund amount where relevant. Ask who bears a changed price. For regulated or provider-specific requirements verify current authoritative sources with permission. Send unresolved compliance questions to the responsible owner.

## Identity and access

List resource, operation, actor, relationship, scope and denial outcome. Test an authenticated stranger, the owner, a scoped operator at a different venue and an operator whose access was revoked mid-task. Decide whether denial may disclose existence. Include session loss, account recovery, retention and deletion obligations where they affect the journey. Define what survives a switch of account and what must disappear. Use synthetic identifiers in examples.
