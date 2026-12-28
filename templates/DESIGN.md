# Application design handoff

Owner — Design Engineer. Consumers — FE, BE for contract alignment, and QA.

## Direction and review

Link the approved direction or existing design system, visual references when used, token source, preview commands and rendered states. Record decisions and outstanding feedback. Link shared components at their source paths.

## User flows and affected screens

| Flow | Product criteria | Path and actions | Relevant states and outcomes | Components or preview |
| --- | --- | --- | --- | --- |
| Book a slot | Link to booking criteria | Availability → select → confirm | Loading, conflict recovery, confirmation | Link to route and shared UI |

Define responsive behavior, accessibility expectations and screen-specific details in the smallest place FE can use. Link component props or contract sources for field names and errors. Record fixture and service boundaries so QA can reproduce each state. Add screen inventory only when the flow table cannot communicate coverage clearly.
