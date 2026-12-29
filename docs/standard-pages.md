---
description: The minimum pages of a library site, with their names.
---

# Pages a library needs

Each one has a model under [Examples](examples/install.md).

## Required

| File                 | Nav group   | What it holds                                                |
| -------------------- | ----------- | ------------------------------------------------------------ |
| `index.md`           | Home        | [Home template](home-page.md): what it is, install, example. |
| `install.md`         | Get started | Requirements, uv and pip, extras.                            |
| `getting-started.md` | Get started | The first working program.                                   |
| `guides/<task>.md`   | Guides      | One task per page.                                           |
| `api.md`             | Reference   | Public names, when there is a Python API.                    |
| `cli.md`             | Reference   | Commands and options, when there is a command line.          |
| `changelog.md`       | Project     | Symbolic link to `../CHANGELOG.md`.                          |
| `about.md`           | Project     | Repository, license, other work by the author.               |

## When they apply

| File                               | When                            |
| ---------------------------------- | ------------------------------- |
| `download.md`                      | The app ships installers.       |
| `examples.md` or `examples/`       | There are programs to run.      |
| `troubleshooting.md`               | Users hit known errors.         |
| `architecture.md`, `development.md` | Others contribute to the code.  |
| `migration.md`                     | A version broke something.      |
| `pt-BR/`                           | Portuguese, with the same names. |

## The changelog page

```bash
ln -s ../CHANGELOG.md docs/changelog.md
```

Then add `{ "Changelog" = "changelog.md" }` to `nav`.

## Rules

- Use the names above, not `installation.md`, `quickstart.md`, `command-line.md` or
  `reference.md`. Renaming a published page changes its address: ask the owner first.
- The repository root has `README.md` with badges and the site link, `CHANGELOG.md` and,
  when public, `LICENSE`.
- The theme is `folio`, with `github` and `pypi` set in `[project.extra.folio]`.
- The docs workflow runs `python -m zensical_folio.facts` before the build, and runs again
  [after a release](publish.md#after-a-release). Without it the header shows no version.
- `uv run zensical build --strict` shows no warnings.
- Every code block has a language, and examples are generic.
- An example of the theme's Markdown has ["Preview" and "Code" tabs](writing/tabs.md).
- Diagrams are Mermaid, drawn with [your own copy](writing/diagrams.md).
- Nothing is loaded from third parties.

## Files

`docs/` holds pages. Everything else has its own folder:

```text
my-project/
├── assets/images/      README pictures, such as the banner
├── scripts/            scripts that build or capture
└── docs/
    ├── index.md
    └── assets/images/  pictures the pages show
```

No loose picture or script beside the pages or at the root. A project whose build copies the
root's `assets/images/` into the site keeps the pictures of the pages there too. Name a picture
after what it shows (`home-dark.png`), and delete the ones no page uses.

## Navbar

```toml
[project.extra.folio]
github = "owner/name"   # the GitHub icon in the header
pypi = "name"           # the package icon in the header
links = [
  { name = "Docs", href = "install/" },
  { name = "Components", href = "components/" },   # only when there are components
  { name = "API", href = "api/" },
  { name = "About", href = "about/" },          # always last
]
```

GitHub and PyPI are icons, never a text entry in `links` or `nav`.

## Menu

Groups in this order, leaving out what the library does not have:

```toml
nav = [
  { "Home" = "index.md" },
  { "Get started" = [
    { "Install" = "install.md" },
    { "Download" = "download.md" },
    { "Getting started" = "getting-started.md" },
    { "Troubleshooting" = "troubleshooting.md" },
  ] },
  { "Guides" = [{ "One task" = "guides/one-task.md" }] },
  { "Components" = [{ "All components" = "components/index.md" }] },
  { "Reference" = [{ "API" = "api.md" }, { "Command line" = "cli.md" }] },
  { "Project" = [
    { "Changelog" = "changelog.md" },
    { "About" = "about.md" },
  ] },
]
```

## Home buttons

Get started first, then the API, then GitHub with its icon:

```yaml
home:
  buttons:
    - { label: Get started, href: getting-started/, icon: lucide/rocket }
    - { label: API, href: api/, icon: lucide/code }
    - { label: GitHub, href: "https://github.com/owner/name", icon: fontawesome/brands/github }
```

The `icon` key needs zensical-folio 0.0.7 or newer.

A home that shows code or commands types them: `terminal` for commands, `code: true` for the
first code block of the page. Do not copy the theme's templates for this.
