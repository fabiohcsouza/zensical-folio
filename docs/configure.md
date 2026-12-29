---
description: Folio's options and the Zensical settings it uses.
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

On a narrow window the header links move into the menu. On a phone the icons do too.

## Appearance

The header button opens the Appearance panel. The reader's choices are saved in their browser,
one set per site.

![The Appearance panel](assets/images/panel-light.png#only-light){ width="310" }
![The Appearance panel](assets/images/panel-dark.png#only-dark){ width="310" }

| Setting    | Values                                                             | Project default | Reader |
| ---------- | ------------------------------------------------------------------ | --------------- | ------ |
| Mode       | system, light, dark                                                | no              | yes    |
| Accent     | `default`, `blue`, `violet`, `pink`, `red`, `orange`, `yellow`, `green` | `accent`   | yes    |
| Density    | `compact`, `normal`, `large`                                       | `density`       | yes    |
| Text size  | 90, 100, 110, 125%                                                 | no              | yes    |
| Text width | compact, normal, large (no limit)                                  | no              | yes    |
| Animations | on, off                                                            | no              | yes    |
| Base color | `neutral`, `zinc`, `slate`, `stone`, `gray`                        | `base`          | no     |
| Radius     | `0`, `0.3`, `0.5`, `0.625`, `0.75`, `1` (rem, as in shadcn)         | `radius`        | no     |

```toml title="zensical.toml"
[project.extra.folio.appearance]
accent = "violet"
density = "compact"
base = "slate"
radius = 0.5
```

The defaults are accent `default`, density `normal`, base `neutral` and radius `0.625`. They
also replace an unknown value.

Density changes the spacing, not the text size. Animations follow the system's reduced
motion setting until the reader uses the switch. Without JavaScript the button is hidden and
the project's defaults apply.

## Release, stars and forks

The numbers beside the GitHub icon are read when the site is built, not by the reader's
browser. Set a folder for overrides and run the command before the build:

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

It writes `overrides/partials/folio/facts.html`. Add that file to `.gitignore`. Set
`GITHUB_TOKEN` to raise GitHub's rate limit.

When something cannot be read, the command warns, exits with success and the header shows
the rest. Zeros are left out.

A page can use the latest release without a version written by hand. Add `tokens: true` to
its front matter and the theme fills these tokens in the text and links of the page body from
the same file. A token with no data stays as written, so the page shows it. The page
description, the search index, and a code block whose language splits the token keep it as
written.

| Token                     | Becomes                                      |
| ------------------------- | -------------------------------------------- |
| `%%VERSION%%`             | The release tag without the `v`, such as `1.2.3`. |
| `%%SIZE:<asset>%%`        | The file's size in the release, such as `22.7 MB`. |
| `%%SHA256:<asset>%%`      | The file's SHA256, when GitHub reports it.   |

[Publish](publish.md) has the workflow.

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

The footer is built from these settings and `extra.folio`: `site_description` under the site
name, `links` in a Documentation column, `github` and `pypi` in a Project column.
`extra.generator = false` hides the "Made with Zensical and Folio" phrase beside the copyright.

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

`hide` removes the list of headings (`toc`), the menu (`navigation`) or the breadcrumbs
(`path`) from that page.

## Colors

Override a variable in a file listed in `extra_css`:

```css title="docs/assets/css/brand.css"
[data-md-color-scheme] {
  --focus: #0f766e;
}
```

The variables are `--page`, `--surface`, `--solid`, `--fill`, `--text`, `--muted`, `--line`,
`--accent`, `--accent-line` and `--focus`. The last three follow the accent. If you set
one here, the reader's accent no longer changes it.

## Third parties

Folio loads nothing from other servers, and `repo_url` does not ask GitHub for stars.

Mermaid diagrams stay as code, because the built-in script would load Mermaid from a CDN. To
draw them, put `mermaid.min.js` from the [Mermaid package](https://www.npmjs.com/package/mermaid)
in your docs and name it:

```toml title="zensical.toml"
[project.extra.folio]
mermaid = "assets/js/mermaid.min.js"  # docs/assets/js/mermaid.min.js
```

Without it, use an SVG [picture](writing/pictures.md).
