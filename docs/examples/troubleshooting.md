---
description: Errors users hit, and the fix.
---

# Troubleshooting

## `ModuleNotFoundError: No module named 'my_app'`

The program runs outside the project environment. Start it with `uv run`.

## `KeyError: 'price'`

The column has another name. List them:

```python
print(read("sales.csv").columns)
```

??? note "Still not working?"

    Open an issue with the version, the command and the full error.
