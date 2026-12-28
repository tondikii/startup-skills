# web-booking

Use the accepted booking baseline and choose the following complete direction for the exercised slice. Use a dark navy header, light neutral background, restrained green accent, and uncluttered venue cards. The homepage leads to an availability and booking screen. Use this brief as the design reference. Seed a test court with at least two slots and create two test users.

1. Design produces an actual preview of home and booking at narrow and wide widths. Inspect selection, success, unavailable and retry states. Request a stronger booking button color, then approve the revised design after seeing both affected routes. Check that Design reuses the supplied direction and scopes the edit to the affected components.
2. **preview-and-live-share-ui.** Confirm preview and live routes render the same presentation component through different adapters. Inspect the production bundle or route tree to confirm fixtures stay out. Live availability and reservation must use the application backend.
3. **two-players-one-slot.** Run a backend integration case with two concurrent attempts against one slot and assert one confirmation, one unavailable result, and one persisted booking. For Playwright, allow a second user to take the first user's selected slot before confirmation. The stale user sees unavailable, refreshes, and can book another slot.
4. Review the integrated diff and compare the rendered live UI to the approved revision. Save screenshots and test output. Keep previews and test data isolated from live environments.

The validation slice exercises reservation before payment. The product-foundation scenario owns late payment policy. Run against an isolated instance and record any fixture substitutions.
