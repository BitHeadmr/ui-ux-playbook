# Reduced motion

Motion should communicate, not obstruct. Some users prefer or need less animation.

## Web CSS

```css
.panel {
  transition: transform 180ms ease, opacity 180ms ease;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Treat this broad reset as a starting point only. For production, selectively remove nonessential movement while preserving state changes and essential feedback.

## React Native

Read the platform's reduced-motion preference and adapt nonessential animations. Keep status changes understandable without motion.

## Checklist

- [ ] No essential information is conveyed only through movement.
- [ ] Large panning, zooming, and parallax are reduced or removed.
- [ ] Users are not forced to wait for decorative animation.
- [ ] A reduced-motion path preserves the same functionality.

## Source
- [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
- [Apple HIG: Motion](https://developer.apple.com/design/human-interface-guidelines/motion)
