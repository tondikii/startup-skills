# Rally design handoff

## Intent and selected direction

- Actor and setting: occasional phone-first badminton players comparing two one-hour sessions at one Jakarta venue, and venue staff checking the same two slots on a laptop. Mistakes to prevent: committing to the wrong time and losing a slot while distracted.
- Supplied visual brief: light court-green surfaces, dark green actions, crisp line markings, legible times and price before commitment.
- Selected direction: **Rally Clubhouse**. Warm paper background, layered court-green panels, deep green buttons, original top-down court line art, white line-marking details and a lime shuttle accent. Editorial serif display type pairs with a system sans for controls and numbers. No stock photos, external fonts, third-party artwork or gradients used as decoration.
- Avoided: dense calendar grids with tiny targets, dark neon sports styling, hidden prices, multiple competing primary actions, and generic card stacks without hierarchy.
- Approver: owner. Direction is confirmed by the preview review; the initial preview is a design proposal, not final acceptance.

## Flows

### F1 Home - R1, AC1

- Entry: `/` from any header logo or after sign-out. Exit: `View tomorrow's times` or a session card to F2.
- Shows venue, Jakarta date, both session starts with text availability and full price, how booking works, and the five-minute hold rule. Guest sees no private data.
- States: loading skeleton, loaded, empty schedule, failed read with `Try again`. Selecting a session card in the home list opens F2 with that slot selected when available.

### F2 Schedule - R2, AC1-AC5

- Entry: `/schedule` or a home session card. Exit: member hold leads to F4; guest confirm opens F3.
- Shows date, two large session buttons with S1/S2, start time in WIB, 60-minute duration, price, and one of Available, Held, Booked, Closed or Past. A pressed slot is the only selected slot. No slot is selected by default.
- Review panel repeats court, date, start, duration and total. Primary confirmation control: `Sign in to confirm` for guests, `Confirm booking` for members. Selecting an available slot never writes. Confirm is disabled without a valid selection, while busy, or for a non-member account.
- Recovery: unavailable selection clears, refreshes, shows a persistent conflict message and keeps the user on F2. An active hold offers `Resume booking`. Failed load has `Try again`; empty shows no sessions and a refresh action. Expired member holds show as expired in F4 after refresh.

### F3 Sign in - R2, R4, AC5

- Entry: header `Sign in` or the schedule guest confirmation. Exit: returns to the same route and selection; staff lands on F6.
- Native dialog with synthetic accounts: Member A, Member B, Venue staff. States: idle, busy, error with retry. Escape and Cancel close without changing session. On successful login the previous private state is replaced by the new actor's state. On logout all private data and views are cleared immediately.

### F4 Checkout and confirmation - R5, R6, AC6-AC7

- Entry: after a hold succeeds, `/booking/:id`; or My bookings. Exit: confirmed, failed or expired states offer `Book another slot`, `View my bookings` or `Back to schedule`.
- While held: shows booking reference, court, date, time, price, countdown to trusted `expiresAt`, a clearly labeled `Payment simulator - no real money is charged` panel, a simulated-result choice (Success, Pending, Failure) and one `Pay Rp 150.000` button. Pending shows `Check payment status`; unknown shows `Check status` and never repeats payment automatically.
- Confirmed: shows reference, court, time, total, paid status and refund count if any. Expired or failed: stops payment, explains the outcome and releases the slot. A verified late charge remains visible as one refund without changing a later claimant.
- Reload reconstructs from `GET /api/bookings/:id`. Foreign or unknown ids show a not-found state without details. Session loss opens F3 and resumes only for the new actor.

### F5 My bookings - R4, AC5

- Entry: header `My bookings` for members. Exit: booking detail F4 or F2.
- Newest-first list of only the signed-in member's bookings with date, time, status, price and reference. Empty, loading, error and retry states are distinct. Staff and guests cannot see this view.

### F6 Staff console - R4, AC4

- Entry: staff sign-in or header `Staff console`. Exit: sign-out.
- Shows both sessions with state: Available, Closed, Held, Booked or Past, and one action per row: `Close slot` for free slots, `Reopen slot` for staff-closed slots. Closed-conflict refreshes the list and explains why the change was refused. Member identities are never displayed. All customer screens keep their normal public state during staff edits.

### F7 Not found and route recovery

- Unknown client routes show a simple not-found page with `Go to schedule`. API failures keep the current safe state and expose a retry. Focus moves to the new page heading after navigation and to the alert after a conflict.

## Components and ownership

Design owns `ui/styles.css`, `ui/art.js` and `ui/screens.js`. Client owns state and API integration in `client/app.js`; preview owns fixtures in `preview/demo.js`. Shared primitives (header, footer, alert, slot card, summary) are private to `ui/screens.js`; only screen builders and the sign-in dialog are exported.

| Export | Inputs | Emits |
| --- | --- | --- |
| `Home` | `{slots, loading, error, actor, message, onRetry, onSchedule, onChoose, onSignIn, onHome, onBookings, onStaff, onSignOut}` | `onChoose(id)` for an available session, navigation callbacks |
| `Schedule` | `{slots, selectedId, loading, error, busy, message, messageKind, actor, onChoose, onSchedule, onHome, onConfirm, onRetry, onSignIn, onBookings, onStaff, onSignOut, onResume, onDismissMessage}` | exact `onChoose(id)` and `onConfirm()`; the client reads `selectedId` to submit |
| `Checkout` | `{booking, slot, actor, remainingMs, busy, message, messageKind, outcome, onOutcome, onPay, onCheckStatus, onSchedule, onBookings, onHome, onSignIn, onSignOut}` | `onPay(outcome)` for an owned held booking, status checks |
| `Bookings` | `{bookings, loading, error, actor, message, onOpen, onSchedule, onRetry, onHome, onStaff, onSignIn, onSignOut}` | `onOpen(id)` |
| `StaffConsole` | `{slots, loading, error, busyId, message, messageKind, actor, onToggle, onRetry, onHome, onSchedule, onSignIn, onSignOut}` | `onToggle({slotId, closed})` |
| `SignInDialog` | `{open, busy, error, onChoose, onClose}` | `onChoose(actor)` |

- Stable selectors: session buttons expose `data-slot-id`; the schedule confirmation button is `.schedule-confirm` and is the only control affected by the preview revision. Alerts use `role="status"` or `role="alert"` with `data-message-kind`.
- Tokens live only in `ui/styles.css`: colour, type, spacing, radius, shadow and focus ring. Presentation modules never import API or storage code.

## Preview

- Command: `node foundation.mjs --preview`, or `npm run preview`. URL: `http://127.0.0.1:4173/preview/index.html`. The preview is served only with the flag; normal mode returns 404 for `/preview/`.
- Fixtures: fixed date Wednesday 30 December 2026, Rally Jakarta, Court 1, S1 10:00 and S2 11:00, Rp 150.000 each, both free, guest actor.
- Interactions: Home -> View schedule -> select 11:00 (S2) -> confirm -> preview sign-in as Member A -> confirm again -> held notice names S2 and S1 stays available. `Reset preview` restores both slots and guest state.
- Preview controls: Normal, Conflict, Sold out, Loading, Offline. Conflict makes the confirm callback return UNAVAILABLE and clears the selection. Sold out disables both sessions and shows the empty state. Loading shows skeletons. Offline shows the failed-read state and Try again restores normal fixtures. Controls are preview-only and never shipped to the live client graph.
- Negative control: swapping the submitted ID in a disposable adapter must make the S2 assertion fail. The acceptance check performs this swap.

## Responsive, interaction and accessibility rules

- Inspect 320, 390, 760, 761 and 1280 CSS pixels. No horizontal scrolling. Header and slot rows may wrap, never clip. Primary actions stay reachable without a hover state. Touch targets for session cards and buttons are at least 44 CSS pixels tall.
- Type scale uses `clamp()` for the display headline; body measure is capped near 64 characters. Numeric times and prices use tabular figures. Focus rings are visible on every interactive element. Reduced-motion removes non-essential transitions.
- Status never relies on colour alone: availability, selection and booking state include words and shape. Loading and errors use live regions. The sign-in dialog traps focus natively and returns focus to its trigger on close. The schedule alert receives focus after a conflict.
- Motion is limited to short fade/slide reveals and selection transitions. No animated loop runs while reduced motion is requested.

## Evidence and open items

- Preview evidence is recorded after render under `docs/design/DESIGN.md` and screenshots in `artifacts/preview/`.
- 2026-12-29 14:38 WIB: first working preview delivered at `http://127.0.0.1:4173/preview/index.html` (`npm run preview`). `node checks/preview-check.mjs` passed at 390, 1280, 760, 761 and 320 px with no horizontal overflow; captured Home and Schedule, S2 hold notice naming S2 while S1 stays available, conflict clearing, sold-out empty state, loading skeleton, offline retry, and the swapped-ID negative control. Screenshots: `artifacts/preview/home-*.png`, `schedule-*.png`, `hold-390.png`, `conflict-390.png`, `sold-out-390.png`, `loading-390.png`.
- Baseline schedule confirm rendered `rgb(11, 58, 44)` before owner feedback. Owner feedback and the requested button revision remain pending.
- Live integration evidence is recorded in `docs/plans/rally-booking.md` and `artifacts/acceptance/`.
- Open: owner feedback on the first preview and the requested schedule confirmation button revision. Production accessibility audit, real device hardware and live payment provider behavior remain outside this release.
