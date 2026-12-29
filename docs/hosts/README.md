# Local distribution and recovery

The [1.0.0-rc.1 preview](../release-notes.md) covers Codex and Antigravity. The Claude Code and OpenCode procedures are retained for experimental verification. See the [current evidence](../release-evidence.md#rc1-preview-verification) before choosing a host.

Build from the checkout root with Node 26. The build only needs Node core modules. Choose a new output directory under an existing parent. For a fresh checkout create `dist` first. Keep the previous artifact for rollback. The second command below builds a standalone role, substitute any approved ID. Use `--partial` only during authoring. Never promote a partial build.

```sh
node scripts/check.mjs
node scripts/package.mjs dist/full
node scripts/package.mjs dist/one debugging
node --test tests/package.test.mjs
```

Select a single host folder under either build. Compare its `inventory.json` with the expected version and IDs. For native plugins compare the manifest version too. Full and standalone use the same plugin ID, so **remove the previous edition before switching**. On a standalone install invoke that role directly. It includes all linked guidance, with shared files in `shared/references` under the skill. Other roles require their own installation or direct execution by the agent. Never install both source and build. Resolve conflicting IDs in project, ancestors, personal skills, compatibility folders, plugin caches and explicit host configuration before installing. A local script cannot inventory remote or user-defined discovery paths. Test in a separate project and profile first.

The host supplies discovery, filesystem reads, shell access and optional delegation. Check model access, write permissions and tool policy independently. A listed skill only proves discovery. Confirm the loaded path, open a linked file relative to the selected SKILL.md and run a focused test in the target project. If lookup fails, restart and inspect permissions, stale caches, description budgets, shadows and the active inventory before recopying. Project preferences are optional. For example, put `autonomy: Balanced` and `platforms: [web]` on separate lines in the application's `.startup-skills/config.yaml`. Keep credentials and local host settings out of the build.

## Codex

Use the [repository marketplace](https://developers.openai.com/plugins/build/plugins) and the supported compatibility manifest in `plugins/startup-skills/.codex-plugin/plugin.json`. The marketplace root contains `.agents/plugins/marketplace.json`. Run in the intended Codex profile. For an isolated PowerShell trial set `$env:CODEX_HOME=(New-Item -ItemType Directory ./dist/probe-home).FullName` in a new shell first.

```sh
codex --version
codex plugin marketplace add ./dist/full/codex --json
codex plugin add startup-skills@startup-local --json
```

Inspect the returned version and `installedPath`. In Codex desktop, explicitly ask Codex to read `<installedPath>/skills/start/SKILL.md` and follow its linked resources. For the standalone example use `skills/debugging/SKILL.md`. This path-based procedure was exercised for the preview. In an authenticated CLI session the [skills picker](https://learn.chatgpt.com/docs/build-skills) is an additional entry point whose invocation remains unverified here. For removal run `codex plugin remove startup-skills@startup-local --json` then `codex plugin marketplace remove startup-local --json`. For local updates or rollback remove and re-add from the new or previous local folder. Keep other marketplaces untouched. Reinstall after a failed refresh and confirm the cache version.

## Claude Code

Use the [local marketplace](https://code.claude.com/docs/en/plugins/create-marketplace) at `dist/full/claude/.claude-plugin/marketplace.json`. Start with `claude --version`. In the isolated project, substitute the absolute path to the local marketplace directory.

```sh
claude plugin marketplace add /absolute/path/to/dist/full/claude
claude plugin install startup-skills@startup-local --scope project
claude plugin list
```

For a disposable trial, set `$env:CLAUDE_CONFIG_DIR` to a new absolute directory in the trial shell before adding the marketplace. Project scope still uses a profile marketplace. Run `claude auth status` in that same environment and confirm model access with a minimal synthetic prompt. A configured token can still receive HTTP 429. For a clean profile use `claude auth login` with an authorized account. Keep secrets out of traces. The CLI initialization event with `-p --verbose --output-format stream-json` lists discovered skills. Check subsequent tool events and the final error flag even if the result subtype says success.

Verify the installed version, then use [namespaced invocation](https://code.claude.com/docs/en/skills) in a new session, `/startup-skills:start` or `/startup-skills:debugging`. If the skill is missing, check project trust and plugin enablement under `/plugin`. [Remove](https://code.claude.com/docs/en/plugins/install) with `claude plugin uninstall startup-skills@startup-local --scope project`, then `claude plugin marketplace remove startup-local` if unused elsewhere. For update, recovery or rollback repeat the local install from the desired immutable build. Verify local marketplace scope before changing a shared profile.

## Antigravity

Check `agy --version`. Install [workspace skills](https://antigravity.google/docs/skills/) into `.agents/skills` with the portable procedure below using host `antigravity`. In `agy 1.6.4` CLI, `/skills` lists discovered skills directly (`/skills reload` returns `error: /skills takes no arguments, got "reload"`). Invoke `/start` or `/debugging`. The App also supports slash invocation. Check the selected skill and linked files. Do not use print-mode flags disabling slash expansion. If a command is hidden, inspect personal skills and customization limits before starting a new conversation.

In headless `agy 1.6.5`, a command that needs interactive approval is denied. Run interactively or use a session-only `--settings` allowance for the exact test command in a disposable workspace. Confirm slash expansion, the supporting file read and the test result in the session output.

## OpenCode

Check `opencode --version`. Use host `opencode` below for `.opencode/skills`. In the app directory, `opencode debug skill --pure` can show resolved locations in the tested CLI. The [current skills documentation](https://opencode.ai/docs/skills/) describes `@start` or `@debugging`. If the installed client differs, ask “Use the skill tool to load the exact ID start, read its linked operating rules, then route this task.” Check the tool call, effective agent's skill permission and path. The supporting file sample may be incomplete. OpenCode also scans compatibility folders, so avoid parallel Antigravity and OpenCode installs in the same checkout.

Use a fresh session and inspect the emitted tool events with the CLI run options --pure --format json --model PROVIDER/MODEL. Confirm the base directory from the skill result and a separate read of a linked file. On Windows check whether the effective shell accepts the requested flags. If a run stalls, distinguish a runtime memory failure from a provider retry in local logs. A listed account can have an expired key (401) and a free model can hit its quota (429). Replace expired credentials through the provider console and the CLI auth login prompt, or wait for an available quota. Never commit raw provider logs.

## Portable install, upgrade, rollback, removal

Stop the host first and keep the application separate from the checkout and packages. Use trusted, immutable build directories and exclusive access during changes. Replace HOST with the host ID, APP with the existing app root, and the example directories with your builds. Use the parent build, not the host subdirectory.

```sh
node scripts/portable.mjs HOST APP - dist/full
node scripts/portable.mjs HOST APP dist/full dist/next
node scripts/portable.mjs HOST APP dist/next dist/full
node scripts/portable.mjs HOST APP dist/full -
```

The old build is your receipt. Verify the application files against that build and inventory. The tool refuses edited roles and direct conflicts and rolls back caught write errors. It leaves unrelated skills and settings alone. Keep support files inside each role. If the process is killed, preserve `.startup-skills-transition` outside version control. Compare active roles and `old-*` / `new-*` directories there with both builds. Back up any differences. Move only matching new roles out of discovery, restore previous roles from `old-*` or the previous build, then move the transition directory outside the workspace. Verify each restored file and restart the host. Do not run a second installer during recovery.

See the [current matrix](../release-evidence.md#host-matrix) and [original observations](feasibility.md) for command status and limits.
