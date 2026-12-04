# AI context map

Use this map to retrieve only the context needed for a task. Avoid loading the entire repository for every request.

| User request / task | Read these files first |
|---|---|
| Design a new screen | `AGENTS.md`, `QUICK-DECISION-GUIDE.md`, `docs/foundations/README.md`, relevant product pattern |
| Choose an input or selector | `docs/components/selection/README.md`, relevant component page |
| Build a form | `docs/components/inputs/README.md`, `docs/accessibility/README.md`, inline validation pattern |
| Build a SaaS dashboard | `docs/product-patterns/README.md`, data-display components, visual principles |
| Add animation | `docs/patterns/README.md`, relevant pattern, reduced-motion guide |
| Improve navigation | Navigation component docs, information scent, wayfinding, Jakob's Law |
| Review accessibility | `docs/accessibility/README.md`, component keyboard and semantics sections |
| Explain design decisions | `docs/presentation/README.md`, relevant principle |
| Build a reusable component | Component template, design systems guide, component docs |
| Create a mobile interaction | Mobile/product patterns, React Native guidance, haptics and gesture patterns |

## Retrieval behaviour for AI tools

1. Search filenames and headings for the user's task.
2. Read the smallest relevant set of references.
3. Cross-reference component, principle, accessibility, and implementation guidance.
4. If references conflict, prefer applicable platform standards and native semantics.
5. If a topic is absent, do not pretend it is documented. Propose a new entry with sources.
