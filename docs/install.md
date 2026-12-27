---
description: Add the package to your project and name the theme.
---

# Install

Folio needs Python 3.11 or newer. It installs Zensical with it.

## Add the package

=== "uv"

    ```bash
    uv add --dev "zensical-folio @ git+https://github.com/fabiohcsouza/zensical-folio@v0.0.1"
    ```

=== "pip"

    ```bash
    pip install "zensical-folio @ git+https://github.com/fabiohcsouza/zensical-folio@v0.0.1"
    ```

## Name the theme

A `zensical.toml` at the root of the project is enough:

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

    Folio and Zensical have defaults for both. Setting either one replaces the whole default list.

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
