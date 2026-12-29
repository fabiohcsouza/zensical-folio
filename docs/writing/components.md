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

Three cards in a row, such as one per system, while there is room (below 44em it is one
column):

```markdown
<div class="grid cards cols-3" markdown>

-   :fontawesome-brands-windows: **Windows**

    [Download](https://example.com/app.msi){ .md-button .md-button--primary }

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

An info icon beside a label: the details show on hover or when the icon has focus.

=== "Preview"

    **Windows** <span class="folio-info" tabindex="0" role="note" aria-label="Windows 10 or newer." data-tip="Windows 10 or newer.">:lucide-info:</span>

=== "Code"

    ```markdown
    **Windows** <span class="folio-info" tabindex="0" role="note" aria-label="Windows 10 or newer." data-tip="Windows 10 or newer.">:lucide-info:</span>
    ```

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
