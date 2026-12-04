# Design foundations

## Spacing
Use a consistent spacing scale and apply it by relationship, not habit. Common systems use a base increment (for example 4px or 8px), but the exact scale should fit the product.

## Typography
Define roles rather than styling every text node independently:
- Display
- Page title
- Section heading
- Body
- Supporting text
- Label
- Caption
- Numeric / tabular data

Check line length, line height, font fallback, localization, and text scaling.

## Colour
Define semantic tokens rather than scattering raw hex values:
- `background`, `surface`, `surface-muted`
- `text`, `text-muted`, `border`
- `primary`, `success`, `warning`, `danger`, `info`
- interactive states: hover, active, focus, disabled

Never communicate status by colour alone.

## Elevation and depth
Use borders, surface contrast, and shadows intentionally. Excessive shadows create visual noise and can reduce clarity.

## Layout
Use a grid and consistent content widths. Let content determine breakpoints where possible. Use container queries when component layout depends on its parent.

## Design tokens
Store reusable values for colour, spacing, typography, radii, shadows, and motion. Name tokens by semantic role, not by appearance alone.
