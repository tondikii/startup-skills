# startup-skills

startup-skills is a library of twelve English-language Agent Skills for building and maintaining web and mobile applications. Each skill gives your coding agent a workflow, supporting guidance and verification criteria. The `start` skill routes a request to the relevant roles. For a small fix, it keeps the work focused on reproduction, repair and verification.

## Try the preview

`1.0.0-rc.1` covers Codex and Antigravity. Use the [installation guide](docs/hosts/README.md) to build with Node 26 from the release tag and install into the host you use for your application. Choose the full package for `start` and all twelve roles, or a standalone package for a single specialist. Project configuration is optional.

| Host | Install | Invoke |
| --- | --- | --- |
| Codex | Add the local marketplace and enable the plugin. | Ask Codex to read `<installedPath>/skills/start/SKILL.md` and follow its linked resources. Replace `start` with the installed role for a standalone package. |
| Antigravity | Install the portable package into the application's `.agents/skills`. | Use `/start` for the full package or the installed role's command, such as `/debugging`. |

In your application workspace, invoke the skill and describe the outcome you want. For example, use `start` with “Build a responsive booking app. Show me a reviewable schedule preview before integrating checkout.” For a focused repair, invoke `debugging` with “Fix the receipt showing Rp 150000 instead of Rp 150.000. Keep the public API and verify the fix.”

## Skills

| Skill | Use it to |
| --- | --- |
| [start](skills/start/SKILL.md) | Route a build, feature, fix, refactor or resumed task. |
| [product-discovery](skills/product-discovery/SKILL.md) | Clarify users, requirements, constraints and acceptance criteria. |
| [architecture](skills/architecture/SKILL.md) | Make technical decisions and define contracts across boundaries. |
| [scaffold](skills/scaffold/SKILL.md) | Set up a runnable foundation and prove an initial integration path. |
| [planning](skills/planning/SKILL.md) | Turn outcomes into verifiable implementation slices. |
| [ui-ux-design](skills/ui-ux-design/SKILL.md) | Design flows, states and reviewable previews. |
| [backend-engineering](skills/backend-engineering/SKILL.md) | Implement services, persistence and durable behavior. |
| [frontend-engineering](skills/frontend-engineering/SKILL.md) | Implement and integrate client interfaces and recovery states. |
| [code-review](skills/code-review/SKILL.md) | Find material defects and verify corrections against callers. |
| [qa-engineering](skills/qa-engineering/SKILL.md) | Design and run acceptance and regression checks. |
| [debugging](skills/debugging/SKILL.md) | Reproduce a failure, isolate its cause and verify the repair. |
| [onboarding](skills/onboarding/SKILL.md) | Understand an existing project or resume work from its artifacts. |

## Release status and contributing

See the [preview notes](docs/release-notes.md) and [verification record](docs/release-evidence.md#rc1-preview-verification). T20, T25 and T27 remain BLOCKED. Claude Code and OpenCode have partial evidence and are outside this preview.

Canonical sources live in `skills/` and `references/`. Run `node scripts/check.mjs` with Node 26 to validate the resource graphs. See the [design specification](docs/specs/startup-skills-v1.md) and [implementation plan](docs/plans/startup-skills-v1-implementation.md) for development context.

The default `main` branch contains the current preview and its development history. Earlier experiments are preserved in the [pre-rebuild archive](https://github.com/tondikii/startup-skills/tree/archive/pre-rebuild). The `rebuild` branch records the preview preparation work.
