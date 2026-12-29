# Make preview and application agree

## Decide where state lives

| State | Owner and invalidation |
|---|---|
| Search date, filters, selected detail | Route state when shareable. Validate on direct entry, restore on back. Exclude private payloads from URLs. |
| Draft, focus, selected option | Local screen state. Preserve valid fields after errors. Drop obsolete selections on inventory changes. |
| Inventory, booking, authoritative deadline | Server cache scoped by account, venue, date and relevant filters. Refetch after mutations and on stale resume. |
| Session | Existing secure platform session layer. Fence responses by identity generation and clear account data on logout or account change. |
| Remaining time, enabled actions | Derived each render from current data and trusted time estimate. Avoid competing persisted copies. |

## Worked selection boundary

Example interface for a shared view. Bind real names and types from the application.

```ts
type Slot = {id: string, label: string, available: boolean}
type ScheduleProps = {
  slots: readonly Slot[]
  selectedId: string | null
  busy: boolean
  message: string | null
  onSelect: (id: string) => void
  onReserve: (id: string) => void
}
```

Both entries import the same Schedule component and controller. The live entry injects a service client. A separate preview entry injects a resettable in-memory adapter with the same validated response and error examples. Build dependencies point from each entry toward shared code. Check the production import graph, built chunks and reachable routes for fixture modules, fake accounts and preview-only handlers. A hidden link alone provides no isolation.

Test by selecting B from A and B, then reorder results before confirmation. Assert emitted B, requested B, B unavailable after success and A still free. Deliberately bind the first ID in a disposable copy and confirm the first assertion catches it before restoring. Compare the same path with a live server on a separate seed. Inspect accessible selection and busy state as well as colors.

## Requests and recovery

1. Tag reads with context and generation. A slow Monday response must never replace Tuesday. Cancel obsolete requests where supported and discard late results even if cancellation fails. Expose initial loading separately from refreshing valid data. Never present stale account data during a switch.
2. On submit, validate and focus the earliest invalid field. Use a synchronous in-flight guard before dispatch so rapid taps cannot slip through before the disabled render. Bind one logical attempt key to the chosen entity and payload. Show pending state and postpone navigation until durable success or a recoverable pending view.
3. On success reconcile server identity, amount and deadline. Invalidate affected availability, details and history. On UNAVAILABLE clear only the lost selection, announce the conflict, refresh alternatives and focus a useful recovery control. Keep mutation feedback independent of list loading. After refresh settles, check that initialization defaults have not silently selected a replacement or enabled submission without a new user choice. On denied access remove private content. On expired identity return through safe sign-in and recheck state before resuming.
4. A timeout could follow a commit. Retain the attempt reference in approved account-scoped storage or use server history. Look up the existing result. Retry only within the agreed idempotency window using the same key and payload. If unknown, show a pending check and escalation route. Never infer failure from a closed tab.
5. After reload, wake or process recreation, rehydrate from the server using the protected route or attempt lookup. Derive remaining time from original expiresAt and updated server clock estimate. Stop stale timers. At zero disable confirmation and reconcile server status, including delayed success. Never restart a full hold. Test backgrounding through expiry, device clock changes, offline return and a different signed-in member.

On mobile inspect a keyboard-covered submit action, safe area insets, back during pending work, screen reader announcements and enlarged text. Avoid storing sensitive input to survive backgrounding. If the platform discards the process, recover the durable operation before restoring editable fields.
