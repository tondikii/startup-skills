# Host verification

See the [current host matrix](../release-evidence.md#host-matrix) for authorized external trials and remaining gaps. The original inventory follows.

## Historical local feasibility, 2026-12-29 WIB

Windows, Node 26.13.0 with node:sqlite, Git, Playwright 1.66.1 and system Chrome/Edge. The [host guide](README.md) links the official platform documentation checked during this run (December 28–29). Separate installation, filesystem access, model execution and routing. The only model channel authorized is the current Codex session with native subagents. No external CLI authentication or paid model call was attempted. Model-level token and cache totals unavailable.

| Host | Observed local capability | Remaining proof |
|---|---|---|
| Codex 0.180.0-alpha.5.1 CLI and current desktop session | Isolated CODEX_HOME marketplace add and plugin add returned installed path and 1.0.0-rc.1. Desktop subagents used explicit installed paths and local shell. | CLI picker and automatic routing need fresh authorized sessions. Desktop file invocation is a separate result. |
| Claude Code | No claude on PATH. Native manifests built. | Install CLI, authorize isolated model sessions, verify project trust, plugin tools, file access and subagents. |
| Antigravity agy 1.6.4 | Portable layout tested locally. | Verify /skills reload, explicit route, local tools and delegation in an authorized profile. |
| OpenCode 1.18.30 | Offline debug skill --pure found the partial product role in a disposable project. | Verify model tool permission, explicit invocation and delegation in an authorized session. |

Use Codex for the first trial and parallelism. Transfer a synthetic repository to OpenCode when both hosts have proven access. Only send synthetic app files, prompts and installed guidance to an approved endpoint. Never transfer real profiles or secrets.

Android SDK under LocalAppData, adb 37.0.0, emulator 36.5.10.0, API 30/33/34 x86_64 images, Maestro 2.4.0 and Java 17. Initial free space roughly 2.4 GB on C and 220 GB on D. Keep disposable AVD and emulator home on D. No iOS runtime on Windows. Require a separate macOS runner for iOS.
