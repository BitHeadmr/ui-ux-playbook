# UI/UX Playbook

An open, practical reference for designing, evaluating, presenting, and implementing user interfaces.

This repository is organized around real design problems. Find the problem first, then discover the relevant UX principles, components, interaction patterns, accessibility checks, and implementation recipes.

## AI-ready design instructions

This repository is also designed to act as context for AI assistants.

- `AGENTS.md` — primary cross-tool design and implementation instructions.
- `CLAUDE.md` — Claude project guidance.
- `.github/copilot-instructions.md` — GitHub Copilot repository instructions.
- `.cursor/rules/ui-ux-playbook.mdc` — Cursor project rule.
- `AI-BOOTSTRAP-PROMPT.md` — portable prompt for other AI tools.
- `AI-CONTEXT-MAP.md` — which references to retrieve for each task.
- `AI-QUALITY-CHECKLIST.md` — review checklist for AI-generated interfaces.

These files do not train model weights or create permanent model memory. Compatible tools can read them as project context; for other assistants, attach the repository or paste the bootstrap prompt.

## What is included

- **UX laws and psychology:** practical explanations, caveats, examples, and related concepts.
- **Visual and Gestalt principles:** hierarchy, grouping, contrast, alignment, and composition.
- **Component catalogue:** inputs, selectors, buttons, navigation, data display, overlays, feedback, and more.
- **Product patterns:** SaaS, admin, CRM, analytics, e-commerce, onboarding, and mobile.
- **Motion and micro-interactions:** feedback, transitions, gestures, and animation choreography.
- **Implementation recipes:** HTML/CSS, React/Next.js, and React Native/Expo guidance.
- **Accessibility:** WCAG-oriented checks, keyboard behaviour, focus, semantics, and reduced motion.
- **Presentation guide:** explain design decisions with evidence and clarity.
- **Interactive playground:** a dependency-free demo at `playground/index.html`.

## Start here

1. Open [`QUICK-DECISION-GUIDE.md`](QUICK-DECISION-GUIDE.md) when you have a design problem.
2. Browse [`docs/`](docs/) for the relevant principle or component.
3. Open the live playground: [Playground](playground/index.html).
4. Use [`templates/`](templates/) when documenting a new pattern.

## Run the playground

No installation required:

```bash
# from the repository root
python3 -m http.server 8000
```

Then open http://localhost:8000/playground/

## Documentation conventions

Every topic aims to answer:
- What is it?
- When should I use it?
- When should I avoid it?
- Where does it appear in a real product?
- Which related principles matter?
- How should it behave across states and screen sizes?
- How can I implement it?
- How can I explain the decision in a design review?

The guidance is a starting point, not a substitute for usability testing. Laws and heuristics are decision aids, not universal formulas. Validate choices with users, product constraints, and accessibility requirements.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Contributions should be original, cite primary sources, distinguish evidence from convention, and include practical examples.

## License

MIT. See [LICENSE](LICENSE). Third-party names and linked resources remain the property of their respective owners.
