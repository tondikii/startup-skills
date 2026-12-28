# startup-skills

An adaptive Agent Skills workflow for building and maintaining web and mobile applications. Start with an app brief, feature request, bug report, refactor, or existing plan. Balanced approval is the default. A local fix uses the relevant code and tests. A fresh app can progress from product decisions through architecture, UI, implementation, and QA.

## Install from this checkout

Use Node.js 22 or newer to assemble an installation. Run packaging from the startup-skills checkout. Open a fresh conversation in your **application workspace** after enabling the package. Use one installation path per host to avoid duplicate skill IDs.

| Host | Install | Explicit invocation |
| --- | --- | --- |
| Codex | Run `node scripts/package-skills.mjs codex dist/codex`. In the checkout, open the local repo marketplace in Codex and install Startup Skills, then use the app workspace. | Select Startup Skills' `start` skill in the picker, or mention `$start` and select the matching entry. |
| Claude Code | Run `node scripts/package-skills.mjs claude dist/claude`. In Claude Code, run `/plugin marketplace add /absolute/path/to/startup-skills` and `/plugin install startup-skills@startup-skills-local`. | `/startup-skills:start` |
| Antigravity | Run `node scripts/package-skills.mjs antigravity dist/antigravity`. Copy its skill directories into the app workspace's `.agents/skills/`. | `/start` |
| OpenCode | Run `node scripts/package-skills.mjs opencode dist/opencode`. Copy its skill directories into the app workspace's `.agents/skills/`. | Mention `@start` in a supporting surface. As a fallback, ask OpenCode to call the `skill` tool with ID `start`. |

Generated plugin directories contain their linked resources. Keep the repo marketplace and its generated `dist/<host>` together for local registration. For Claude local smoke tests, start `claude --plugin-dir /absolute/path/to/startup-skills/dist/claude` from the application workspace. For repo marketplace refresh in Codex, restart the app after replacing the generated plugin; update or reload the plugin in Claude. For portable installs, replace only the prior startup-skills directories and preserve other skills. Build into a fresh directory before replacing an installation. Neither plugin uses a startup hook.

For a single portable skill, append its ID as the last argument, for example `node scripts/package-skills.mjs portable dist/pm product-discovery`. Copy `dist/pm/product-discovery` as a unit. Install the full set for role handoffs through `start`. Full Codex and OpenCode builds advertise `start` for implicit routing and keep the other roles available for explicit use. Use explicit `start` on any host where ordinary prompts skip the router.

Host references are [Codex local plugins](https://developers.openai.com/plugins/build/plugins), [Claude Code marketplace](https://code.claude.com/docs/en/plugins/create-marketplace), [Antigravity skills](https://antigravity.google/docs/skills/), and [OpenCode skills](https://opencode.ai/docs/skills/).

## Use it

- **Fresh build.** `Use start to build a web app for booking badminton courts. Guests can browse and members can reserve.` The product baseline drives architecture and UX, with early agreement on contracts and tested vertical slices.
- **Maintenance.** `Use start to fix the incorrect booking price format on the confirmation screen.` The agent reads the affected scope and reproduces the bug before fixing it.
- **Resume.** `Use start to resume the booking plan. Verify which slice is ready.` The agent checks current evidence before continuing.

The roles and handoffs are defined in [the design](docs/superpowers/specs/startup-skills-v1-design.md). The [workflow reference](references/workflow.md) explains project settings and approvals. Keep existing app conventions and choose stacks from actual product requirements. Playwright and Maestro are the fresh-project QA defaults.

## Verify and release

Run `node --test tests/check-source.test.mjs tests/package-skills.test.mjs` and `node scripts/check-source.mjs --release`. The [verification report](tests/release-verification.md) records observed results. Use the [host matrix](tests/scenarios/host-matrix.md) and [benchmark protocol](tests/benchmark.md) for additional behavioral runs. Keep the Codex and Claude plugin versions in sync when building a new release.
