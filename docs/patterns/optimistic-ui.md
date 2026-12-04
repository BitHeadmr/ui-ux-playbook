# Optimistic UI

## What it is
Update the interface immediately while a request is pending, then reconcile or roll back.

## Use it when
Use for low-risk, reversible actions such as liking or toggling a preference.

## Avoid or be careful when
Use carefully for payments, irreversible actions, and operations with complex server validation.

## Design checklist
- [ ] The motion/feedback communicates a meaningful state change.
- [ ] The action remains understandable without animation.
- [ ] The user can continue without waiting unnecessarily.
- [ ] Reduced-motion preferences are respected.
- [ ] Keyboard and touch interactions remain available.

## Implementation options
- CSS: transitions, keyframes, transform, opacity, clip-path, and `prefers-reduced-motion`.
- React: Motion for layout, presence, and gesture animation.
- React Native: Reanimated and Gesture Handler; Expo Haptics for tactile feedback.

## Related topics
- [Motion principles](README.md)
- [Reduced motion](../accessibility/reduced-motion.md)

## Sources
- [Apple Human Interface Guidelines: Motion](https://developer.apple.com/design/human-interface-guidelines/motion)
- [MDN: CSS animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations)
- [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
