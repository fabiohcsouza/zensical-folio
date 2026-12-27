---
description: One task from start to end.
---

# Save a filtered report

Keep the rows above a price and write them to a new file.

```python title="report.py"
from my_app import read

table = read("sales.csv")
expensive = table.where(lambda row: row["price"] > 10)
expensive.save("report.csv")
```

```text title="report.csv"
item,price
notebook,12.00
```

!!! tip

    `save` picks the format from the file name: `.csv` or `.json`.

## When the file is large

Pass `lazy=True` to read one row at a time:

```python
table = read("sales.csv", lazy=True)
```
