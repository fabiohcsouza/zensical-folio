---
description: A page for one component, with a preview and the code behind it, in plain Markdown.
---

# Component page

Two tabs, `Preview` and `Code`, are enough. A preview is a picture or a text block; the code
tab holds the source. Switching one pair switches the other pairs on the page.

## Progress bar

=== "Preview"

    ```text
    Downloading  ━━━━━━━━━━━━━━━━━━━━━━╸━━━━━━━━━  68%  0:00:04
    ```

=== "Code"

    ```python
    from ardor.widgets import ProgressBar

    bar = ProgressBar(total=100, label="Downloading")
    bar.advance(68)
    ```

## A picture as the preview

=== "Preview"

    ![The home page](../assets/images/home-light.png#only-light)
    ![The home page](../assets/images/home-dark.png#only-dark)

=== "Code"

    ```yaml
    home:
      terminal:
        - "$ uv run zensical serve"
    ```

## Properties

| Property | Type    | Default | Meaning            |
| -------- | ------- | ------- | ------------------ |
| `total`  | `int`   | `100`   | Value that is full |
| `label`  | `str`   | `""`    | Text before it     |

## Write one

```markdown
=== "Preview"

    ![The button](button.svg)

=== "Code"

    ```python
    Button("Save")
    ```
```
