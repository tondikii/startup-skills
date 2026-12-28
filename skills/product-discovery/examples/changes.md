# Worked product decisions

These examples assume local owner decisions. Reconfirm applicability on a new brief.

## Lightweight extension

Existing history already exposes the member's bookings, newest first. The owner asks for a filter limited to upcoming bookings. Clarify whether an ongoing session belongs before coding the comparison. With “only sessions that have yet to start” confirmed, add H-4 to the history section. At 09:00 venue time with own bookings at 09:00 and 09:30 and another member's at 10:00, activating Upcoming shows only the 09:30 record. Clearing restores both own records in the previous order. Preserve existing history permissions. No new PRD is needed.

## Extended allocation

The brief says “book immediately” but checkout shows a timer. Ask whether a member buys guaranteed inventory or requests a temporary hold. Suppose the owner confirms a hold and later specifies the deadline and refund policy below.

- Global P-1 gives guests read access to published times. Members manage only their own bookings. Venue operators publish future availability for assigned venues. Private booking details remain hidden from other customers.
- B-2 assigns a single temporary claim per available court interval at the offered price. Eligibility ends at the earlier of five minutes after allocation and session start. Service time governs. Reopening the app cannot extend eligibility.
- A-2. Given two eligible members viewing one free interval, when both request it together, one sees a hold and deadline. The other sees unavailable and refreshed alternatives. No second hold persists.
- Pay-3 confirms only on trusted receipt of success strictly before the deadline while the same hold is active. Later or equal receipt enters refund handling exactly once. It cannot displace another booking.
- A-3. Given a hold at 09:58 for 10:00, receipt at 09:59:59 confirms it. In a separate run receipt at 10:00 requests a refund and leaves the slot unconfirmed. Duplicate delivery has no further financial effect.
- A-4. Given an expired hold already replaced by another member's valid claim, late success on the original leaves the replacement unchanged. The original member sees refund pending until reconciliation.

Principal can model allocation and deduplication. Design needs conflict, timer and refund states. QA can vary receipt time and inspect both members' outcomes. If the refund completion promise remains open, withhold timing copy and SLA checks while allocation work proceeds.

## Conflict delta

A help article allows same-day moves, a policy note forbids them, and the current app rejects them. Ask which rule governs existing and new purchases for this release. Preserve the old behavior as observed evidence. Prepare occupied-target checks while waiting if original-booking protection is already confirmed. After resolution, update the governing rule, affected article and boundary criteria together.
