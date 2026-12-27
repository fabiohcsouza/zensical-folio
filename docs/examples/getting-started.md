---
description: The first working program.
---

# Getting started

Read a CSV file and print the total of one column.

## 1. Make a file

```text title="sales.csv"
item,price
pen,2.50
notebook,12.00
```

## 2. Write the program

```python title="total.py"
from my_app import read

table = read("sales.csv")
print(table.sum("price"))
```

## 3. Run it

```console
$ uv run python total.py
14.5
```

Next: [filter and save a report](guide.md).
