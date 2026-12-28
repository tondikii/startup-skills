# Foundation probes

## Isolate before writing

Read generator prompts, package scripts and output paths. Avoid force flags in existing directories. Compare proposed files with staged and unstaged content, including hidden configuration. Pin the generator where possible and review generated telemetry, sample integrations, licenses and network assumptions. If dependency resolution conflicts, identify which peer or runtime constraint failed. Prefer a supported version combination over bypass flags. Check that a clean locked install leaves the lockfile unchanged.

Define required variable names, safe local values and validation errors. Keep real secrets outside version control, built assets, browser-visible variables, screenshots and logs. Separate server-only and public settings. Verify startup fails clearly when a required setting is absent without printing values. Test this with synthetic settings only.

## Storage and handler

- Use an isolated local database or unique disposable namespace matching the relevant production semantics. Confirm the resolved target belongs to this run before migration or reset. Reject absent or ambiguous identity. Never point cleanup at a shared environment.
- Apply the actual migrations from empty, run again to confirm no pending changes and seed stable IDs. Check the index or uniqueness constraint the first feature needs. For existing apps test upgrades on synthetic older rows. Avoid modifying applied migration history.
- Start the real handler. Query by known ID, compare type, amount or label and empty behavior, then request a missing ID. Change one seeded value through a controlled setup path and prove a refreshed screen reflects it. A literal copied into the UI fails this test.
- Reset only the owned fixture, repeat and compare. For a stalled startup separate process listening, database connectivity, schema readiness and seed presence. Health checks must avoid leaking diagnostics.

## UI and runtime

For web verify production build, document entry, routing after direct navigation, asset loading, styling and keyboard access. Give preview its own development entry or workshop, sharing actual presentation modules. Inspect production output and route availability for leaked preview data. For server rendering check initial HTML and the interactive state after hydration.

For mobile identify the app ID, build variant, SDK version, isolated device and backend address as seen from that device. Verify process boot, permissions, connectivity and restart. An emulator's loopback may refer to itself. Confirm the platform-specific route before editing service code. Never reset personal devices or weaken production transport checks for a local demo.

## Minimal automation

Prefer an existing CI job. When justified, run the locked install, static checks, fast tests and production build in a clean job. Add disposable database readiness and migration checks for the first persistent path. Use observable readiness with a timeout, capture sanitized logs on failure and stop owned services afterward. Avoid deployment permissions, release secrets and unrelated matrix jobs.

## Two handoffs

Fresh schedule app: the component workshop starts and renders two fixture rows. Release preview editing. A missing native driver keeps storage blocked. After installing a verified compatible driver, confirm that changing the second row's label reaches the real page and rerun from a clean checkout.

Existing portal: startup, database and browser checks already pass. The only gap is reproducible scenario setup. Add an isolated seed and reset helper under existing test tooling, document it and rerun twice. Compare dependency and configuration diffs against the initial inventory. Expect neither to change.
