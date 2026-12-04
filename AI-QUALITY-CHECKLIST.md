# AI UI/UX quality checklist

Use this to review AI-generated UI before accepting it.

## User and task
- [ ] The primary user and task are clear.
- [ ] The primary action is discoverable.
- [ ] Content and navigation match the user's mental model.
- [ ] No unnecessary decisions or steps were introduced.

## Components
- [ ] Each control is semantically appropriate.
- [ ] Labels and instructions are clear.
- [ ] Default, focus, disabled, error, loading, and success states are considered.
- [ ] Empty, no-results, and permission states are considered where relevant.
- [ ] Custom controls are justified rather than replacing native controls unnecessarily.

## Visual design
- [ ] Hierarchy is clear.
- [ ] Related items are grouped.
- [ ] Spacing, typography, and colour are consistent.
- [ ] Status is not communicated by colour alone.
- [ ] Content density suits the task.

## Interaction and motion
- [ ] Every important action provides feedback.
- [ ] Motion has a purpose.
- [ ] No decorative animation blocks task completion.
- [ ] Reduced-motion preferences are respected.
- [ ] Gestures have discoverable alternatives.

## Accessibility
- [ ] Keyboard access and visible focus work.
- [ ] Inputs have accessible names.
- [ ] Status changes can be announced.
- [ ] Contrast and text scaling are considered.
- [ ] Focus is managed correctly in overlays.

## Responsive and resilient behaviour
- [ ] Narrow and wide layouts are considered.
- [ ] Long text and large datasets do not break the layout.
- [ ] Loading, failure, retry, and offline cases are handled where relevant.
- [ ] Destructive and consequential actions have safe recovery/confirmation.

## Evidence
- [ ] UX laws are applied with appropriate caveats.
- [ ] No fabricated research or test results are claimed.
- [ ] Validation steps are stated honestly.
