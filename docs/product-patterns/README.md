# Product and SaaS patterns

## SaaS dashboard
- Establish page-level hierarchy: title, context, primary action.
- Provide meaningful date ranges and filter state.
- Distinguish no data, no results, loading, error, and permission denied.
- Give metrics a unit, timeframe, and definition.
- Let users drill from summary to source records.

## Data-heavy admin
- Search and filters should be discoverable and persistent where useful.
- Tables need sorting, selection, pagination/virtualization, and bulk-action feedback.
- Destructive actions need clear scope and recovery strategy.
- Permissions should be explicit and understandable.

## Billing and subscription
- Make price, currency, billing interval, tax, renewal, and cancellation terms clear.
- Confirm consequential changes.
- Provide invoice history and payment failure recovery.
- Never use ambiguous labels for irreversible financial actions.

## Onboarding
- Ask only for information needed at that stage.
- Explain why sensitive or optional data is requested.
- Allow save-and-resume when the workflow is long.
- Show honest progress and a clear skip path where possible.

## E-commerce
- Keep price, availability, delivery, variants, and return information discoverable.
- Provide immediate cart feedback.
- Preserve cart state and recover from stock changes.
- Avoid surprise fees late in checkout.

## CRM and project management
- Make status and ownership visible.
- Support filtering and saved views.
- Use drag-and-drop only with keyboard and non-drag alternatives.
- Provide audit history for consequential changes.

## Mobile
- Respect platform conventions and safe areas.
- Keep primary actions reachable.
- Use gestures as enhancements, not the only route.
- Consider native pickers and platform accessibility APIs.
