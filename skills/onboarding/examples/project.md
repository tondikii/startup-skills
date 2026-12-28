# Example project map for a multi-client repository

Use this shape only where the existing README or instructions cannot provide an efficient entry. The sample paths belong to an illustrative application.

- Start with AGENTS.md and the commands in apps/web/README.md. Follow the active change link to docs/plans/move.md for work state and evidence.
- Booking rule B-8 lives in docs/product/booking.md. Follow F-3 in docs/design/schedule.md for the member interaction and ADR-4 for transaction ownership.
- packages/contracts/reservation.yaml is the source for both apps/web and apps/mobile. Regeneration instructions live in packages/contracts/README.md. Do not edit generated clients directly.
- For a missing reservation trace apps/web/history through services/booking/listMine to db/migrations. Use tests/integration/history with the isolated seed documented in tests/README.md.

Keep navigation here. Store approvals with the decision and changing status in the active plan.
