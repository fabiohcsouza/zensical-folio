# Folio

![~/projects/zensical-folio](assets/images/banner.png)

[![test](https://github.com/fabiohcsouza/zensical-folio/actions/workflows/test.yml/badge.svg)](https://github.com/fabiohcsouza/zensical-folio/actions/workflows/test.yml)
[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

A quiet documentation theme for [Zensical](https://zensical.org/), in the manner of the
shadcn docs. Light, dark and system colors, a grouped menu, breadcrumbs, search, pictures
that open large, English and Portuguese. The visitor's browser loads nothing from third
parties.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/images/home-dark.png">
  <img alt="A home page made with Folio" src="docs/assets/images/home-light.png">
</picture>

[Documentation](https://fabiohcsouza.github.io/zensical-folio/)

## Install

Python 3.11 or newer. The package is installed from GitHub, and brings Zensical with it.

```bash
uv add --dev "zensical-folio @ git+https://github.com/fabiohcsouza/zensical-folio@v0.0.1"
```

```toml
# zensical.toml
[project]
site_name = "My project"
site_url = "https://example.github.io/my-project/"

[project.theme]
name = "folio"
```

```bash
uv run zensical serve
```

## Configure

All three options are optional.

```toml
[project.extra.folio]
github = "you/project"
pypi = "your-package"
links = [{ name = "Docs", href = "install/" }]
```

| Option   | What it does                                      |
| -------- | ------------------------------------------------- |
| `github` | GitHub icon, with release, stars and forks.       |
| `pypi`   | PyPI icon.                                        |
| `links`  | Header links: a path in the site, or a full URL.  |

The GitHub numbers are read when the site is built. Set `custom_dir = "overrides"` under
`[project.theme]` and run this before the build:

```bash
uv run python -m zensical_folio.facts
```

A home page is front matter with `template: home.html`. Mermaid diagrams stay as code,
because the built-in script would fetch Mermaid from a CDN.

## Develop

```bash
uv sync
uv run task check
uv run task serve
```

## License

MIT. The bundled Geist fonts are under the
[SIL Open Font License](src/zensical_folio/theme/assets/folio/fonts/OFL.txt).
