---
description: Fenced blocks with a language, a title, line numbers and marked lines.
---

# Code

Every block has a copy button. Long lines scroll inside the block.

## A language and a title

=== "Preview"

    ```python title="hello.py"
    from dataclasses import dataclass


    @dataclass
    class Greeting:
        name: str = "world"

        def __str__(self) -> str:
            return f"hello, {self.name}"  # a comment


    print(Greeting())
    ```

=== "Code"

    ````markdown
    ```python title="hello.py"
    from dataclasses import dataclass


    @dataclass
    class Greeting:
        name: str = "world"

        def __str__(self) -> str:
            return f"hello, {self.name}"  # a comment


    print(Greeting())
    ```
    ````

## Line numbers and marked lines

=== "Preview"

    ```toml linenums="1" hl_lines="3"
    [project]
    site_name = "My project"
    site_url = "https://example.github.io/my-project/"
    site_description = "A description long enough to pass the edge, so that the block scrolls sideways."
    ```

=== "Code"

    ````markdown
    ```toml linenums="1" hl_lines="3"
    [project]
    site_name = "My project"
    site_url = "https://example.github.io/my-project/"
    site_description = "A description long enough to pass the edge, so that the block scrolls sideways."
    ```
    ````

## Terminal

=== "Preview"

    ```bash
    uv run zensical build --strict
    ```

    ```text
    Build started
    + /
    + /install/
    Build finished
    ```

=== "Code"

    ````markdown
    ```bash
    uv run zensical build --strict
    ```

    ```text
    Build started
    + /
    + /install/
    Build finished
    ```
    ````

## Inside a line

=== "Preview"

    Call `#!python print(Greeting())` to see it.

=== "Code"

    ```markdown
    Call `#!python print(Greeting())` to see it.
    ```
