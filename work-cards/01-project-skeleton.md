# Work Card 01 — Project Skeleton

## Goal

Scaffold the Vite + React project, create the folder structure, and wire up App.jsx with a static header.

## Inputs

- `architecture.md` — file expectations
- `build-blueprint.md` — file and folder expectations

## Files likely touched

- `package.json` (created by Vite scaffold)
- `vite.config.js` (created by Vite scaffold)
- `index.html` (created by Vite scaffold)
- `src/main.jsx`
- `src/App.jsx`
- `src/App.css`
- `src/components/Header.jsx`
- `src/components/Header.css`

## Instructions for the coding agent

1. Run `npm create vite@latest . -- --template react` inside the project folder. If the folder is not empty, use a temp dir and move files, or scaffold with `--template react` and accept overwrites.
2. Verify the scaffold created `index.html`, `vite.config.js`, `package.json`, `src/main.jsx`, `src/App.jsx`.
3. Run `npm install`.
4. Create `src/components/` directory.
5. Create `src/components/Header.jsx` — renders an `<header>` with the app name "Rice Keeper" and a subtitle like "Your Arch Linux ricing command vault".
6. Create `src/components/Header.css` — basic styling for the header (centered, playful accent color).
7. Update `src/App.jsx` — import and render `<Header />`, remove default Vite content.
8. Update `src/App.css` — minimal reset and layout wrapper.
9. Run `npm run dev` and confirm the app shell loads with the header visible.

## What not to do

- Do not add any other components or logic yet
- Do not install any extra packages beyond Vite + React
- Do not add localStorage logic yet
- Do not style beyond the header

## Done when

- `npm run dev` starts without errors
- Browser shows "Rice Keeper" header
- Folder structure matches `architecture.md`

## Verification steps

- `npm run dev` starts successfully
- Browser opens and shows header with "Rice Keeper"
- Folder structure matches expected layout
- Design check: header follows design.md mood (playful, colorful, student-friendly)

## Localhost test before continuing

After this card, the learner should test:

- [ ] `npm run dev` starts without errors in terminal
- [ ] Browser at localhost shows the "Rice Keeper" header
- [ ] No Vite default content (React logo, counter, etc.) remains visible

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If Vite scaffold fails or project doesn't start, troubleshoot Node/npm before proceeding.

## Status

Completed

## Completed Verification

- [x] `npm run dev` starts without errors
- [x] Browser shows "Rice Keeper" header
- [x] Folder structure matches expected layout (src/components/, src/components/Header.jsx, src/components/Header.css)
- [x] No Vite default content (React logo, counter) remains