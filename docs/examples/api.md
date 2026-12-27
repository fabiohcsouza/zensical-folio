---
description: Public functions and classes.
---

# API

Everything public is imported from `my_app`.

## `read`

```python
read(path: str | Path, *, lazy: bool = False) -> Table
```

| Parameter | Type          | Default | Meaning               |
| --------- | ------------- | ------- | --------------------- |
| `path`    | `str \| Path` |         | A `.csv` or `.xlsx`.  |
| `lazy`    | `bool`        | `False` | Read one row at once. |

Raises `FileNotFoundError` when the file is not there.

## `Table`

| Method         | Returns | Meaning                   |
| -------------- | ------- | ------------------------- |
| `sum(column)`  | `float` | Total of a column.        |
| `where(keep)`  | `Table` | Rows the function keeps.  |
| `save(path)`   | `None`  | Writes `.csv` or `.json`. |
