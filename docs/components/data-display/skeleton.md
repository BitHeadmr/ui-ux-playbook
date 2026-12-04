# Skeleton loader

## Purpose
Use when content structure is known and loading is brief enough to benefit from a placeholder.

## Choose this when
Use when content structure is known and loading is brief enough to benefit from a placeholder.

## Avoid or reconsider when
Avoid using skeletons for every delay or replacing meaningful progress for long tasks.

## Anatomy
Placeholder shapes matching content layout.

## States to design
- Default
- Hover (where a pointer exists)
- Focus-visible
- Pressed / active
- Selected / expanded (where applicable)
- Disabled
- Loading
- Error / invalid
- Success
- Read-only (where applicable)

## Behaviour and accessibility
avoid announcing decorative skeletons repeatedly

Use semantic HTML or native platform controls whenever they meet the need. Custom widgets must implement the relevant keyboard interaction, focus management, accessible name, state announcements, and pointer/touch alternatives.

## Responsive guidance
- Preserve the same task and meaning across screen sizes.
- Avoid horizontal overflow for ordinary forms and navigation.
- On narrow screens, consider a native picker or full-width selection surface where it improves usability.
- Test zoom, text scaling, touch, keyboard, and screen-reader use.

## UX principles to consider
- Fitts's Law (target acquisition)
- Hick-Hyman Law (choice complexity)
- Recognition over Recall
- Visibility of System Status
- Error Prevention
- Consistency and Standards

## Example scenario
A SaaS workspace uses this component in its account settings so an administrator can complete a task without learning a new interaction model.

## Implementation notes
### HTML
Prefer the native element when possible (`button`, `input`, `select`, `textarea`, `table`, `a`, etc.).

### React / Next.js
Use controlled state when the value affects other UI. Keep labels, validation, and submission logic explicit. Avoid making a custom widget when a native control is sufficient.

### React Native / Expo
Use platform-appropriate controls and test on actual devices. Ensure accessible labels, roles, hints, and state are provided.

## Related topics
- [Quick decision guide](../../../QUICK-DECISION-GUIDE.md)
- [Accessibility checklist](../../accessibility/README.md)
