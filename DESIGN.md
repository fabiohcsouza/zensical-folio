# Design

Organisation after the uv docs, look after the shadcn docs. Values live in
`src/zensical_folio/theme/assets/folio/css/tokens.css`; this file says how to use them.

- Neutral greys only. Color is for code, focus and note icons.
- Selection is a neutral fill (`--fill`). No side borders, decorative or colored.
- Lines (`--line`) separate the header and table rows; blocks are told apart by `--solid`.
- Geist for text, Geist Mono for code, both served by the site.
- Radius `--folio-radius` for blocks, `--folio-radius-s` for controls.
- Spacing from the `--folio-1` to `--folio-12` scale.
- Text and buttons stay small. Search sits on the right.
- Code scrolls, never wraps.
- Every change is checked light and dark, wide and at 375px.
- Nothing is fetched from another server.
