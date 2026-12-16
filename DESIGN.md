# Hectic Multiverse: design system

The look comes from the owner's own videos and comic: black ink, Hectic purple, gold, white lettering with a black outline and a hard drop shadow, halftone dots and "LVL" labels. Keep it a comic/Roblox franchise, never a SaaS page.

## Colour
| Token | Value | Use |
|---|---|---|
| `--ink` | #0d0a14 | page ground |
| `--ink-2` / `--ink-3` | #16101f / #221833 | alternate sections, panels |
| `--purple` | #581caa | brand slabs, character grounds (flat, never a glowing gradient) |
| `--gold` | #ffd700 | the one action colour: primary buttons, LVL labels, active states |
| `--text` / `--muted` | #f4f1fa / #b9b0c9 | body text (muted is 8.6:1 on ink) |

Rules: purple is laid flat as a slab or panel ground. No radial or glowing purple/blue gradients. Gold marks what to press.

## Type
- **Bangers** (`--f-display`): h1, h2, big numbers. Always with `.outline` (white, 2px black stroke, 4px hard shadow).
- **Lilita One** (`--f-label`): h3, nav, buttons, labels, meta.
- System sans (`--f-body`): reading text, 17px, max 60ch.

## Shape
- Comic panels: 2–4px black borders, hard offset shadows (no blur). These are intentional; the Impeccable "hard-offset-shadow" note is waived for this brand.
- Radius: 8px buttons and inputs, 14px panels. No pill shapes except round icon buttons.
- Sections vary in composition: full-bleed hero, chapter strip, featured player with an up-next list, character select, editorial timeline, journal. Never three equal cards in a row by default.

## Motion (Emil Kowalski rules)
- Transform and opacity only; `--ease-out` cubic-bezier(.23,1,.32,1).
- Hero enters once on load (logo slam, art settles). Section reveals are not used.
- Hover: cards lift 2px, images zoom 1.03 inside their frame, gated by `(hover: hover) and (pointer: fine)`.
- Buttons step on hover and press on click (120ms).
- Reader page turn: 180ms slide and fade; opacity only under reduced motion.
- `prefers-reduced-motion: reduce` swaps movement for a short fade and stops looping motion.

## Components (all in `assets/css/site.css`, rendered by `assets/js/site.js`)
`.btn--primary|secondary|ghost`, `.outline`, `.card` (library pages only), and the homepage pieces, each a different composition:
- `.adv` + `.latest` + `.strip`: latest chapter as a big panel, released chapters as a numbered strip (scroll-snap on mobile).
- `.watch`: one featured video plus an "up next" list (streaming layout, not a card grid).
- `.select`: character-select stage on the character's own `accent`, roster buttons with `aria-pressed`.
- `.status-list`: Live / In development labels for Games.
- `.timeline`: editorial release list. Shows a date only when content.js has a valid one; otherwise the status text. No countdowns.
- `.journal`: lead story with image plus three text items.
- `.follow`: big-type social list on Community.
- `.reader` with `.reader__fs` (full screen) and saved progress (`localStorage` key `hectic.progress`).
`.lvl` eyebrows were removed from all pages; LVL now appears only inside the owner's own artwork.
