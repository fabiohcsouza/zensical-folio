---
description: A wide table scrolls sideways.
---

# Tables

## A table

=== "Preview"

    | Command | Meaning                  | Exit code |
    | ------- | ------------------------ | --------- |
    | `init`  | Create a project         | `0`       |
    | `build` | Build the site           | `0`       |
    | `serve` | Preview it while editing | `0`       |

=== "Code"

    ```markdown
    | Command | Meaning                  | Exit code |
    | ------- | ------------------------ | --------- |
    | `init`  | Create a project         | `0`       |
    | `build` | Build the site           | `0`       |
    | `serve` | Preview it while editing | `0`       |
    ```

## Wide table

=== "Preview"

    | Option      | Type     | Default  | Environment variable  | Since   | What it does                                  |
    | ----------- | -------- | -------- | --------------------- | ------- | --------------------------------------------- |
    | `timeout`   | `float`  | `32.0`   | `MYPROJECT_TIMEOUT`   | `0.0.1` | Seconds to wait for an answer before failing. |
    | `format`    | `string` | `"json"` | `MYPROJECT_FORMAT`    | `0.0.1` | Format of the output.                         |
    | `retries`   | `int`    | `3`      | `MYPROJECT_RETRIES`   | `0.0.1` | Attempts after the first one.                 |

=== "Code"

    ```markdown
    | Option      | Type     | Default  | Environment variable  | Since   | What it does                                  |
    | ----------- | -------- | -------- | --------------------- | ------- | --------------------------------------------- |
    | `timeout`   | `float`  | `32.0`   | `MYPROJECT_TIMEOUT`   | `0.0.1` | Seconds to wait for an answer before failing. |
    | `format`    | `string` | `"json"` | `MYPROJECT_FORMAT`    | `0.0.1` | Format of the output.                         |
    | `retries`   | `int`    | `3`      | `MYPROJECT_RETRIES`   | `0.0.1` | Attempts after the first one.                 |
    ```
