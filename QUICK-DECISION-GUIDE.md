# Quick decision guide

Start with the problem you observe. A principle is useful only when it helps explain or improve a real user task.

| If users… | Consider… | Also inspect… |
|---|---|---|
| Miss or struggle to tap an action | Fitts's Law; target-size guidance | Placement, spacing, reachability, touch input |
| Face too many choices | Hick-Hyman Law; progressive disclosure | Grouping, defaults, search, decision complexity |
| Cannot tell what is interactive | Affordances and signifiers | Contrast, cursor, labels, focus styles |
| Do not know whether an action worked | Feedback; visibility of system status | Loading, success, error, latency |
| Cannot find a feature | Information scent; recognition over recall | Labels, navigation, search, IA |
| Lose their place in a workflow | Wayfinding; visibility of system status | Breadcrumbs, stepper, active navigation |
| Make repeated form errors | Error prevention; constraints | Labels, input format, inline validation |
| Need to compare a few exclusive choices | Radio group or segmented control | Option count, labels, consequence of choice |
| Need to search a large option set | Combobox/autocomplete | Async loading, empty state, keyboard support |
| Need to enable/disable a setting | Switch | Immediate effect, clear on/off label |
| Need to choose multiple values | Checkbox group or multi-select | Selected count, bulk actions |
| Cannot understand a dashboard | Visual hierarchy; Gestalt grouping | Information density, chart labels, progressive disclosure |
| Find a screen visually crowded | Chunking; proximity; whitespace | Content priority, responsive layout |
| Find transitions disorienting | Continuity; shared-element transition | Origin/destination, reduced motion |
| Find motion distracting | Purposeful motion; motion reduction | Frequency, duration, vestibular triggers |
| Wait without knowing what is happening | System-status feedback | Skeleton, progress, optimistic UI |
| Need to undo a risky action | User control and freedom | Undo, confirmation, recovery |
| Cannot use the interface by keyboard | WCAG keyboard and focus criteria | Focus order, visible focus, traps |
| Cannot distinguish status by color | Redundant encoding | Text labels, icons, patterns |
| Need to understand a complex workflow | Progressive disclosure; task analysis | Stepper, autosave, save-and-exit |

## Fast selector decision tree

- **Free-form answer?** Use a text input, textarea, number, date, or specialized input.
- **One choice from a short list, all options worth seeing?** Use radio buttons.
- **One choice from a compact set of modes/views?** Consider a segmented control.
- **One choice from a longer predefined list?** Use a select.
- **One choice from a large searchable list?** Use a combobox/autocomplete.
- **Several choices?** Use checkboxes or a multi-select.
- **Boolean setting?** Use a switch when the setting takes effect immediately; use a checkbox when it is part of a form submission.
- **A command among many actions?** Use a command palette or menu, not a giant selector.

## Before choosing a pattern

1. Identify the user's goal.
2. Estimate the size and variability of the option set.
3. Decide whether one or multiple values are allowed.
4. Consider keyboard, touch, screen-reader, and mobile behaviour.
5. Consider consequences: immediate setting vs staged form submission.
6. Test the pattern with representative users.
