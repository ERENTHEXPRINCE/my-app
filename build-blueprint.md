# Build Blueprint

## Source Files

- `project-brief.md`
- `architecture.md`
- `design.md`

## Project Identity

Rice Keeper — a browser-local tool to save, browse, edit, and delete Arch Linux ricing commands.

## Build Shape

Browser-local tool

## Version-One Promise

A user can add a ricing command (name + command text + description), see it in a list, edit it, delete it, and have all data survive a browser refresh.

## Scope Lock

### Now

- Add a command with name, command text, description
- View all commands in a list
- Edit a command
- Delete a command
- Persist with localStorage
- Empty state
- Mobile-friendly layout

### Later

- Categories/tags
- Search/filter
- Copy-to-clipboard
- Export/import

### Never

- Login, accounts, backend, database, multi-user, payments

## Architecture Summary

- **Stack:** Vite + React + plain CSS + localStorage
- **Structure:** Single-page app, one view
- **State:** Array of command objects in React state, synced to localStorage on every mutation
- **localStorage key:** `rice-keeper-commands`
- **Components:** App, Header, CommandForm, CommandList, CommandCard, EmptyState

## Data / State / Storage Rules

Each command item:

```ts
{
  id: string,
  name: string,
  command: string,
  description: string,
  createdAt: string,
  updatedAt: string
}
```

- On load: parse localStorage into state
- On add/edit/delete: update state, serialize to localStorage
- Never store outside localStorage
- Never send data to a server

## Design Direction Summary

- **Inspiration:** playful student dashboard (fallback)
- **Borrow:** colorful cards, interactive hover states, scannable list, friendly feel
- **Do not copy:** no brand identity, logos, testimonials, or content from any existing site
- **Visual mood:** playful, student-friendly, colorful
- **Typography:** rounded sans-serif, monospace for commands
- **Mobile:** full-width cards, stacked form, 44px tap targets

## Implementation Rules

- Build as a single HTML page served by Vite dev server
- All state in React, persisted to localStorage
- Plain CSS only (no Tailwind or CSS framework)
- No routing library — single view
- No external dependencies beyond React and ReactDOM
- Form validation: name and command text required, description optional
- Edit mode: pre-fill the form with existing values
- Delete: no confirmation dialog in v1 (direct delete with visual feedback)
- IDs generated via crypto.randomUUID()

## File and Folder Expectations

```
rice-keeper/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── CommandForm.jsx
│   │   ├── CommandForm.css
│   │   ├── CommandList.jsx
│   │   ├── CommandList.css
│   │   ├── CommandCard.jsx
│   │   ├── CommandCard.css
│   │   └── EmptyState.jsx
│   └── hooks/
│       └── useCommands.js
```

## Work Card Plan

1. **Work Card 01** — Scaffold project (Vite + React), create folder structure, wire up App with static content
2. **Work Card 02** — Implement useCommands hook (localStorage read/write)
3. **Work Card 03** — Build CommandForm (add mode)
4. **Work Card 04** — Build CommandList, CommandCard, EmptyState
5. **Work Card 05** — Implement edit and delete functionality
6. **Work Card 06** — Style everything per design.md (colors, cards, responsive, interactive states)
7. **Work Card 07** — Final polish, mobile check, refresh-persistence proof

## Review Mirror

After build, verify:
- Add a command, refresh, it persists
- Edit a command, refresh, edit persists
- Delete a command, refresh, gone
- Empty state shows when no commands
- Mobile layout works on 375px width
- All interactive elements have hover/focus states
- No console errors

## Proof Ladder

1. `npm run dev` starts without errors
2. App renders in browser
3. Add a command, it appears in the list
4. Refresh browser, command is still there
5. Edit command, refresh, edit persists
6. Delete command, refresh, gone
7. Empty state shows when list is empty
8. Mobile width test passes

## 60-Second Explanation Template

"Rice Keeper is a browser-local tool for Arch Linux ricing enthusiasts. You add commands you discover or use frequently, and they stay saved in your browser. You can edit or delete them anytime. No accounts, no backend — it's all local."

## Guardrails for the Coding Agent

- read `build-status.md`, `build-blueprint.md`, and the current work card before editing
- implement only the current work card
- do not jump ahead
- stop after verification
- update `build-status.md` after each work card
- do not add backend/auth/database/API unless the blueprint explicitly allows it
- do not add secrets or keys to code
- do not invent claims, testimonials, logos, or real numbers
- apply the guardrails for the confirmed build shape
- if a legacy file uses `Build Mode`, treat it as `Build Shape` without stopping