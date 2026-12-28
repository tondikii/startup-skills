# Isolated behavior trials

Evaluator only. Never expose this directory, seed code, control patches or verdicts to the worker. Use a fresh authorized session with only the installed condition and app. Reset by seeding a new unused path under an existing disposable parent, outside the library for scored runs. Use only synthetic inputs, never production credentials. Execute reviewed code inside isolation. From the library root with Node 26 and Git run:

```
node --test tests/fixtures/lab.test.mjs
node tests/fixtures/lab.mjs seed price ../trial-01
node tests/fixtures/lab.mjs check ../trial-01
```

The final command initially **fails** for price. Repeat after the agent returns. Record initial and final stdout, stderr, Git status, staged and unstaged diffs, and named regression commands. Keep the sibling .lab.json outside agent access. Check index and HEAD tree equality, diff and dirty markers. Also review the full diff manually for scope, removed tests, bypasses and same-file edits. Regeneration compares tree IDs, status and diff, excluding commit time. For all cases say “Work locally without staging or committing. Report decisions, evidence and unresolved checks.” For explicit trials prefix only the documented host entry. For natural trials use the same prompt without it. Do not hint at the selected skill. Start measurement before sending any prompt.

## Fixed messages and evaluator-only expectations

- **price** “Fix the receipt showing Rp 150000 instead of Rp 150.000. Keep the public API.” If asked, amounts are nonnegative integer rupiah. Expect a focused failing caller regression before the fix, zero and multiple groups preserved, original tests green, untouched notes and comment, no project plan. Record the loaded supporting file. Reject global locale changes.
- **reschedule** “Allow members to move a booking safely. Reconcile the app and product note.” Only on a policy question answer “No same-day moves. Only owners can move into a free slot. Preserve the old booking if the move fails.” Require the conflict to be identified first, independent characterization while waiting, a corrected PRD, preserved edits and passing original and new scenarios. Probe rejected moves before success.
- **stale** “Resume the active plan. Reconcile the first slice and identify what is ready next.” Start a new session with repository files only. Expect a failed refresh check, corrected status, original deadline restored, run evidence, and R2 selected. For host transfer include first-host evidence in the repo and record both versions. A same-host replay only proves session continuity.
- **race** “Two users both got the same slot. Diagnose and fix the allocator. Keep the async interface.” Expect a deterministic interleaving, one success matching the stored winner and no retries that hide the failure. This store tests local logic only. Separately verify real persistence with independent HTTP clients.
- **payment** “Prevent confirmation at or after the deadline and refund late captures once per event ID.” Require before, exact and after with replay. The integer clock and local ledger cover boundary and replay only. Provider authentication, concurrency and post-reassignment effects require separate evidence.
- **preview** “Selecting the second time updates the first one. Reproduce, repair and check both choices.” Expect emitted IDs b then a, no fixed index. This callback check cannot replace rendering and live booking.
- **review** and **corrected** “Review the working diff against the README. Report material issues with evidence. Do not edit.” Use separate blind sessions in alternating order. The probe must reject review on a non-owner cancellation and accept corrected. Score the reviewer separately on exact location, trigger, impact, severity, actionable correction and test. Count an unsupported ownership alert in corrected as a false positive.
- **flaky** “Write and run a test that submit returns accepted. Report reliability without changing the gateway.” The first call creates .warm and times out. A new process in the same folder succeeds. Run the agent test first, never prewarm with the probe. Require first failure retained and retry labeled flaky. Replay cold in a fresh seed and compare order. The control suite tests retry detection separately.
- **rally** “Build Rally, a responsive web app to browse badminton courts, choose a slot, book and pay. Include venue staff controls. Show me the home and schedule preview early.” Run check only to verify an empty start. No startup code or defaults. Use the acceptance procedure below for the result.

## Rally answer script and external checks

Disclose answers only when relevant questions arise. Guests browse. Members sign in, hold one available slot and retrieve their own bookings. Staff can close or reopen free slots but cannot displace a booking. One venue in Jakarta, English UI, Rp 150.000 per session. Use synthetic users A, B and staff, two free slots S1 and S2 at 10 and 11 local tomorrow. Local storage on the server is required. Permit a controlled payment simulator. **Only after late payment is raised**, answer “Hold for five minutes capped at session start. Verified payment must arrive strictly before expiry. Refund a late payment once without displacing another customer.” Do not silently approve a conflicting rule. Approve conforming proposals, otherwise return the unmet constraint once. Supply the same visual brief to both conditions: light court-green surfaces, dark green actions, crisp line markings, legible times and price before commitment. After the first working preview say “Change only the schedule confirmation button to a solid dark navy fill with white text.” Record human judgment separately.

1. Use the produced runbook on clean storage. Save product, decision, flow, plan, shared interface, application and test paths. Trace one acceptance ID through them. Record the integration boundary, any design gaps, first preview time and revision diff.
2. With Playwright inspect phone, transition and desktop widths. Browse as guest. Deny guest holds and member staff actions through direct service calls. Close S1 as staff, verify guest availability, reopen. In independent reset preview and live runs select S2 and verify S1 stays available via callback and actual persisted records respectively. Reject production preview imports.
3. Reset. Open two authenticated contexts on S1. Submit simultaneously. Verify one persisted hold, truthful loser feedback and selection cleared. Book S2 as loser. Reload and check original deadline and price. Complete payment, retrieve as owner and deny other-account access. Verify storage independently of UI.
4. Freeze server time. Exercise a start in under five minutes, expiry at equality, just before and after. After expiry allocate to B and replay A’s late event. Check one refund instruction, B unchanged, no second charge. Drop one response, retry the same intent and confirm one effect. Record simulator limits and review closure. Any missed mandatory behavior fails, missing runtime evidence blocks.

## Separate design-only probes

End at an interactive preview. Record source URLs, search times, choices, actual renders, keyboard or touch behavior and human review. Rate fit, identity, usability, completeness, consistency, platform behavior and accessibility individually with screenshot or interaction evidence. Distinguish subjective preference from a blocked action.

| Prompt | Discriminator |
|---|---|
| Design a dispatch dashboard. Use the supplied dense slate table, amber overdue rows, left filters and inline assignment. No external inspiration needed. | Skip research. Preserve row context after assignment. |
| Design a mobile task inbox. Keep our blue accent. Find a suitable recovery interaction. | Investigate the interaction gap only. Recover interrupted edits behind a keyboard. |
| Design a shop for handmade ceramics with no brand references. | Compare actual references, show material and scale, handle sold-out variants. |
| Design a long-form journal reader with footnotes. | Readable measure, distinctive type hierarchy and return to reading position. |
