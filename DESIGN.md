# Design

Organisation after the uv docs, look after the shadcn docs. Values live in
`src/zensical_folio/theme/assets/folio/css/tokens.css`; this file says how to use them.

- Neutral greys, plus one optional accent. Without one, color is for code, focus and note icons.
- The accent goes on the primary button, link underline and hover, focus ring, the current
  item of "On this page" and the panel's switch. Nothing else.
- Each accent has a light and a dark value. `tests/test_contrast.py` keeps every accent and
  base readable.
- Density changes space, never text size. Phones keep 40px targets.
- Motion takes 120 to 200ms with `--folio-ease`, transform and opacity where possible. It
  stops with the Animations switch, or with reduced motion until the reader uses it. No
  scroll reveal, glow, gradients or 3D. One exception: the home terminal types letter by
  letter, 30ms each.
- A slideshow never moves by itself.
- Selection is a neutral fill (`--fill`). No side borders, decorative or colored.
- Lines (`--line`) separate the header and table rows; blocks are told apart by `--solid`.
- Geist for text, Geist Mono for code, both served by the site.
- Radius `--folio-radius` for blocks, `--folio-radius-s` for controls.
- Spacing from the `--folio-1` to `--folio-12` scale.
- Text and buttons stay small. Search sits on the right.
- Code scrolls, never wraps.
- Every change is checked light and dark, wide and at 375px.
- Nothing is fetched from another server.
