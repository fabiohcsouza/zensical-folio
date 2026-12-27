---
description: What to change between versions.
---

# Migration

## From 0.1 to 0.2

`load` is now `read`.

```diff
-from my_app import load
+from my_app import read

-table = load("sales.csv")
+table = read("sales.csv")
```
