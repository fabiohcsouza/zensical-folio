---
description: A home page written in front matter.
---

# Home page

Set `template: home.html` on `docs/index.md`. Every key is optional.

![A home page made with Folio](assets/images/home-light.png#only-light)
![A home page made with Folio](assets/images/home-dark.png#only-dark)

```yaml title="docs/index.md"
---
title: My project
description: What it is, in one line.
template: home.html
home:
  name: My project
  buttons:
    - { label: Get started, href: install/ }
    - { label: GitHub, href: "https://github.com/you/project" }
  terminal:
    - "$ my-project --version"
    - "my-project 1.0.0"
  highlights:
    - { icon: lucide/zap, title: Fast, text: One line about it. }
  install:
    - { label: uv, command: uv add my-project }
    - { label: pip, command: pip install my-project }
---
```

| Key                | Value                                                                      |
| ------------------ | -------------------------------------------------------------------------- |
| `name`             | Big name. The default is `site_name`.                                      |
| `buttons`          | Two or three `label`, `href` and optional `icon`. The first one stands out.  |
| `terminal`         | Lines of a terminal block. Lines starting with `$` are commands.           |
| `sidebar`          | `true`: keep the menu beside the home, as on the other pages.              |
| `code`             | `true`: the page's first code block moves to the top and types itself. Ignored with `terminal` or a picture. |
| `picture`          | Instead of `terminal`: `light`, `dark` and `alt`.                          |
| `pictures`         | Instead of `terminal`: a slideshow. List of `light`, `dark`, `alt`, `caption`. |
| `highlights`       | List of `icon` (a [Lucide](https://lucide.dev/icons/) name), `title`, `text`. |
| `highlights_title` | Heading over the highlights.                                               |
| `install`          | A command, or a list of `label` and `command` shown as tabs (up to four).  |

The terminal types its lines letter by letter. With animations off, or reduced motion in
the system, it shows them at once.

Text written below the front matter appears after the install block.

## A picture instead of the terminal

```yaml
home:
  picture:
    light: assets/images/light.png
    dark: assets/images/dark.png
    alt: The main window
```

## A slideshow

```yaml
home:
  pictures:
    - light: assets/images/main-light.png
      dark: assets/images/main-dark.png
      alt: The main window
      caption: The main window.
    - { light: assets/images/settings.png, alt: The settings }
```

The reader moves with the arrows, the dots, the keyboard or a swipe. It never moves by itself.
