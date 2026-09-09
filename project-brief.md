# Project Brief

## Project Identity

Rice Keeper

## One-Sentence Concept

A browser-local tool to save, browse, edit, and manage Arch Linux ricing commands with a clean, easy interface.

## Target User

Anyone interested in Arch Linux ricing — beginner to advanced.

## User Goal

Add a ricing command (name + command text), see all saved commands, edit or delete them, and have them persist after browser refresh.

## Build Shape

Browser-local tool

## Shape Confirmation

Confirmed — the main value is adding and changing one data type (ricing commands) and keeping it after refresh via localStorage.

## Version-One Success

User can add a command, see it in a list, edit it, and delete it. Data survives a browser refresh.

## Now / Later / Never

### Now

- Add a ricing command (name + command text)
- View all saved commands in a list
- Edit an existing command
- Delete a command
- Persist with browser localStorage
- Empty state when no commands saved
- Mobile-friendly layout

### Later

- Categories or tags for commands
- Search / filter
- Copy-to-clipboard button
- Export / import commands

### Never

- Login or user accounts
- Backend server or database
- Multi-user sync
- Payments

## Assumptions

- User has a modern browser with localStorage support.
- Commands are plain text, no code execution needed.
- Single-user per browser.

## Proof Target

Add a command, refresh the page, see it still there. Edit it, refresh, see the edit. Delete it, refresh, confirm it's gone.

## Trainer / Learner Notes

N/A