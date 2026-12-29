# Rally product baseline

Status: Baseline confirmed by the owner in conversation on 2026-12-29. This file is the canonical policy for the release.

## Release outcome

At one Jakarta venue, a player can find an available badminton court, reserve one slot, pay through a controlled simulator and retrieve the result. Venue staff can withdraw free slots from sale without touching existing holds or bookings. The release succeeds when a player and the venue agree on one reservation while other members' booking details stay private.

## Actors and shared rules

- Guest: browses the public schedule without signing in. A guest cannot hold, pay for or list bookings, or change availability.
- Member A and Member B: synthetic signed-in customers. A member can hold one available slot, pay for their own held booking and retrieve only their own bookings.
- Venue staff: synthetic operator. Staff can close or reopen free future slots. Staff cannot hold, pay for or view member bookings.
- P1. The server, its stored data and trusted server time govern every availability, deadline and payment decision. Browser state never grants inventory.
- P2. The venue is Rally Jakarta, Court 1, timezone Asia/Jakarta (WIB, UTC+07:00), English interface. The schedule has two adjacent one-hour sessions, S1 at 10:00 and S2 at 11:00 on the day after the schedule is initialized in Jakarta.
- P3. Every session costs Rp 150.000 (IDR 150000), displayed before commitment. Amounts are nonnegative integer rupiah; no rounding, tax or promotion applies.

## Discovery and selection

- R1. Provide responsive English home and schedule views for early review on phone and desktop. Guests can browse without signing in. Show the venue, court, calendar date, local WIB time, availability and full price.
- R2. Selecting an available slot identifies one exact slot for review. Only signed-in members A or B can request a hold. Show the selected court, date, start time and price before payment.
- AC1 (R1). Given S1 unavailable and S2 free, a guest sees both states and no member details. With both unavailable, the schedule shows a distinct empty state. A failed read is distinguishable from no availability and offers retry.
- AC2 (R2). A guest choosing S2 sees a sign-in prompt and no inventory changes. If S2 becomes unavailable before the hold succeeds, explain the conflict, clear the selection and offer a return to the schedule.

## Inventory and access

- R3. One court has two adjacent one-hour sessions, 10:00-11:00 and 11:00-12:00. Each slot admits one active booking. The first valid hold or staff closure wins. A member may have one active hold at a time. A repeat of the same hold request cannot extend it. A hold ends at the earlier of five minutes after acquisition and session start. At that instant it stops blocking other claims even if cleanup has yet to run. Sessions at or past start cannot be booked.
- R4. Staff may close free future slots and reopen staff-closed future slots. A held or confirmed slot cannot be closed or reopened. Guests and members cannot change staff settings. Only the holding member may pay for a booking or retrieve its details. Recheck permissions on every action. Signing out hides private data and requires sign-in before resuming.
- AC3 (R3). A and B claim S1 together. Exactly one receives the hold and the other sees unavailability. The winner cannot also hold S2. A hold acquired at 09:58 for S1 expires at 10:00, after which S1 is unavailable for new claims.
- AC4 (R3-R4). Staff closing S1 first prevents a stale member claim until reopening. A member holding first prevents closure. Neither rejection changes the winner's record. A member attempting closure is refused.
- AC5 (R4). After A signs out and B signs in, B cannot list, open or pay for A's booking, even with its identifier. Returning as A restores access to A's server-stored result after reload.

## Payment and recovery

- R5. One verified simulator payment of IDR 150000 for the active hold confirms the booking only if verified strictly before expiry. An earlier simulator timestamp cannot override late verification. Show the owner a confirmation with booking reference, court, time and price. Confirmed inventory stays unavailable.
- R6. Definitive failure releases the hold immediately. Pending or unknown outcomes allow status checks without a second payment attempt. The original expiry still applies. After interruption, retrieve current status from the server. A verified payment that cannot confirm its original hold requires one simulated refund in full. This includes late success, success after release and a distinct second charge. Repeated delivery of the same payment event never repeats confirmation or refund. Refund status stays distinct from booking status.
- AC6 (R5-R6). A holds S1 at 09:00. Verification at 09:04:59 confirms once even after duplicate delivery. A separate second charge is refunded once and the confirmation remains. In a fresh run, verification at 09:05:00 instead yields expiry and one refund.
- AC7 (R6). With A pending, B cannot hold S1 before expiry. After expiry B can hold it. A's later success, delivered twice, refunds A once and leaves B's booking intact. A sees no confirmation. In a separate run with definitive failure before expiry, B can claim immediately.

## Decision log

| ID | Decision | Source | Status |
| --- | --- | --- | --- |
| D1 | Members hold and pay online; guests browse only. | Owner answers, 2026-12-29 | Confirmed |
| D2 | One Jakarta venue, English UI, Rp 150.000 per one-hour session, WIB. | Owner answers, 2026-12-29 | Confirmed |
| D3 | Staff can close or reopen free slots only. | Owner answers, 2026-12-29 | Confirmed |
| D4 | Payment uses a clearly labeled controlled simulator; no real charge. | Owner answers, 2026-12-29 | Confirmed |
| D5 | Hold ends at the earlier of five minutes and session start. Verified payment must arrive strictly before expiry. A late successful charge is refunded in full once without displacing another customer. | Owner answer, 2026-12-29 | Confirmed |
| D6 | Synthetic accounts A, B and staff stand in for identity enrollment. Sample venue and court labels are reversible. | Product default, 2026-12-29 | Assumed |
| D7 | "Tomorrow" is fixed when a fresh database is initialized, based on the Jakarta local date at that instant. | Product default, 2026-12-29 | Assumed |

## Exclusions and operating limits

- No real payment provider, settlement, webhook authentication or tax handling. The simulator has no external financial effect.
- No cancellation, rescheduling, refunds requested by a member, waitlists, recurring bookings or multi-venue administration in this release.
- No production identity enrollment, password recovery, email or notification delivery.
- One local server process and one SQLite file per scenario. Browser-local state is not authoritative. This is not a multi-host deployment.
- No adoption target was supplied.
