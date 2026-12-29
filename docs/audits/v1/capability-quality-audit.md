# Capability and quality audit

Scope: rebuild at 997a2c2 plus this patch. Reviewed the [v1 spec](../../specs/startup-skills-v1.md), [implementation plan](../../plans/startup-skills-v1-implementation.md) and [corrected evidence](../../release-evidence.md#t25-runtime-corrections). This is a source and targeted behavior audit. Generated trial failures show where checks can discriminate better. They do not establish which instructions a host followed.

## Skill results

| Skill | Assessment and action |
|---|---|
| start | Keep per-slice routing and early joins. Shared handoffs now carry one distinguishing case under the existing rule ID, so a plausible wrong result can challenge G5–G7 proof. |
| product-discovery | Improved G1. Existing clock and late-event questions missed how a temporary entitlement interacts with a fixed cutoff. Compare full and shortened windows before committing policy. |
| architecture | Improved G2. Trusted time alone leaves several valid timestamps. Shared contracts now specify authority, sampling point, cutoff composition and equality. |
| scaffold | Keep G3 by capability. Seed mutation through the real entry tests wiring early. A web preview leaves device reachability open. |
| planning | Keep backward proof mapping, collision checks and explicit integration joins. Completed component work alone cannot close the user outcome. |
| ui-ux-design | Keep progressive G4 by surface. Reusable screens, recovery flows and scoped revisions allow feedback before all services exist. |
| backend-engineering | Strengthened existing boundary guidance. Vary competing clocks independently and exercise each binding limit in storage. |
| frontend-engineering | Strengthened recovery. Separate mutation feedback from list refresh and check final selection and submission state after defaults run. |
| code-review | Keep risk-based caller trace and re-review. The shared distinguishing case gives the reviewer a concrete counterexample to test at G6. |
| qa-engineering | Strengthened G7. Match the stored winner to the responses and inspect the losing client before any recovery click can hide the defect. |
| debugging | Keep first-divergence probes and regression at the causal layer. The payment and browser replays below isolate different causes despite successful HTTP operations. |
| onboarding | Keep local entry for display fixes, domain expansion for policy and durable changes, and targeted invalidation on resume. |

For fresh web and mobile builds, start flow design and coverage alongside architecture after the baseline. Release verified scaffold capabilities independently, reuse the same component contract and join on the first live slice. Run clock permutations once at the service, then check recovery on each affected client, including native interruption and return. Maintenance can reuse those checks without repeating discovery or establishing a new plan for a local fix. No comparative speed claim is supported.

## Findings and verification

- **Unbounded holds.** Replayed work/t25-step4-negative.ps1. A1 service.mjs:378, A2 db.mjs:478, A3 app.mjs:327 and B2 bookings.ts:277 add fixed durations without applying session start. At 09:59 for 10:00 the results were 10:09, 10:04, 10:09 and 10:09 respectively. The new timing probe verified persisted 60 s and 300 s holds with 1 and 10 minutes remaining in the B1 control.
- **Late payment.** B1 paymentService.ts:159–161 compared provider time. With the signed timestamp fixed at −1 ms, server arrival at 0 and +1 ms confirmed incorrectly. In a disposable copy, comparing server time gave confirmation only at −1 ms and one durable refund instruction per late capture after duplicate delivery. The prior arrival test also retained a contradictory confirmed-state assertion. Corrected that expectation in the copy and checked the outbox. Vitest passed 9/9 across arrival, payments and timing.
- **Lost conflict.** B3 App.tsx:52–74 and 104–105 reset the banner and defaulted to S2 during refresh. The new assertion failed in Chrome with 201/409, one active SQLite owner, no message, S2 selected and confirmation enabled. Suppressing fallback selection and retaining feedback through refresh in a rebuilt copy passed the same two-context probe. Explicit S2 selection, reload with identical rows and payment succeeded.
- **False acceptance.** The historical checker used source regexes for Step 4 and API success for client behavior. Existing runtime rechecks corrected the verdict but the browser script only logged loser state and the reporter accepted a bare PASS. [Runtime checks](../../../tests/scenarios/runtime.mjs) now reject inconsistent measurements and missing trace references during Rally admission. [Negative controls](../../../tests/scenarios/measure.test.mjs) cover these failures. Trace contents and remaining protocol steps still require evaluator review.

Node 26.13.0 on Windows. Run `node scripts/check.mjs` and `node --test tests/*.test.mjs tests/fixtures/*.test.mjs tests/scenarios/*.test.mjs`. All 12 resource graphs and 20 tests passed, including standalone packaging and maintenance fixtures. The initial sandbox denied temporary hard links. The unrestricted rerun passed. Local experimental adapters and app changes are confined to work/audit-probes/B1 and B3. Historical trials and scores remain untouched.

## Open evidence

T25 remains blocked. A and B each retain 0/3 accepted web runs. Independent preview evidence is incomplete and matched timing needs a new frozen manifest. No full benchmark, fresh native run, real settlement or provider verification was performed. Prior Android evidence remains historical. T20 provider checks and T27 closure are deferred.
