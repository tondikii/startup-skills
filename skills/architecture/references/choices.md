# From constraints to boundaries

## Screen candidates before scoring

List explicit constraints and their evidence. Turn “fast” into a named interaction, environment, load and measurable target or an open question. For each candidate mark each hard requirement supported, contradicted or unknown. Remove contradicted options. Verify consequential unknowns before commitment. Compare survivors on delivery effort, existing expertise, migration risk, testability, recurring operations, cost at plausible volume and reversibility. Avoid weighted scores that hide a failed constraint.

- **Web.** Separate public discoverability, first render, personalization and mutation needs. A static public page may tolerate regeneration. Live inventory needs freshness and authoritative revalidation on mutation even after a fresh render. Identify cache keys, personalized responses, invalidation and navigation after refresh. Check browser targets, server/client serialization and runtime support for storage drivers.
- **Mobile.** Identify required OS versions, native capabilities, keyboard and lifecycle constraints, offline expectations, background restrictions and accessibility. Compare a responsive site, shared mobile framework and native clients on decisive requirements. Verify platform APIs, plugin support, build tools and hardware access. Simulate suspension, process death, expired identity and delayed sync. Durable local drafts and a remote allocation guarantee are separate capabilities.
- **Existing system.** Trace one request through the current stack and inspect its lockfile and test setup. If the gap is a missing transaction, compare adding that boundary with replacing the store. Justify disruption with a demonstrated incompatibility, measurable bottleneck or unacceptable maintenance risk.

## Define ownership

Start with a single deployable when release, trust and consistency needs align. Give each module authority over its writes and expose narrow operations. Separate a process when lifecycle, fault isolation, scaling or privilege differs enough to justify transport failures and monitoring. Before splitting a transaction across services, name the inconsistent intermediate states, compensating action and reconciliation owner.

Model cardinality, uniqueness, retention, deletion and auditability. Distinguish identity, immutable purchase snapshots and mutable catalog values. Locate authorization at each trusted entry and repeat critical ownership checks with the write. Minimize exposed fields. For each external dependency define timeout, safe retries, fallback and which outcomes remain unknown.

## Make assumptions observable

Estimate peak requests from simultaneous users and actions per window. Check hotspots separately from average throughput. Trace expensive reads to indexes matching filter and order. Bound result size and fan-out. Validate with representative data, query plans and latency distribution under contention. Record capacity limits as hypotheses until measured.

For each risky transition, identify a safe correlation identifier, measurable failure signal, alarm or investigation threshold and recovery path. Inject clocks and provider boundaries for deterministic tests. Keep a real storage check for constraints. Verify that diagnostic events omit private data and credentials.
