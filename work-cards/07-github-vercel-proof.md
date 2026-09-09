# Work Card 07 — GitHub and Vercel Proof

## Goal

Push the project to GitHub and deploy to Vercel with a working live URL.

## Inputs

- `START_HERE.md` — publishing guidance
- `build-blueprint.md` — proof ladder

## Files likely touched

- `.gitignore`
- `README.md` (optional, if you want a short description)

## Instructions for the coding agent

1. Initialize Git in the project folder: `git init`
2. Create `.gitignore` if Vite didn't already (should include `node_modules`, `dist`, `.env`).
3. Stage all files: `git add .`
4. Commit: `git commit -m "Initial commit: Rice Keeper - browser-local ricing command tool"`
5. Create a new repository on GitHub (via CLI `gh repo create` or browser). Do not add README, .gitignore, or license (already local).
6. Add remote: `git remote add origin <url>`
7. Push: `git push -u origin main` (or `master` depending on default).
8. Go to Vercel.com, import the GitHub repo, deploy. Use default settings (framework: Vite).
9. After deploy, visit the live URL. Confirm the app works exactly like localhost.
10. Paste the live Vercel URL in `build-status.md`.

## What not to do

- Do not commit secrets, API keys, or .env files
- Do not deploy before verifying locally
- Do not add a custom domain unless you have one

## Done when

- GitHub repo has the code pushed
- Vercel deployment is live
- Live URL works: add, edit, delete commands, refresh persistence

## Verification steps

- `git status` shows clean working tree
- GitHub repo has all files (not just README)
- Vercel deploy succeeds with no build errors
- Live URL: add a command, refresh browser, command persists
- Live URL: edit a command, refresh, edit persists
- Live URL: delete a command, refresh, gone
- Live URL: mobile width test passes
- Design check: deployed version matches design.md (visual mood, layout, mobile behavior preserved)

## Localhost test before continuing

After this card, the learner should test:

- [ ] GitHub repo shows all project files
- [ ] Vercel deployment status shows "Ready"
- [ ] Visit the live Vercel URL — app loads
- [ ] Add a command on the live site, refresh — command persists
- [ ] Edit, refresh, delete, refresh — all work on live site

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If Vercel build fails, check for missing dependencies or build command settings. If Git push fails, check GitHub authentication and remote URL.

## Status

Not started