# Local runbook

Replace every instruction below with the actual command, working directory and expected result. Use the project's existing command names. Delete irrelevant steps.

1. **Prerequisites.** Supported OS, runtime versions, package manager, database or device and how to check each.
2. **Install.** Locked install command and expected unchanged dependency files.
3. **Configure.** Example file, required variable names, safe local defaults, test target identity and forbidden targets.
4. **Prepare.** Start local dependencies, wait for readiness, apply migrations and seed known IDs. Explain how to verify the selected environment.
5. **Run.** Separate long-lived commands from one-shot checks. Include URLs or device routing, readiness signal, first handler request, expected status and visible record.
6. **Preview.** Command, route, deterministic fixture, action to try and production isolation check.
7. **Verify.** Fast tests, integration path, build and expected results. Include any device limitations.
8. **Stop and reset.** Confirm the disposable target, stop owned processes, restore seed state and verify the result.
9. **Troubleshoot.** Match observed failure signatures to the smallest diagnostic command and safe recovery. Identify unavailable prerequisites and the next check.
