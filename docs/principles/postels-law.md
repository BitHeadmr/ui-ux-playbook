# Postel's Law

**Category:** Robustness principle

## In plain language
The traditional formulation suggests being conservative in what you send and liberal in what you accept; apply cautiously in modern systems.

## Use it when
Use for resilient input parsing and predictable output formats, while validating safely.

## Be careful
Do not accept ambiguous, unsafe, or malformed input without validation.

## Example
A phone field accepts common formatting but normalizes and validates the value.

## Related concepts
Input validation; error prevention

## How to apply
1. Identify the user's task and the friction.
2. State the hypothesis this principle suggests.
3. Change one or two relevant design variables.
4. Test task success, time, errors, and user confidence.
5. Keep the change only if evidence supports it.

## Presentation wording
"We used Postel's Law as a design lens because it helps us reason about the user's task. We applied it by addressing the specific friction described above, then validated the result through usability checks."

## Sources
- [Laws of UX](https://lawsofux.com/) — accessible overview of psychology-informed design principles.
- [Nielsen Norman Group](https://www.nngroup.com/articles/) — usability research and heuristics.
