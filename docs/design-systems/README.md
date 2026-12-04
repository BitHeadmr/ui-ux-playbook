# Design systems

A design system combines principles, tokens, components, patterns, guidance, and governance.

## Minimum architecture

1. Foundations: colour, typography, spacing, grids, elevation, motion.
2. Tokens: semantic names mapped to values.
3. Components: APIs, variants, sizes, states.
4. Patterns: repeatable workflows built from components.
5. Documentation: when to use, when not to use, accessibility, examples.
6. Governance: ownership, versioning, deprecation, contribution process.

## Component API checklist

- Are variant names semantic (`primary`, `secondary`, `danger`)?
- Are size options limited and consistent?
- Are disabled and loading states defined?
- Is the accessible name clear?
- Can consumers compose content without escaping the API?
- Are defaults safe?
- Are breaking changes documented?

## Avoid
- Too many one-off variants.
- Raw colour values in every component.
- Styling based on DOM structure that consumers cannot control.
- Custom controls when native controls are more usable.
