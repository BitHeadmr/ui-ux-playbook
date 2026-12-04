# Crossfade with blur

## What it is
One state fades out while another fades in; a restrained blur can soften the transition.

## Use it when
Use when replacing one icon or visual state with another, such as loading to success.

## Avoid or be careful when
Avoid heavy blur, long transitions, or motion that delays task completion.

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
