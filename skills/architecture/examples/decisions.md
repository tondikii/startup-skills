# Constraint-driven examples

## Three different choices

A read-only opening-hours site with infrequent updates and no account can use generated pages and a content validation test. A booking service with concurrent writers needs a trusted authority. For one venue with a web team and relational experience, choose one web application with a transactional relational store. Keep payment delivery in a recoverable worker if retries must outlive requests. A separate inventory service adds a consistency boundary without a demonstrated scaling requirement.

A field team that must scan equipment offline and survive process death needs durable device storage, a local operation journal and authenticated sync. Select a mobile client with verified scanner and persistence support. If the team already ships native Android and only managed Android devices qualify, extend that app. Represent unsynced allocations as requests pending server confirmation. Escalate any promise of guaranteed offline allocation without partitioned inventory.

For an existing server-rendered portal with working migrations and a shared form library, add a transaction and typed action to the current stack. Revisit a separate API when another client actually needs it.

## One create-reservation boundary

Illustrative owner-approved rules allow one active hold per discrete slot and define expiry by trusted service time. The reservation module owns the wire schema. The UI sends an opaque slot ID from the selected row.

- POST /reservations with an authenticated member session, Idempotency-Key and JSON {"slotId":"s2","offerVersion":4}. Validate a nonempty ID and positive integer version. Resolve identity, price and eligibility on the service.
- 201 returns {"id":"r7","slotId":"s2","status":"held","amountMinor":150000,"currency":"IDR","expiresAt":"2030-06-01T09:05:00Z"}. Replay an identical attempt with its original result, then refresh current state. Do not restart the deadline.
- 401 asks for authentication. 403 denies an ineligible member. 422 rejects invalid input. 409 with code SLOT_UNAVAILABLE clears the selection and refreshes inventory. OFFER_CHANGED requires renewed consent. KEY_REUSED indicates a different payload for a prior key.
- On uncertain transport, preserve the attempt and query authenticated GET /reservation-attempts/{key}. Return the recorded result or pending. If absent, retry unchanged with that key. Never reveal another actor's record.

Pin two free slot fixtures and one occupied fixture in the canonical schema tests. Generate types when the toolchain already supports it. Run provider response and consumer mapping checks against these cases and a lost response. An additive optional court label can ship to tolerant readers first. Renaming expiresAt affects parsing, generated types, countdown, preview, persistence restoration and deadline tests. Keep an alias until older clients retire. A provider decision can remain open while reservation creation and history proceed.
