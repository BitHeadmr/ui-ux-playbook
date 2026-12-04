# Accessibility and usability checklist

Use this as a practical review aid. It is not a substitute for a full WCAG conformance audit.

## Semantics and structure
- [ ] Use semantic landmarks, headings, lists, buttons, links, and form controls.
- [ ] Every input has a programmatic label.
- [ ] Images have appropriate text alternatives or are marked decorative.
- [ ] Tables use proper header relationships.
- [ ] Status messages are programmatically available.

## Keyboard
- [ ] All functionality is keyboard operable.
- [ ] Focus order follows the logical task sequence.
- [ ] Focus is visible and not hidden by sticky UI.
- [ ] No keyboard trap exists.
- [ ] Dialogs manage focus and return it to the trigger when closed.

## Visual
- [ ] Text contrast meets applicable WCAG requirements.
- [ ] UI component and graphical-object contrast is checked.
- [ ] Colour is not the only way meaning is conveyed.
- [ ] Text can resize and content reflows.
- [ ] Hover/focus content is dismissible, hoverable, and persistent where required.

## Forms
- [ ] Labels and instructions are available.
- [ ] Errors identify the field and explain how to fix it.
- [ ] Important submissions can be reviewed, corrected, or confirmed.
- [ ] Authentication does not impose unnecessary cognitive barriers.

## Motion and input
- [ ] Respect reduced-motion preferences.
- [ ] Avoid flashing content that may trigger seizures.
- [ ] Dragging has a single-pointer alternative where required.
- [ ] Touch targets meet WCAG 2.2 requirements or an applicable exception.
- [ ] Gestures are not the only way to perform an action.

## Testing
- [ ] Keyboard-only pass
- [ ] Screen-reader spot check
- [ ] 200% zoom and narrow viewport
- [ ] Reduced-motion setting
- [ ] Automated checks plus manual review
- [ ] Real users with varied access needs where possible

## Sources
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [Understanding WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/)
- [W3C WAI tutorials](https://www.w3.org/WAI/tutorials/)
