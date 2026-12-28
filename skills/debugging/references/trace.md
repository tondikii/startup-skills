# Diagnostic probes

## Locate the first disagreement

Collect a short trace of expected versus observed values at adjacent boundaries for one synthetic identity. Include revision, fixture ID and ordering. Avoid logging tokens, bodies with personal data or payment credentials. Remove temporary instrumentation afterward.

| Observation | Discriminating probe |
|---|---|
| UI shows the wrong row | Compare rendered row ID, handler argument, selected state, request body and persisted ID. Reverse row order to expose index-based identity. |
| An edit disappears after refresh | Compare mutation response, committed row, subsequent read and cache key. Repeat with a fresh session for the same actor. A stale view and a failed write require different repairs. |
| API and client disagree | Compare the actual wire shape and units with the approved schema, generated client version, fixture and parser. Detect omitted, null and empty separately. |
| Only CI fails | Reproduce using its locked versions, locale, time zone, build mode, storage engine and permissions. Compare installed runtime and configuration presence without revealing values. |
| A user is denied | Check role, ownership, tenant and session lifetime using synthetic accounts. Compare with policy before changing a guard. |
| Provider times out | Trace whether the request left the adapter, whether acceptance is known and whether the result was recorded. Reconcile by original identity before any retry that could duplicate an effect. |

Classify the causal layer: implementation, test oracle or setup, environment, configuration, contract, policy or external dependency. Intermittence describes reproducibility and can affect any layer. A test timing out on a renamed selector while the correct action remains accessible differs from an inaccessible control. Verify what a user can actually do.

## Intermittent failures

Capture first-failure output before retries. Compare isolated versus ordered suites, fresh versus reused storage and single versus concurrent workers. Pin clock and random seed when relevant. Force request ordering with a barrier or controlled response release. Replace arbitrary waits with observed state transitions. For example, delay an old query until the new one completes and check which result wins. A sleep can hide the race while increasing runtime.

After repair replay the known failing ordering and the opposite ordering. Repeat under the original environment. Record attempts and failures. If only a retry passed, keep the flaky status. Without a reproducible trigger or convincing causal trace, report residual uncertainty.

## When an experiment fails

If a proposed cache invalidation does not help, check whether the fresh response is already wrong. Inspect storage before adding more cache changes. If persistence is correct but the handler reads from another tenant or stale replica, move the investigation there. Undo only your failed experimental hunks. For a broad regression narrow by revision in a disposable checkout with the same reproducible check. Keep the user's tree untouched.
