# Design Direction

## Design Inspiration URL

Fallback: playful student dashboard style

## What We Borrow

- Colorful, approachable card layout
- Interactive feel (hover states, button feedback)
- Clean, scannable list of items

## What We Do Not Copy

- No fake logos, testimonials, or stats
- No brand identity or content from any existing site
- No "lorem ipsum" in final proof

## Visual Mood

Playful, student-friendly, colorful. Feels active and approachable — not serious or corporate.

## Layout Rules

- Single column on mobile, wider card grid on desktop
- Form sits at top or as a toggleable section
- Command list below the form
- Header with app name, minimal chrome

## Color / Contrast Rules

- Bright accent color for primary actions (add/save buttons)
- Light background, dark text for readability
- Cards have subtle background or border to separate items
- Hover states on cards and buttons for interactivity
- Delete action uses a distinct color (e.g. red/orange)
- Meet WCAG AA contrast minimums

## Typography Feel

- Rounded, friendly sans-serif (e.g. system-ui, Inter, Nunito)
- Readable body size (16px base)
- Bold headings for command names, monospace or code-styled command text

## Component Style

- **Header:** app name in bold, playful accent color
- **CommandForm:** clean card background, rounded inputs, colorful submit button
- **CommandCard:** bordered card with rounded corners, subtle shadow, hover lift
- **Edit button:** icon or text, matches accent
- **Delete button:** icon or text, red/orange tone
- **EmptyState:** centered message with playful illustration or emoji

## Mobile Rules

- Full-width cards on small screens
- Form stacks vertically
- Buttons are large enough to tap easily (min 44px tap target)
- No horizontal scroll

## Accessibility Basics

- Labels on all form inputs
- Focus outlines visible
- Buttons have accessible text or aria-labels
- Color not the only indicator (delete uses text/icon + color)

## Anti-Slop Rules

- No fake logos
- No fake testimonials
- No fake stats unless clearly marked sample
- No "lorem ipsum" in final proof
- One clear primary action (add a command)
- Readable on phone width

## Design Verification Checklist

- [ ] Form visible and usable on 375px width
- [ ] Cards tap-friendly (44px targets)
- [ ] All interactive elements have hover/focus states
- [ ] Colors pass contrast check
- [ ] Empty state is friendly and clear
- [ ] Delete action is unmistakable (color + text/icon)
- [ ] Data persists after refresh (visible note or proof badge)