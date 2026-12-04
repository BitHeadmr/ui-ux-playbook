# Implementation recipes

Choose the simplest native platform capability that meets the requirement. A custom component has a long-term cost: keyboard behaviour, focus, accessibility, edge cases, testing, and maintenance.

## CSS: visible focus

```css
:focus-visible {
  outline: 3px solid var(--focus-ring, #2563eb);
  outline-offset: 2px;
}
```

## CSS: reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  .motion {
    animation: none;
    transition: none;
  }
}
```

## React: controlled input

```jsx
function ProjectNameField() {
  const [value, setValue] = React.useState("");

  return (
    <label>
      Project name
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        autoComplete="off"
      />
    </label>
  );
}
```

## React: async feedback

```jsx
function SaveButton({ onSave }) {
  const [status, setStatus] = React.useState("idle");

  async function handleSave() {
    setStatus("saving");
    try {
      await onSave();
      setStatus("saved");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div>
      <button onClick={handleSave} disabled={status === "saving"}>
        {status === "saving" ? "Saving…" : "Save"}
      </button>
      <p role="status" aria-live="polite">
        {status === "saved" ? "Changes saved." :
         status === "error" ? "Could not save. Try again." : ""}
      </p>
    </div>
  );
}
```

## Next.js
- Keep interactive state in client components.
- Prefer server rendering for static content and data that does not require client interaction.
- Do not expose secrets in client bundles.
- Provide loading, error, empty, and not-found states.
- Test keyboard navigation and responsive layouts.

## React Native / Expo
- Prefer platform controls where appropriate.
- Use Reanimated for advanced motion and Gesture Handler for gestures when needed.
- Use Expo Haptics as supplemental feedback, never as the only feedback.
- Test on actual devices and with platform accessibility settings.
