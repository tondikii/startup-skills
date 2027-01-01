# Install and manage startup-skills

For a first install, follow the [installation instructions](../../README.md#installation). This guide covers standalone builds, verification, updates, and recovery for the [1.0.0-rc.1 preview](../release-notes.md).

| Host | Where skills live | How to start | Verification |
| --- | --- | --- | --- |
| [Codex](#codex) | Local marketplace plugin | Read the installed `skills/start/SKILL.md` | Desktop, explicit path |
| [Antigravity](#antigravity) | Application `.agents/skills` | `/start` | CLI, explicit command |
| [Claude Code](#claude-code) | Project plugin | `/startup-skills:start` | Experimental, discovery only |
| [OpenCode](#opencode) | Application `.opencode/skills` | Ask the agent to load `start` | Experimental, partial execution |

See the [verification record](../release-evidence.md#rc1-preview-verification) for tested versions and provider limitations.

## Direct installation checks

Ask the agent to report the installed SKILL.md path and quote the default mode from its linked shared/references/operations.md. Expect Balanced. Check the path against the selected project or profile. Avoid parallel installs in shared discovery directories.

Maintainers should edit shared guidance in references/ and refresh the corresponding shared/references/ files in each consuming skill. Run node --test before publishing. The host procedures below apply to local preview bundles.

## Universal bundle

Use the current main branch for this format. The tagged preview predates it. From a fresh checkout with Node 26, run:

~~~sh
mkdir dist
node scripts/package.mjs dist/full
~~~

Copy the entire `dist/full/universal` directory to a location the agent can read. The receiving machine only needs a Markdown reader for the instructions.

- **Skill discovery** — register the bundle's skills directory or import each child folder with its SKILL.md and resources intact. Check for existing names before importing.
- **File access** — ask the agent to follow START.md in the copied directory while working in your application. For a workspace-only agent, place the bundle in an unused application-local folder.
- **Chat or attachments** — provide START.md, then supply the selected SKILL.md and requested references with their relative paths. Provide project files and test output when the agent lacks tools.

For a single specialist, build with `node scripts/package.mjs dist/one debugging` and use dist/one/universal instead. To update, point the harness to a fresh copy. To uninstall, unregister the copy and remove only its files.

To smoke-test the full bundle, ask the agent to route a receipt formatting bug, identify the debugging entry file and read one linked reference without editing the app. Confirm the paths resolve inside the copy. Native discovery and execution depend on the harness.

## Build an edition

From a fresh checkout of `v1.0.0-rc.1`, use Node 26. Create `dist` once. Each build requires a new output directory under an existing parent.

```sh
mkdir dist
node scripts/check.mjs
```

- **Full workflow** — run `node scripts/package.mjs dist/full` for all twelve skills, including `start`.
- **One specialist** — run `node scripts/package.mjs dist/one debugging`. Replace `debugging` with any [skill ID](../../README.md#skill-directory). Use `dist/one` wherever the instructions show `dist/full` and invoke the installed skill directly. Its linked guidance travels with it, including shared files under `shared/references`.

Keep the original build for updates and rollback. Check the host folder's `inventory.json` for the expected version and skill IDs. For native plugins, also check the manifest version. Package authors can run `node --test tests/package.test.mjs`. Reserve `--partial` for local authoring.

**Remove the previous edition before switching.** Both editions share the same plugin ID. Install only the built copy. If the host sees duplicates, check project and ancestor folders, personal skills, compatibility folders, plugin caches, and explicit host settings.

## Verify the installation

1. Open the target application in a fresh session. Confirm the host has model access and the permissions needed for the task.
2. Invoke the skill explicitly. Check the resolved path and confirm the agent can read a linked resource relative to the installed `SKILL.md`.
3. Run a focused test in the application and inspect the result. If discovery fails, restart the host and check permissions, stale caches, description limits, duplicate IDs, and the active inventory.

Project preferences are optional. To set the defaults for a web project, add the following to the application's `.startup-skills/config.yaml`.

```yaml
autonomy: Balanced
platforms: [web]
```

See [scope and decisions](../../references/operations.md#scope-and-decisions) for the available modes. Keep credentials and local host settings out of the build.

## Codex

Use the [repository marketplace](https://developers.openai.com/plugins/build/plugins) and the supported compatibility manifest in `plugins/startup-skills/.codex-plugin/plugin.json`. The marketplace root contains `.agents/plugins/marketplace.json`. Run in the intended Codex profile. For an isolated PowerShell trial set `$env:CODEX_HOME=(New-Item -ItemType Directory ./dist/probe-home).FullName` in a new shell first.

```sh
codex --version
codex plugin marketplace add ./dist/full/codex --json
codex plugin add startup-skills@startup-local --json
```

Inspect the returned version and `installedPath`. In Codex desktop, explicitly ask Codex to read `<installedPath>/skills/start/SKILL.md` and follow its linked resources. For the standalone example use `skills/debugging/SKILL.md`. This path-based procedure was exercised for the preview. In an authenticated CLI session the [skills picker](https://learn.chatgpt.com/docs/build-skills) is an additional entry point whose invocation remains unverified here. For removal run `codex plugin remove startup-skills@startup-local --json` then `codex plugin marketplace remove startup-local --json`. For local updates or rollback remove and re-add from the new or previous local folder. Keep other marketplaces untouched. Reinstall after a failed refresh and confirm the cache version.

## Antigravity

Check `agy --version`. Install [workspace skills](https://antigravity.google/docs/skills/) into `.agents/skills` with the [portable installer](#portable-install-upgrade-rollback-removal) using host `antigravity`. In `agy 1.6.4` CLI, `/skills` lists discovered skills directly (`/skills reload` returns `error: /skills takes no arguments, got "reload"`). Invoke `/start` or `/debugging`. The App also supports slash invocation. Check the selected skill and linked files. Do not use print-mode flags disabling slash expansion. If a command is hidden, inspect personal skills and customization limits before starting a new conversation.

In headless `agy 1.6.5`, a command that needs interactive approval is denied. Run interactively or use a session-only `--settings` allowance for the exact test command in a disposable workspace. Confirm slash expansion, the supporting file read and the test result in the session output.

## Portable install, upgrade, rollback, removal

Stop the host first and keep the application separate from the checkout and packages. Use trusted, immutable build directories and exclusive access during changes. Replace HOST with the host ID, APP with the existing app root, and the example directories with your builds. Pass the parent build directory. The commands below show installation, upgrade, rollback, and removal in order. Run only the command for the operation you need.

```sh
node scripts/portable.mjs HOST APP - dist/full
node scripts/portable.mjs HOST APP dist/full dist/next
node scripts/portable.mjs HOST APP dist/next dist/full
node scripts/portable.mjs HOST APP dist/full -
```

The old build is your receipt. Verify the application files against that build and inventory. The tool refuses edited roles and direct conflicts and rolls back caught write errors. It leaves unrelated skills and settings alone. Keep support files inside each role. If the process is killed, preserve `.startup-skills-transition` outside version control. Compare active roles and `old-*` / `new-*` directories there with both builds. Back up any differences. Move only matching new roles out of discovery, restore previous roles from `old-*` or the previous build, then move the transition directory outside the workspace. Verify each restored file and restart the host. Do not run a second installer during recovery.

See the [current matrix](../release-evidence.md#host-matrix) and [original observations](feasibility.md) for command status and limits.

## Claude Code

Use the [local marketplace](https://code.claude.com/docs/en/plugins/create-marketplace) at `dist/full/claude/.claude-plugin/marketplace.json`. Start with `claude --version`. In the isolated project, substitute the absolute path to the local marketplace directory.

```sh
claude plugin marketplace add /absolute/path/to/dist/full/claude
claude plugin install startup-skills@startup-local --scope project
claude plugin list
```

For a disposable trial, set `$env:CLAUDE_CONFIG_DIR` to a new absolute directory in the trial shell before adding the marketplace. Project scope still uses a profile marketplace. Run `claude auth status` in that same environment and confirm model access with a minimal synthetic prompt. A configured token can still receive HTTP 429. For a clean profile use `claude auth login` with an authorized account. Keep secrets out of traces. The CLI initialization event with `-p --verbose --output-format stream-json` lists discovered skills. Check subsequent tool events and the final error flag even if the result subtype says success.

Verify the installed version, then use [namespaced invocation](https://code.claude.com/docs/en/skills) in a new session, `/startup-skills:start` or `/startup-skills:debugging`. If the skill is missing, check project trust and plugin enablement under `/plugin`. [Remove](https://code.claude.com/docs/en/plugins/install) with `claude plugin uninstall startup-skills@startup-local --scope project`, then `claude plugin marketplace remove startup-local` if unused elsewhere. For update, recovery or rollback repeat the local install from the desired immutable build. Verify local marketplace scope before changing a shared profile.

## OpenCode

Check `opencode --version`. Use the [portable installer](#portable-install-upgrade-rollback-removal) with host `opencode` for `.opencode/skills`. In the app directory, `opencode debug skill --pure` can show resolved locations in the tested CLI. The [current skills documentation](https://opencode.ai/docs/skills/) describes `@start` or `@debugging`. If the installed client differs, ask “Use the skill tool to load the exact ID start, read its linked operating rules, then route this task.” Check the tool call, effective agent's skill permission and path. The supporting file sample may be incomplete. OpenCode also scans compatibility folders, so avoid parallel Antigravity and OpenCode installs in the same checkout.

Use a fresh session and inspect the emitted tool events with the CLI run options --pure --format json --model PROVIDER/MODEL. Confirm the base directory from the skill result and a separate read of a linked file. On Windows check whether the effective shell accepts the requested flags. If a run stalls, distinguish a runtime memory failure from a provider retry in local logs. A listed account can have an expired key (401) and a free model can hit its quota (429). Replace expired credentials through the provider console and the CLI auth login prompt, or wait for an available quota. Never commit raw provider logs.
