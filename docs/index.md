---
title: Folio
description: A documentation theme for Zensical, styled after the shadcn docs.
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
      title: Navigation
      text: Grouped menu, breadcrumbs, the page's headings, previous and next.
    - icon: lucide/sun-moon
      title: Appearance
      text: Light, dark or system, seven accent colors, density and text size.
    - icon: lucide/shield-check
      title: No third parties
      text: Fonts, scripts and icons are served by your own site.
    - icon: lucide/languages
      title: English and Portuguese
      text: The interface follows the site's language.
    - icon: lucide/smartphone
      title: Phone
      text: The menu becomes a drawer and long code scrolls sideways.
    - icon: lucide/sliders-horizontal
      title: Configuration
      text: Header links, GitHub, PyPI and colors in zensical.toml.
  install:
    - { label: uv, command: 'uv add --dev zensical-folio' }
    - { label: pip, command: 'pip install zensical-folio' }
---
