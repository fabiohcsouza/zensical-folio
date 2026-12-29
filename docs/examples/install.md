---
description: Requirements and how to install.
tokens: true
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

## First run

The installers are not signed, so the system warns the first time: on Windows choose
"More info", then "Run anyway"; on macOS open System Settings, Privacy and Security, and
choose "Open Anyway".

=== "Linux"

    ```bash
    chmod +x my-app-%%VERSION%%-x86_64.AppImage
    ./my-app-%%VERSION%%-x86_64.AppImage
    ```

Next: [Getting started](getting-started.md).
