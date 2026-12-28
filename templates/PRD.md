# Product requirements

Owner — Product Manager. Consumers — Principal Engineer, Design Engineer and QA.
Record approval, scope, and the date or decision link when confirmed.

## Product baseline

- Goal and observable success
- Actors, platform and access rules that apply across domains
- In-scope outcomes, explicit exclusions, shared constraints
- Domain index and unresolved product decisions with affected scope

## Domain file pattern

Create one file per meaningful domain under the project's product documentation. Add a short summary and links to global decisions. Keep feature-level splits for domains that outgrow a single file.

| Criterion | Given | When | Observable outcome |
| --- | --- | --- | --- |
| BOOK-01 | An available slot and a permitted member | Member reserves the slot | A confirmation identifies the slot and it becomes unavailable |
| BOOK-02 | A slot another member just booked | Member attempts to reserve it | The member receives an unavailable result and can return to availability |

Add domain state and transition rules, permissions, dependencies, and edge cases when they affect implementation or acceptance. Link confirmed decisions. Carry unresolved policy as a question with impacted criteria. Use examples as patterns for the actual requirements.
