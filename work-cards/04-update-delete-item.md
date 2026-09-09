# Work Card 04 — Update and Delete Item

## Goal

Implement edit (pre-fill form with existing values, save updates) and delete (remove command from list) functionality.

## Inputs

- `architecture.md` — update/delete behavior, user flow
- `build-blueprint.md` — implementation rules

## Files likely touched

- `src/App.jsx`
- `src/App.css`
- `src/components/CommandForm.jsx`
- `src/components/CommandForm.css`
- `src/components/CommandCard.jsx`
- `src/components/CommandCard.css`
- `src/hooks/useCommands.js`

## Instructions for the coding agent

1. Update `useCommands.js` — `updateCommand(id, updatedFields)` finds the command by id and merges updatedFields, sets `updatedAt` to current ISO timestamp. `removeCommand(id)` filters out the command by id.
2. Update `App.jsx` — pass `removeCommand` and `updateCommand` to children. Add state for `editingId` (null by default). When editingId is set, pass the matching command to CommandForm.
3. Update `CommandForm.jsx` — accept optional `editingCommand` prop. If present, pre-fill form fields. Change submit button text to "Update Command". On submit, call `updateCommand` instead of `addCommand`. Add a Cancel button that clears edit mode.
4. Update `CommandCard.jsx` — wire Edit button to call a prop `onEdit(commandId)` that tells App to set editingId. Wire Delete button to call `onDelete(commandId)`.
5. Clicking Edit on a card pre-fills the form with that card's data. Clicking Update saves changes. Clicking Cancel returns to add mode.

## What not to do

- No localStorage yet
- No confirmation dialog for delete (direct delete is fine for v1)
- No undo

## Done when

- Click Edit on a card, form pre-fills, button says "Update Command"
- Change fields, click Update, card updates
- Click Cancel, form resets to add mode
- Click Delete, card disappears from list

## Verification steps

- Add a command, edit it, confirm changes appear
- Delete a command, confirm it's removed
- Edit an unrelated command — other commands unchanged
- Design check: edit/delete controls, update state style, and delete affordance follow design.md

## Localhost test before continuing

After this card, the learner should test:

- [ ] Add a command, click Edit — form pre-fills with that command's data
- [ ] Change the name, click Update — card shows updated name
- [ ] Click Edit on a different command — form pre-fills with that command's data
- [ ] Click Delete on a command — card disappears from list
- [ ] Click Cancel while editing — form clears, ready to add new command

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If edit or delete doesn't work, check the id matching in useCommands.

## Status

Completed