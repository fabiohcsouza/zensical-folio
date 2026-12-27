---
description: Buttons, card grids, icons, tooltips and annotations.
---

# Buttons, cards and more

## Buttons

=== "Preview"

    [Get started](../install.md){ .md-button .md-button--primary }
    [Configure](../configure.md){ .md-button }

=== "Code"

    ```markdown
    [Get started](install.md){ .md-button .md-button--primary }
    [Configure](configure.md){ .md-button }
    ```

## Card grid

===! "Preview"

    <div class="grid cards" markdown>

    -   :lucide-zap: **Fast**

        One line about it.

    -   :lucide-lock: **Private**

        Nothing loaded from elsewhere.

    </div>

=== "Code"

    ```markdown
    <div class="grid cards" markdown>

    -   :lucide-zap: **Fast**

        One line about it.

    -   :lucide-lock: **Private**

        Nothing loaded from elsewhere.

    </div>
    ```

## Icons

===! "Preview"

    :lucide-book-open: :lucide-search: :lucide-settings:

=== "Code"

    ```markdown
    :lucide-book-open: :lucide-search: :lucide-settings:
    ```

## Tooltips and abbreviations

===! "Preview"

    A [link with a tooltip](text.md "Headings and text"), and the HTML of a page.

=== "Code"

    ```markdown
    A [link with a tooltip](text.md "Headings and text"), and the HTML of a page.

    *[HTML]: HyperText Markup Language
    ```

*[HTML]: HyperText Markup Language

## Annotations

===! "Preview"

    ```toml
    [project.theme]
    name = "folio" # (1)!
    ```

    1. The whole installation.

=== "Code"

    ````markdown
    ```toml
    [project.theme]
    name = "folio" # (1)!
    ```

    1. The whole installation.
    ````
