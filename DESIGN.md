# Design

<!-- impeccable:design-schema 1 -->

## Visual World

GithubAnalyzer uses a monochrome analysis desk: a precise, quiet interface shaped by editorial typography, fine rules and compact data presentation. The visual identity is intentionally restrained so profile data remains the primary content.

## Mode

Operate: visitors complete a task by entering a public GitHub username and scanning the resulting profile, repositories and README.

## Palette

- Background: near-black `#0b0c0e`
- Raised surface: `#111316`
- Elevated surface: `#17191d`
- Primary text: near-white `#f4f4f2`
- Muted text: `#a5a8ad`
- Fine rule: `#2a2d32`
- Strong rule: `#44484f`
- Inverse surface: `#f4f4f2`
- Inverse text: `#0b0c0e`
- Error: muted red `#d27d77`

The interface is monochrome. No saturated brand accent, gradient or neon effect is used.

## Typography

- Display and UI: IBM Plex Sans, with a system sans-serif fallback.
- Data and labels: IBM Plex Mono, with a system monospace fallback.
- Display sizes are intentionally large on the landing page but remain constrained to avoid oversized mobile text.
- Body copy uses comfortable line-height and a maximum measure of roughly 65–75 characters.
- Labels use small uppercase tracking only when they aid scanning.

## Spacing and Layout

- Use a 4px spacing rhythm.
- Keep the content width near 1184px.
- Use generous vertical separation between major regions.
- Prefer one clear primary action per viewport.
- Use fine rules and quiet surfaces instead of nested cards.
- On mobile, collapse grids to one column and keep touch targets at least 44px high.

## Components

- Header: compact, border-separated, with a restrained wordmark.
- Buttons: solid inverse primary action or outlined secondary action, with square-ish 8px corners.
- Profile banner: border-top/bottom structure, with avatar, identity, data and details organized as a compact analysis summary.
- Panels: no decorative card nesting; use a fine rule and a clear section title.
- Modal: fixed, focused search task with a quiet surface, high-contrast input and clear loading/error states.
- Mascot: remains a small expressive visual element, but uses the monochrome palette and never becomes a decorative hero.

## Motion

- Motion is subtle and functional.
- Preserve reduced-motion behavior.
- Use short opacity/transform transitions for hover and state changes.
- Loading uses a simple rotating indicator.

## Responsive Behavior

- Desktop: two-column landing preview and two-column profile/repository layout.
- Tablet: reduce gaps and maintain a clear single-column transition.
- Mobile: one column, full-width actions, wrapped profile stats and no horizontal overflow.

## Accessibility

- Maintain visible keyboard focus.
- Keep text contrast at WCAG AA.
- Preserve all existing labels, live regions and semantic structure.
- Do not rely on color alone for state.
