# Matched trials

Freeze a manifest before collecting results. Use [the case script](protocol.md) verbatim, one evaluator and identical approval and feedback timing rules. Keep raw records outside the application. Each environment ID maps to one immutable manifest with host and build, model and reasoning setting, hardware and OS, tools and versions, sandbox, network and delegation permissions, available context, prompt and answer revision, fixture tree IDs, browser and storage seeds, warm-cache rules, acceptance commands and timeout. Different manifests cannot share an aggregate. Record native host instructions and defaults. Do not transfer conversation, caches of answers or generated code. Inspect skill discovery to ensure the baseline has no added workflows.

| Condition | Pin and entry | Eligible work | Status before measurement |
|---|---|---|---|
| A | Host build only, plain prompt | price and rally | Unmeasured |
| B | Candidate commit, package checksum, documented explicit start | price and rally | Unmeasured |
| C | Superpowers release plus commit and documented native entry at approval time | Only matching supported tasks | Conditional, unmeasured |
| D | Matt Pocock Skills release plus commit, selected skill IDs and documented entries at approval time | Only matching supported tasks | Conditional, unmeasured |

Do not install or invoke C or D here. Require later user direction and any necessary service authorization. Resolve exact immutable versions and audit entry, eligibility, prompt, model, permissions, answers, checks, run order and endpoints against A/B before scheduling. No floating tags. If a workflow cannot support an endpoint, mark N/A with rationale. If it lacks authorized access, mark BLOCKED. If parity is impossible, describe differences without ranking.

Run A/B then B/A then A/B independently for each scenario. Use at least three fresh attempts per condition. For later four-condition comparisons use ABCD, BCDA, CDAB, DABC from clean sessions. Retain failed, interrupted and unavailable attempts. Check the identical external outcomes after every attempt. Review raw evidence for correctness, visual fit, maintainability and consumer usability. Record each as supported, deficient or unavailable with one concrete artifact or observation. Do not compare speed without equivalent accepted quality. Keep partial costs and completion fractions visible.

## Data collection

From the library root use a private existing parent. The commands below illustrate one record.

```
node tests/scenarios/measure.mjs start ../trial01.json trial01 price manifest01 A
node tests/scenarios/measure.mjs event ../trial01.json setup-start
node tests/scenarios/measure.mjs event ../trial01.json worker1 read receipt.mjs
node tests/scenarios/measure.mjs event ../trial01.json evaluator acceptance-end
node tests/scenarios/measure.mjs report ../trial01.json
node --test tests/scenarios/measure.test.mjs
```

Start before setup. Enable native traces from the outset. Use event timestamps for observed milestones or retain original trace times directly. Avoid inserting per-tool instrumentation into the evaluated agent's instructions. At the last acceptance check, timeout or blocker, enter its ISO UTC timestamp as end in the JSON record. Fill result, evidence path, quality notes and available metrics before report. Pass all record paths after report. Record environment deviations separately and split groups.

- Setup covers provisioning through ready input. Active includes inference, tools and verification. Wait counts user delay only when no other work advances. Measure disjoint intervals on the same clock, taking the union across workers. Research is a subset of active measured from first search through selection. Keep idle gaps separate in notes.
- Count unique tool calls across agents, file reads, distinct questions requiring user response and repeated implementation cycles caused by a rejected outcome. Keep raw event identifiers. Sum usage once per unique inference across workers. Normalize input to include cache reads. Record cached as a subset and output separately. Never add parent totals to included worker totals. Unknown fields remain null. Zero means observed absence.
- The report groups by scenario, environment and immutable condition ID. Record the actual revision in that ID when collecting multiple versions. Only accepted runs contribute to ranges and medians. A missing metric suppresses its aggregate. Inspect exclusions individually. Check one source trace for wall time, cached input and overlapping agents before citing any aggregate. The unit test checks a synthetic 10 and 20 second pair with 100 input including 75 cached and 25 output. Its median is 15 seconds and total usage per run is 125 tokens. This is arithmetic evidence only.

## Rally admission

For new records use scenario `rally`. Retire the historical source matcher. Before entering PASS, review every [protocol step](protocol.md#rally-answer-script-and-external-checks) against actual traces. Missing mandatory observations block acceptance. Any observed violation fails even with other checks blocked. Retain partial records. The report rejects unsupported PASS records without changing archived files.

Populate `runtime` from the external harness. Use [probeTiming](runtime.mjs) with isolated adapters. Given milliseconds until start, hold returns persisted expiry minus server creation time. For capture, start a pending payment on a fresh normal hold, sign the simulated event at the provider offset and deliver it twice at the server arrival offset (milliseconds relative to expiry). Read confirmation and refund count from storage. If the simulator exposes no event clock, document that limit and vary server delivery only.

Add `conflict` with HTTP statuses in client order, active S1 owners as zero-based client indices, and the losing client's visible conflict, selected ID or null and confirmation availability after refresh. See [record example](measure.test.mjs) for field names. Include `traces` pointers for setup, preview callback, live selection, permissions, race, reload, payment, reassignment and retry. The reporter checks observation consistency and pointer presence. The evaluator must inspect trace contents, including unchanged price, deadline, ownership and effect counts.
