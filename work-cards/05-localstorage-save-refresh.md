# Work Card 05 — localStorage Save and Refresh

## Goal

Persist commands to localStorage so data survives browser refresh. Load saved data on app start.

## Inputs

- `architecture.md` — storage logic, verification notes
- `build-blueprint.md` — data/storage rules

## Files likely touched

- `src/hooks/useCommands.js`

## Instructions for the coding agent

1. Update `useCommands.js`:
   - On initial load, read from localStorage key `rice-keeper-commands`. Parse JSON. If valid array, use it as initial state. If invalid or empty, start with empty array.
   - After every mutation (add, update, delete), serialize the commands array to JSON and write to localStorage under `rice-keeper-commands`.
   - Handle corrupted localStorage data gracefully (try/catch parse, fall back to empty array).
2. Add a small visual indicator in the UI (e.g. a subtle badge or text saying "Saved locally") to show data is persisted in-browser.

## What not to do

- No backend or server storage
- No sync across browsers or devices
- No export/import yet

## Done when

- Add a command, refresh browser, command is still there
- Edit a command, refresh browser, edit persists
- Delete a command, refresh browser, command is gone
- Clear localStorage via DevTools, refresh, app starts clean with empty state

## Verification steps

- Add 2 commands, refresh browser — both still present
- Edit one command, refresh — edit persists
- Delete one command, refresh — only remaining commands shown
- Open DevTools > Application > Local Storage, clear key, refresh — empty state shows
- Design check: refresh-proof visibility follows design.md (badge or note about local save)

## Localhost test before continuing

After this card, the learner should test:

- [ ] Add a command, refresh browser — command is still there
- [ ] Edit the command, refresh browser — edit persists
- [ ] Delete the command, refresh browser — command is gone
- [ ] Open DevTools, clear `rice-keeper-commands` from localStorage, refresh — empty state shows

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If data doesn't persist after refresh, check localStorage read/write logic and JSON serialization.

## Status

Completed