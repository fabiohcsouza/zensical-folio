---
description: Commands and options.
---

# Command line

```bash
uv add "my-app[cli]"
```

## `my-app total`

```console
$ my-app total sales.csv --column price
14.5
```

| Option     | Default | Meaning             |
| ---------- | ------- | ------------------- |
| `--column` |         | The column to add.  |
| `--json`   | off     | Print JSON instead. |

## Exit codes

| Code | Meaning            |
| ---- | ------------------ |
| `0`  | Done.              |
| `1`  | The file is wrong. |
| `2`  | Wrong arguments.   |
