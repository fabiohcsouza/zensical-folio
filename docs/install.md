---
description: Add the package and set the theme.
---

# Install

Needs Python 3.11 or newer. Zensical is installed with it.

## Add the package

=== "uv"

    ```bash
    uv add --dev zensical-folio
    ```

=== "pip"

    ```bash
    pip install zensical-folio
    ```

## Set the theme

In `zensical.toml`, at the root of the project:

```toml title="zensical.toml"
[project]
site_name = "My project"
site_url = "https://example.github.io/my-project/"

[project.theme]
name = "folio"
language = "en"
```

## Build

=== "uv"

    ```bash
    uv run zensical serve
    uv run zensical build --strict
    ```

=== "pip"

    ```bash
    zensical serve
    zensical build --strict
    ```

!!! tip "Leave `features` and `markdown_extensions` out"

    Setting either one replaces its whole default list.

## A second language

Build the English site at `/` and the Portuguese one at `/pt-BR/`, each with its own file:

```toml title="zensical.pt-BR.toml"
[project]
site_name = "My project"
site_url = "https://example.github.io/my-project/pt-BR/"
docs_dir = "docs/pt-BR"
site_dir = "site/pt-BR"

[project.theme]
name = "folio"
language = "pt-BR"
```

Then link the two in both files:

```toml
[project.extra]
alternate = [
  { name = "English", link = "/my-project/", lang = "en" },
  { name = "Português", link = "/my-project/pt-BR/", lang = "pt-BR" },
]
```

Add `exclude_docs = "/pt-BR/"` under `[project]` in the English file, and build it first.
