# Presenting design decisions

A strong design explanation connects a user problem to a design choice and evidence. Avoid name-dropping laws without explaining the actual relationship.

## Six-part explanation

1. **Problem:** What user task or friction did you observe?
2. **Evidence:** What research, analytics, support feedback, or usability test supports it?
3. **Principle:** Which heuristic or model helps reason about the issue?
4. **Decision:** What did you change and why?
5. **Trade-off:** What did you choose not to do?
6. **Validation:** How will you know the change worked?

## Example: primary action

"We observed that users missed the primary save action on narrow screens. We increased the effective target area and positioned it consistently near the form actions. This is consistent with Fitts's Law, which models target acquisition in relation to target size and distance. We will validate the change by measuring task completion, mis-taps, and time on task."

## Example: selector choice

"We used a searchable combobox because the option set is large and users often know the value they want. A static dropdown would require more scanning. We included keyboard navigation, async loading, and a clear empty state."

## Example: motion

"We used a short transition to preserve continuity between the card and its detail view. The motion communicates the relationship between the two contexts; it is not decorative. Reduced-motion preferences are respected."

## Design review questions
- What user problem does this solve?
- What evidence supports the decision?
- What alternatives were considered?
- What happens on keyboard, touch, and screen reader?
- What happens when data is empty, slow, invalid, or unavailable?
- How does this behave at narrow widths and high zoom?
- What metric or usability outcome will validate it?
