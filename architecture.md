# Architecture

## Build Shape

Browser-local tool

## Stack Decision

- **Vite** — fast dev server and build tool
- **React** — UI library
- **Plain CSS** — no framework dependency
- **localStorage** — client-side persistence

## Structure Overview

Single-page app (SPA) with one view:
- Header with app title
- Form to add/edit a command
- List of saved commands with edit/delete actions
- Empty state when no commands exist

## Component Map

- `App` — root, manages state and localStorage sync
- `Header` — app title and tagline
- `CommandForm` — add/edit form (name, command text, description)
- `CommandList` — renders all saved commands
- `CommandCard` — single command display with edit/delete buttons
- `EmptyState` — shown when list is empty
- `EditModal` (or inline edit) — edit form overlay or section

## Data / State Model

Each command item:

```ts
{
  id: string,       // crypto.randomUUID()
  name: string,
  command: string,  // the terminal command text
  description: string,
  createdAt: string, // ISO timestamp
  updatedAt: string  // ISO timestamp
}
```

State: an array of command items held in React state, synced to localStorage on every mutation.

## Storage Logic

- **localStorage key:** `rice-keeper-commands`
- On load: read from localStorage, parse JSON, set state
- On add/edit/delete: update state, serialize to localStorage
- JSON stringify/parse for storage

## User Flow

1. User opens page → empty state or saved list loads
2. Clicks "Add Command" → form appears
3. Fills in name, command text, description → saves → appears in list
4. Clicks edit on a card → form pre-filled → saves → list updates
5. Clicks delete on a card → confirm? → removed from list and storage
6. Refreshes page → data persists

## File Expectations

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
│       └── useCommands.js   // localStorage read/write logic
```

## Constraints

- No backend, database, or authentication
- No external API calls
- Single browser, single user
- localStorage limit (~5MB) is sufficient for this use case

## Technical Non-Goals

- Server-side rendering
- Routing / multiple pages
- User accounts or auth
- Search or filtering (deferred to Later)

## Verification Notes

- Add a command → refresh → command remains
- Edit a command → refresh → edit persists
- Delete a command → refresh → command is gone
- Mobile layout works (responsive CSS)