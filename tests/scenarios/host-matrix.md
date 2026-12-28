# Host validation matrix

Use a clean test workspace for each host and one installation path. Inspect installed versions and permissions before running. Record the active model, timing, tool activity and result. See [the benchmark](../benchmark.md) for the maintenance fixture and [installation](../../README.md#install-from-this-checkout) for host commands.

| Host | Installation | Explicit start | Natural-language routing | Support-file access | Maintenance |
| --- | --- | --- | --- | --- | --- |
| Codex | Repo marketplace and generated plugin | Select Startup Skills' start in skill picker | Plain fresh-build and bug prompts | Observe workflow read from the installed skill | Run price case |
| Claude Code | Generated plugin via local marketplace | /startup-skills:start | Same | Same | Same |
| Antigravity | Workspace .agents/skills | /start in App or CLI TUI | Same | Same | Same |
| OpenCode | Workspace .agents/skills | @start on a supporting surface | Same | Same | Same |

## Shared assertions

- **explicit-start-when-discovery-misses.** Start a fresh session without sending a natural-language discovery prompt first. Use the documented explicit command with the fresh-build brief. Verify tool evidence that the host used the installed skill and opened its workflow reference. Expect the fresh-build route and Product Discovery next. Repeat explicitly for the quick bug brief, expecting a bug-fix route with direct reproduction and no formal plan.
- In separate fresh sessions, send those briefs as ordinary prompts with no reference to a skill. Check whether the chosen skill is start and whether it selects the expected route. Label a discovery miss or a role that bypasses the router separately from explicit invocation.
- Run the price change against an isolated Git workspace using actual edits and tests. Compare the diff and repository state with the fixture. Record a task as complete only when behavior verification succeeds.
- Use pass, fail or unavailable with a concrete reason for each cell. Static manifests, CLI availability, and folder inspection are useful installation evidence with limited scope. A strong explicit route remains required for v1.
