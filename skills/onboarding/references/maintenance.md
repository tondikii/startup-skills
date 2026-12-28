# Maintenance probes

## Protect a dirty workspace

Use read-only Git checks first. Record branch and HEAD, then inspect git status --short, git diff --cached and git diff for the affected paths. Identify untracked additions and ignored local configuration without reading secret values. Distinguish index content from working content. If useful, compare the staged blob ID with git rev-parse :path/to/file and the workspace file with git hash-object path/to/file. An untracked file has no staged blob.

If a user modified the footer in the same file as a price formatter, edit only the formatter against current content. Avoid whole-file formatting and automatic imports that rewrite unrelated hunks. Compare the final working diff with the baseline and verify the original footer content and staged blob remain intact. If changes overlap semantically, preserve both intentions or ask about the conflict. If a separate commit is authorized, isolate owned changes and inspect the exact proposed commit. Leave changes uncommitted if isolation would include user work.

## Establish what must survive

For a refactor, characterize the public entry with representative good and bad inputs. Capture return type, error semantics, order, side effects and timing guarantees callers depend on. Compare old and new outcomes using the same synthetic seed. Exercise at least one real caller. Keep a suspected defect separate from the preservation baseline unless correcting it is in scope.

For a feature, map criterion → actor and permission → entry → contract → durable state → consumer → test. Check omissions such as exports, notifications, older clients, retries and scheduled actions. Update canonical decisions that actually change.

Example: a reschedule article allows same-day moves but the implementation denies them. Check effective dates, venue, actor, purchase cohort and approved rules. Ask the owner which rule applies if unresolved. Continue independent characterization and occupied-target tests when the original reservation must be protected. After confirmation, check a valid move, exact cutoff, unauthorized actor and lost target. Re-read both records after failure. A temporary disappearance during a failed move is material if visible to other buyers.

## Recover from change

For schema evolution, rehearse on disposable copies of representative older shapes. Test interrupted backfill, retry, compatibility with previous readers and recovery from a bad conversion. Compare counts, identities, totals and relationships, including rejected rows. Stop rollout on unexplained loss. Do not rehearse on user data.

On a host switch a previous Done row may cite a passing mock check. If the real recovery test fails, record the exact failing assertion, revision and environment, reopen the affected row, and block only dependent acceptance. If the environment is unavailable, mark required evidence BLOCKED and continue the next verified independent slice. After repair rerun the original failure and its affected callers before restoring Done.
