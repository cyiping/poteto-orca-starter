# Feature Map

Track every user-facing flow, keyboard shortcut, and critical DOM selector here. Update this file whenever you ship or change a feature (see `$verify`).

## User Flows

| Feature / Flow | Entry Point (Route / Command) | Expected Outcome | Verification Command / Check |
| --- | --- | --- | --- |
| Example: Create Item | `/items/new` or `Cmd/Ctrl+K` -> "New Item" | Item persists and appears in list | `npm test -- items.create` |

## Keyboard Shortcuts

| Shortcut | Scope | Action |
| --- | --- | --- |
| `Cmd/Ctrl+K` | Global | Open command palette |

## Critical DOM Selectors (For E2E & Browser Checks)

| Element | Selector / `data-testid` | Purpose |
| --- | --- | --- |
| Primary submit button | `[data-testid="submit-action"]` | Triggers form submission |
| Error banner | `[role="alert"]` | Displays actionable validation errors |
