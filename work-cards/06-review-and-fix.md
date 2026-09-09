# Work Card 06 — Review and Fix

## Goal

Polish styling, apply full design direction, check mobile responsiveness, and ensure accessibility basics.

## Inputs

- `design.md` — all rules, color/contrast, mobile, accessibility, anti-slop
- `build-blueprint.md` — review mirror, proof ladder steps 6-8

## Files likely touched

- `src/App.css`
- `src/components/Header.css`
- `src/components/CommandForm.css`
- `src/components/CommandList.css`
- `src/components/CommandCard.css`

## Instructions for the coding agent

1. Review all CSS files and apply the design.md rules:
   - Colorful, playful mood with bright accent color for primary actions
   - Light background, dark text, sufficient contrast
   - Rounded sans-serif font, monospace for command text
   - Cards with rounded corners, subtle shadow, hover lift
   - Delete button in distinct color (red/orange)
   - 44px minimum tap targets on all interactive elements
2. Mobile responsiveness:
   - Test at 375px width
   - Full-width cards on small screens
   - Form stacks vertically
   - No horizontal scroll
3. Accessibility:
   - Labels on all form inputs (use `<label>` elements, not just placeholders)
   - Visible focus outlines on all interactive elements
   - Buttons have accessible text or aria-labels
4. Anti-slop check:
   - No fake logos, testimonials, stats
   - No "lorem ipsum"
   - One clear primary action (add/save command)
5. Remove any sample/hardcoded data from previous cards if still present

## What not to do

- No new features (search, categories, export, etc.)
- No backend or database
- No authentication

## Done when

- App looks playful, colorful, and student-friendly per design.md
- Mobile 375px layout works, no cutoff or overflow
- All interactive elements have hover and focus states
- Form inputs have visible labels
- No console errors
- No hardcoded sample data remaining

## Verification steps

- Check design against design.md: colors, spacing, cards, buttons
- Resize browser to 375px — everything readable and tappable
- Tab through form fields — focus outlines visible
- Verify delete button is visually distinct (red/orange)
- Design check: every design.md rule is applied (color, typography, cards, mobile, accessibility, anti-slop)

## Localhost test before continuing

After this card, the learner should test:

- [ ] App looks colorful and playful at desktop width
- [ ] Resize to 375px (or use DevTools device mode) — all content fits without horizontal scroll
- [ ] Tap targets feel comfortably large on mobile width
- [ ] Tab through the page — focus outlines are visible on every interactive element
- [ ] Delete button is clearly red/orange, not the same color as other buttons
- [ ] All form inputs have visible `<label>` elements (not just placeholders)

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If styles are not applying, check CSS imports and class names.

## Status

Completed