# Work Card 03 — Add Item

## Goal

Implement the add command form with validation, and display newly added commands in the list. No persistence yet.

## Inputs

- `architecture.md` — data model, user flow
- `build-blueprint.md` — data rules, form validation

## Files likely touched

- `src/App.jsx`
- `src/App.css`
- `src/components/CommandForm.jsx`
- `src/components/CommandForm.css`
- `src/components/CommandList.jsx`
- `src/components/EmptyState.jsx`

## Instructions for the coding agent

1. Create `src/hooks/useCommands.js` — a custom hook that manages an array of commands in React state. Initialize with an empty array. Expose: `commands`, `addCommand`, `removeCommand`, `updateCommand`. For now, `addCommand` pushes a new command object with `id` (crypto.randomUUID()), `name`, `command`, `description`, `createdAt` (ISO), `updatedAt` (ISO).
2. Update `App.jsx` — use `useCommands` hook, pass `commands` and `addCommand` to children.
3. Update `CommandForm.jsx` — wire up controlled inputs for name, command, description. On submit: validate name and command are non-empty, call `addCommand`, clear form.
4. Update `CommandList.jsx` — remove hardcoded sample data, receive `commands` prop, render EmptyState when array is empty.
5. Update `EmptyState.jsx` — ensure it displays when `commands.length === 0`.
6. After adding a command, the list should update immediately.

## What not to do

- No localStorage yet
- No edit or delete functionality yet (stubs OK)
- No confirmation dialogs

## Done when

- Type in form fields, click Save, command appears in list
- Form clears after save
- EmptyState shows when no commands exist
- EmptyState hides when commands exist

## Verification steps

- Add 2 commands with different names/commands — both appear in list
- Submit with empty name — nothing added (validation)
- Submit with empty command — nothing added (validation)
- Design check: form feedback, card appearance, and empty state follow design.md

## Localhost test before continuing

After this card, the learner should test:

- [ ] Type a command name + command text + description, click Save — card appears in list
- [ ] Form fields clear after saving
- [ ] Try saving with empty name — nothing happens (validation)
- [ ] Try saving with empty command — nothing happens (validation)
- [ ] Delete all commands, refresh page (commands return to empty since no localStorage yet)

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If form submission doesn't update the list, check state management in useCommands.

## Status

Completed