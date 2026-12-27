---
title: Folio
description: One quiet documentation theme for Zensical, shared by several projects.
template: home.html
home:
  buttons:
    - { label: Install, href: install/ }
    - { label: See every element, href: writing/text/ }
  terminal:
    - "$ cat zensical.toml"
    - "[project]"
    - "site_name = \"My project\""
    - "[project.theme]"
    - "name = \"folio\""
    - "$ uv run zensical serve"
  highlights:
    - icon: lucide/panel-left
      title: Easy to find things
      text: Grouped menu, breadcrumbs, a list of the page's headings and previous and next.
    - icon: lucide/sun-moon
      title: Light, dark or system
      text: Neutral greys in both, with the text contrast to read for hours.
    - icon: lucide/shield-check
      title: Nothing from third parties
      text: Fonts, scripts and icons come from your own site.
    - icon: lucide/languages
      title: English and Portuguese
      text: The theme's own words follow the site's language.
    - icon: lucide/smartphone
      title: Works on a phone
      text: A menu drawer, large targets and code that scrolls instead of breaking.
    - icon: lucide/sliders-horizontal
      title: Few options
      text: Header links, GitHub and PyPI, and a home page written in front matter.
  install:
    - { label: uv, command: 'uv add --dev "zensical-folio @ git+https://github.com/fabiohcsouza/zensical-folio@v0.0.1"' }
    - { label: pip, command: 'pip install "zensical-folio @ git+https://github.com/fabiohcsouza/zensical-folio@v0.0.1"' }
---
