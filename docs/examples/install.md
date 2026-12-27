---
description: Requirements and how to install.
---

# Install

My app needs Python 3.12 or newer.

=== "uv"

    ```bash
    uv add my-app
    ```

=== "pip"

    ```bash
    pip install my-app
    ```

## Extras

| Extra   | Adds                  | Install                 |
| ------- | --------------------- | ----------------------- |
| `cli`   | The `my-app` command. | `uv add "my-app[cli]"`  |
| `excel` | Reading `.xlsx`.      | `uv add "my-app[excel]"` |

## Check

```bash
uv run python -c "import my_app; print(my_app.__version__)"
```

Next: [Getting started](getting-started.md).
