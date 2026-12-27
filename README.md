# Folio

![~/projects/zensical-folio](https://raw.githubusercontent.com/fabiohcsouza/zensical-folio/master/assets/images/banner.png)

[![lint](https://img.shields.io/github/actions/workflow/status/fabiohcsouza/zensical-folio/lint.yml?branch=master&label=lint)](https://github.com/fabiohcsouza/zensical-folio/actions/workflows/lint.yml)
[![test](https://img.shields.io/github/actions/workflow/status/fabiohcsouza/zensical-folio/test.yml?branch=master&label=test)](https://github.com/fabiohcsouza/zensical-folio/actions/workflows/test.yml)
[![release](https://img.shields.io/github/v/release/fabiohcsouza/zensical-folio)](https://github.com/fabiohcsouza/zensical-folio/releases/latest)
[![PyPI](https://img.shields.io/pypi/v/zensical-folio)](https://pypi.org/project/zensical-folio/)
[![Python](https://img.shields.io/pypi/pyversions/zensical-folio)](https://pypi.org/project/zensical-folio/)
[![PyPI downloads](https://img.shields.io/pypi/dm/zensical-folio)](https://pypistats.org/packages/zensical-folio)
[![license](https://img.shields.io/github/license/fabiohcsouza/zensical-folio)](https://github.com/fabiohcsouza/zensical-folio/blob/master/LICENSE)

A documentation theme for [Zensical](https://zensical.org/), styled after the shadcn docs.

- Light, dark and system modes, with a panel for accent, density and text size.
- Grouped menu, breadcrumbs, search and pictures that open large.
- Home page with a typed terminal or code block, or a slideshow of pictures.
- Interface in English and Portuguese.
- No requests to third-party servers.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabiohcsouza/zensical-folio/master/docs/assets/images/home-dark.png">
  <img alt="A home page made with Folio" src="https://raw.githubusercontent.com/fabiohcsouza/zensical-folio/master/docs/assets/images/home-light.png">
</picture>

[Documentation](https://fabiohcsouza.github.io/zensical-folio/)

## Install

Needs Python 3.11 or newer. Zensical is installed with it.

```bash
uv add --dev zensical-folio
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

All options are optional.

```toml
[project.extra.folio]
github = "you/project"
pypi = "your-package"
links = [{ name = "Docs", href = "install/" }]
```

| Option       | What it does                                           |
| ------------ | ------------------------------------------------------ |
| `github`     | GitHub icon, with release, stars and forks.            |
| `pypi`       | PyPI icon.                                             |
| `links`      | Header links: a path in the site, or a full URL.       |
| `appearance` | Defaults for `accent`, `density`, `base` and `radius`. |
| `mermaid`    | Path to your own `mermaid.min.js`, to draw diagrams.   |

The GitHub numbers are read when the site is built. Set `custom_dir = "overrides"` under
`[project.theme]` and run this before the build:

```bash
uv run python -m zensical_folio.facts
```

For a home page, set `template: home.html` in the front matter
([all the keys](https://github.com/fabiohcsouza/zensical-folio/blob/master/docs/home-page.md)). Mermaid diagrams stay as code unless you set `mermaid`,
because the built-in script would load Mermaid from a CDN.

## Develop

```bash
uv sync
uv run task check
uv run task serve
```

## License

MIT. The bundled Geist fonts are under the
[SIL Open Font License](https://github.com/fabiohcsouza/zensical-folio/blob/master/src/zensical_folio/theme/assets/folio/fonts/OFL.txt).
