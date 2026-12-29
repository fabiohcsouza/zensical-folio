# Changelog

## 0.0.12

- Download page model: three cards per system with an info icon, a check of the file, and tabs
  for other ways.
- `%%VERSION%%`, `%%SIZE:<asset>%%` and `%%SHA256:<asset>%%` in a page come from the latest
  release (the facts file).
- `grid cards cols-3`: three narrow cards in a row.
- `.folio-info`: an info icon with a tooltip.

## 0.0.11

- Text width: compact, normal and large. Large has no limit: the text fills the window beside the menu and the contents. Before, it was a wider column.

## 0.0.10

- The theme's styles and scripts have the version in their address, so a browser does not keep
  the old ones after an update.
- Docs: build the site again after a release, or the header shows the previous version.

## 0.0.9

- `partials/home/extra.html`: an empty place on the home page for your own block, under the buttons.

## 0.0.8

- Before you type, the search panel lists the pages in the menu's order. Arrows move through them. The panel has no borders.

## 0.0.7

- A closed collapsible block had less space under its title than over it.
- Shell blocks color commands the highlighter does not know, such as `uv add my-app`.
- `home.sidebar: true` keeps the menu beside a home page.
- `home.code: true` puts the page's first code block at the top, typed like the terminal.
- Home buttons take an `icon`.
- Slideshow of pictures: `home.pictures` on the home page, `<div class="folio-slides">` in a
  page. Arrows, dots, keyboard and swipe; no autoplay.
- Mermaid diagrams: boxes are a fill without a border. Divider lines inside class diagram boxes
  are gone with it.
- Buttons and card grids in a page: filled, without borders. The primary button's text was
  invisible in dark mode.

## 0.0.6

- `extra.folio.mermaid`: path to your own copy of Mermaid, so diagrams are drawn without a
  CDN. Without it they stay as code, as before.
- Appearance panel: the chosen button is filled, without a border.

## 0.0.5

- The home terminal types its text letter by letter. With animations off, or reduced motion
  in the system, it shows at once.
- Portuguese docs: the footer link to the install page is now "Instalação".

## 0.0.4

- Syntax colors in the home terminal and the install commands, using the code block colors.
- Previous and next now sit at the edges of the content, with a larger minimum width and
  slimmer cards.

## 0.0.3

- Fixed: nested docstrings in an API reference (mkdocstrings) had a bar down the left
  side. The indent stays.

## 0.0.2

- Published on PyPI: `uv add --dev zensical-folio`.
- Appearance panel on the header button, in place of the color scheme toggle: mode, accent,
  density, text size, text width, animations and reset.
- `project.extra.folio.appearance` options: `accent`, `density`, `base` and `radius`.
- Short animations: tabs, "On this page", copy button, pictures, panel, search, menu, mode
  and page changes.
- Footer with the site description, documentation and project links, the copyright and
  "Made with Zensical and Folio", which `extra.generator = false` hides.
- Previous and next sit at the end of the page content, above the footer's line.
- Ctrl+K opens the search also with Caps Lock on.
- Quotes are indented muted text, with no bar down the side.
- Fixed: the copy button sits on the middle of the first line of code at every density.
- Fixed: the home terminal's copy button showed over the header. The terminal has no copy
  button now, since it mixes commands and output.
- Fixed: a page after a group in the menu looked like part of the group.
- Fixed: the arrow of folding blocks took the note's color.
- Fixed: on a phone, "On this page" ran under previous and next on a page with no
  description.
- Fixed: tables started left of the text column and ran past its right edge; code
  scrollbars are thin in Chromium too.

## 0.0.1

First release.

- `folio` theme for Zensical: light, dark and system colors, grouped menu, breadcrumbs,
  table of contents, search, pictures that open large, English and Portuguese.
- Home page written in front matter (`template: home.html`).
- `project.extra.folio` options: `github`, `pypi` and `links`.
- `python -m zensical_folio.facts` reads the release, stars and forks at build time, so the
  visitor's browser asks nothing of GitHub.
- Demo site in `docs/`.
