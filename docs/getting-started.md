---
description: From an empty folder to a site on screen.
---

# Getting started

[Install the theme](install.md), then:

## 1. Name the site

```toml title="zensical.toml"
[project]
site_name = "My project"
nav = [{ "Home" = "index.md" }]

[project.theme]
name = "folio"
```

## 2. Write a page

```markdown title="docs/index.md"
---
description: What my project does, in one line.
---

# My project

Text goes here.
```

## 3. Look at it

```bash
uv run zensical serve
```

The site is at <http://127.0.0.1:8000>. Next: [the home page](home-page.md) and
[the standard pages of a library](standard-pages.md).
