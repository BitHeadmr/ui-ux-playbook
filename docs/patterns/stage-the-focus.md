# Stage the focus

## What it is
A spotlight or emphasis guides attention to one element while surrounding content is deemphasized.

## Use it when
Use in onboarding tours or a focused multi-step walkthrough.

## Avoid or be careful when
Keep escape/skip controls, don't obscure essential controls, and don't use it for every visit.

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
