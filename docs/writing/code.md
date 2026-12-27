---
description: Fenced blocks with a language, a title, line numbers and marked lines.
---

# Code

Every block has a copy button. Long lines scroll inside the block.

## A language and a title

```python title="hello.py"
from dataclasses import dataclass


@dataclass
class Greeting:
    name: str = "world"

    def __str__(self) -> str:
        return f"hello, {self.name}"  # 1 line, no surprises


print(Greeting())
```

## Line numbers and marked lines

```toml linenums="1" hl_lines="3"
[project]
site_name = "My project"
site_url = "https://example.github.io/my-project/"
site_description = "A very long description that keeps going, to show that the block scrolls sideways."
```

## Terminal

```bash
uv run zensical build --strict
```

```text
Build started
+ /
+ /install/
Build finished
```

## Inside a line

Call `#!python print(Greeting())` to see it.
