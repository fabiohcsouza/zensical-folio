---
description: The few options Folio adds, and the Zensical settings it reads.
---

# Configure

## Folio options

```toml title="zensical.toml"
[project.extra.folio]
github = "you/project"
pypi = "your-package"
links = [
  { name = "Docs", href = "install/" },
  { name = "API", href = "reference/" },
]
```

| Option               | What it does                                                        |
| -------------------- | ------------------------------------------------------------------- |
| `extra.folio.links`  | Header links. A path is relative to the site; a full URL is kept.   |
| `extra.folio.github` | `owner/repo`: the GitHub icon, with release, stars and forks.        |
| `extra.folio.pypi`   | Package name: the PyPI icon.                                        |

Keep header links to three or four. On narrow windows they move into the menu.

Without an option, its icon is not drawn. On a phone both icons are in the menu.

## Release, stars and forks

The numbers beside the GitHub icon are read when the site is built, so a visitor's browser
never calls GitHub. Give the project a folder for overrides and run the command before the
build:

```toml title="zensical.toml"
[project.theme]
name = "folio"
custom_dir = "overrides"
```

```bash
mkdir -p overrides
uv run python -m zensical_folio.facts            # or: ... facts zensical.toml zensical.pt-BR.toml
uv run zensical build --strict
```

It writes `overrides/partials/folio/facts.html`, which takes the place of the empty file in
the theme. Add it to `.gitignore`. `GITHUB_TOKEN` is used when set, which raises GitHub's
rate limit. With no network or no release the command warns, ends with success and the
header shows what it has. A zero is left out.

See [Publish](publish.md) for the workflow.

## Zensical settings

| Setting              | Use                                                       |
| -------------------- | --------------------------------------------------------- |
| `site_name`          | Name in the header.                                       |
| `theme.logo`         | Picture beside the name.                                  |
| `theme.icon.logo`    | An icon instead of a picture, such as `lucide/book-open`. |
| `theme.favicon`      | Icon of the browser tab.                                  |
| `theme.language`     | `en` or `pt-BR`.                                          |
| `copyright`          | Line at the foot of every page.                           |
| `extra.alternate`    | Language switch.                                          |
| `extra_css`          | Your own styles, loaded after the theme's.                |

## Page settings

Front matter at the top of a page:

```yaml title="docs/install.md"
---
description: One line shown under the title.
hide:
  - toc
  - navigation
  - path
---
```

`hide` takes away the list of headings, the menu or the breadcrumbs from that page.

## Colors

Override a variable in a file listed in `extra_css`:

```css title="docs/assets/css/brand.css"
[data-md-color-scheme] {
  --focus: #0f766e;
}
```

The variables are `--page`, `--surface`, `--solid`, `--fill`, `--text`, `--muted`, `--line`
and `--focus`.

## Third parties

Folio loads no web font, script or analytics from another server, and `repo_url` does not
ask GitHub for stars. Mermaid diagrams are left as code, because the built-in script fetches
Mermaid from a public CDN. Draw the diagram as an SVG and add it as a [picture](writing/pictures.md).
