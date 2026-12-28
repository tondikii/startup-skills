# Release candidate verification

The release candidate contains 12 canonical skills, four distribution formats, and repeatable scenario prompts. This report records local checks from the Windows development workspace. The v1 behavioral gate remains open until explicit workflow execution is verified on each host.

## Verified locally

| Check | Result and evidence |
| --- | --- |
| Source and packaging | 12 tests passed on Node.js 26.13.0, including an actual Windows directory junction. The release source check confirmed the exact 12 skill IDs. Packaging preserved source and copied standalone resources with working links. Clean packages were assembled under `dist/`. |
| Web booking fixture | The SQLite-backed concurrent reservation check passed. Two Playwright cases passed in Chrome, covering a preview/live shared component, exclusion of preview fixtures from the live route, a stale slot conflict, and a second booking attempt that succeeds. Screenshots at 390px and 1280px were generated and inspected. Playwright reported 3.4s for both cases on the final rerun. |
| Maintenance fixtures | A locally scripted price-format test failed before the fix and passed after. The fixture retained separate staged and unstaged edits and left the conflicting rescheduling policy open. A second case rejected a stale plan status using a failing recovery test and recorded completion after the check passed. These checks exercised the fixtures and repository invariants. Automated agent behavior still needs a fresh host session. |
| Independent review | Closed four findings. Codex and OpenCode packages now promote the router for implicit discovery, OpenCode's explicit invocation is documented, the packager rejects output junctions into canonical skills, and Scaffold commits only when authorized. |

Commands from the repository root:

~~~text
node --test tests/check-source.test.mjs tests/package-skills.test.mjs
node scripts/check-source.mjs --release
node --test work/web/integration.test.mjs
node work/maintenance-verify.mjs
~~~

For the Playwright rerun, run `node verify.mjs` from the generated `work/web` fixture. The browser screenshots live in `work/web/test-results`. The generated web fixture uses a small reservation slice with predetermined product inputs. It provides integration evidence independently of the agent-run product, visual feedback, and QA handoffs.

## Clean Android retry

Maestro 2.4.0 passed the booking flow on a fresh Android 14 / API 34 AVD named `StartupSkills_Clean`. The clean AVD was created on the workspace's D: drive after the original profile failed during driver startup and the first clean launch hit the system drive's space limit.

The flow launched the fixture, selected 18:00, tapped Confirm booking, and asserted that “Booking confirmed” appeared. The local server then returned `available: 0` for 18:00 and `available: 1` for 19:00. Maestro reported **1/1 flow passed in 12s**. The generated fixture and JUnit report are in `work/mobile`, including `maestro-clean.xml` and `maestro-clean.out`. This run verifies Android. An iOS runtime was unavailable on the Windows test machine.

## Host matrix observations

| Host | Installation or discovery observed | Explicit start and reference access | Natural-language routing | Maintenance task |
| --- | --- | --- | --- | --- |
| Codex | CLI 0.180.0-alpha.5.1 app-server found the repo marketplace and the generated 0.1.0 plugin. The app-server found all 12 skills from a separate workspace install. | A read-only explicit probe reached the model. The runner's shell approval failed while reading the installed skill. Auto-review rejected a subsequent probe. | Unavailable | Host run unavailable |
| Claude Code | CLI 2.1.358 locally validated the marketplace and generated plugin with all 12 namespaced skills. Attribution and catalog-publication warnings were reported. | Model session unverified | Unavailable | Host run unavailable |
| Antigravity | The portable workspace package was generated. The CLI was available. | The sandboxed CLI timed out on authentication. Auto-review rejected the external model retry. | Unavailable | Host run unavailable |
| OpenCode | CLI 1.18.30 listed all 12 workspace skills from the generated package in a local discovery check. | Auto-review rejected external model execution using the workflow. | Unavailable | Host run unavailable |

The rejected actions would have sent local skill or project context to hosted model services. No alternate path was used after those rejections. A resumed live evaluation needs authorization for the selected services and the minimum fixture context they receive. Run the [host scenarios](scenarios/host-matrix.md) after those access constraints are resolved.

## Benchmark and readiness

No comparable complete agent runs were available for startup-skills, a no-added-skills baseline, Superpowers, or Matt Pocock Skills. End-to-end duration, token use, rework, design research speed, and comparative quality remain unmeasured. The test durations above cover local execution only. The shipped [benchmark protocol](benchmark.md) defines the comparable cases and evidence to collect. Live verification of Product Discovery's late-payment question, human visual feedback, cross-session resume, and the host workflows remains open.
