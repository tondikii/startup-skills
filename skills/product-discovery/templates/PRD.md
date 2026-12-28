# Product and release

- Outcome, audience and current pain. What observable change would justify the release? Include the measurement window and target only when known.
- Actors, shared permissions, platforms, operating constraints and cross-domain rules with stable IDs. Separate required limits from preferences.
- Included journeys, exclusions and external dependencies. Name the owner and fallback for unavailable dependencies.
- Index of domain sections or files and their relevant IDs. Keep shared decisions here and link to them.
- Decision log with source, scope, approval, assumptions and open questions with impact. Keep execution status in the active plan.

## Domain pattern

Use a section for a small domain. Split a larger one when independent consumers need different details.

1. Goal, actor, data required and references to global rules.
2. Rule ID, conditions, effect, invariant and exceptions. Include boundaries, units and source of authority.
3. For stateful work, capture current state → actor/event → eligibility → resulting state and observable effects. Add applicable conflicts, repeats, interruptions and recovery.
4. Acceptance ID and linked rule. Given a reproducible precondition, when an actor takes an action, then describe observable success or refusal, the lasting result and anything that must remain unchanged.
5. Domain constraints, unresolved decisions and exactly which consumers depend on them.
