# Work Card 02 — Static Layout

## Goal

Build the static UI shell: CommandForm placeholder, CommandList placeholder, EmptyState component. All hardcoded/no logic yet.

## Inputs

- `architecture.md` — component map
- `design.md` — layout rules, component style

## Files likely touched

- `src/App.jsx`
- `src/App.css`
- `src/components/CommandForm.jsx`
- `src/components/CommandForm.css`
- `src/components/CommandList.jsx`
- `src/components/CommandList.css`
- `src/components/CommandCard.jsx`
- `src/components/CommandCard.css`
- `src/components/EmptyState.jsx`

## Instructions for the coding agent

1. Create `CommandForm.jsx` + `CommandForm.css` — render a form with fields: name (text), command (text/monospace), description (textarea). Submit button "Save Command". All static for now (no submit handler).
2. Create `EmptyState.jsx` — centered message: "No commands saved yet. Add your first ricing command!" with a playful icon/emoji.
3. Create `CommandCard.jsx` + `CommandCard.css` — render a card with name (bold), command (monospace), description. Include placeholder Edit and Delete buttons (non-functional).
4. Create `CommandList.jsx` + `CommandList.css` — renders a container, maps over a hardcoded sample array of 2-3 command objects, renders a CommandCard for each.
5. Update `App.jsx` — render Header, CommandForm, CommandList (with sample data), and EmptyState (hidden for now). Arrange in layout order.
6. Update `App.css` — layout wrapper, spacing between sections.

## What not to do

- No state or logic yet
- No event handlers or form submission
- No localStorage
- No real data flow

## Done when

- All components render in browser
- Form shows three fields and a button
- Sample commands display as cards
- Edit/delete buttons visible but non-functional

## Verification steps

- Browser shows: header, form with 3 fields, list with 2 sample cards, each card has name/command/description
- Edit and delete buttons visible
- Design check: form, cards, empty state, and mobile stacking follow design.md

## Localhost test before continuing

After this card, the learner should test:

- [ ] Header, form, and sample command cards all visible in browser
- [ ] Form has name, command, description fields and a Save button
- [ ] Each command card shows name (bold), command (monospace), description
- [ ] Edit and Delete buttons visible on each card

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If components don't render, check imports and file names.

## Status

Completed