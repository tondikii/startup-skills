---
name: architecture
description: Design the application architecture and integration contracts for a new app or a change across modules, data, or platform boundaries.
---

# Architecture

Read approved product criteria, existing stack and relevant UX constraints. Identify what drives the design. Consider platform capabilities, team and operational constraints, offline behavior, security and privacy needs, external dependencies, and expected load as applicable. For a new build, choose the simplest stack that satisfies those needs and explain consequential trade-offs. For maintenance, keep the existing stack unless a confirmed constraint requires change.

Use the [architecture template](../../templates/ARCHITECTURE.md) or edit existing sources. Define modules and ownership, data and state transitions, permission enforcement, failure and recovery semantics, and local run boundaries. Record decisions only where they affect implementation. Push contract details into the repo's typed schema, API definition or event spec. Link each contract to relevant product criteria.

Align shared contracts with Design, BE, FE and QA before parallel implementation. Cover inputs and outputs, errors, loading or eventual consistency behavior, permission outcomes and representative fixtures. Identify decisions still open and independent work that can proceed. Assign one owner for each shared file and define how a contract change reaches downstream owners.

Report major decisions for approval under the active mode. Hand Scaffold the shared local setup, Design the stack and interface requirements, engineers the contracts, and Planning the dependencies and required verification.
