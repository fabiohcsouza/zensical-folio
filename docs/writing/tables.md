---
description: A wide table scrolls sideways.
---

# Tables

## A table

=== "Preview"

    | Method  | Meaning                  | Response |
    | ------- | ------------------------ | -------- |
    | INVITE  | Start a call             | `200 OK` |
    | BYE     | End a call               | `200 OK` |
    | OPTIONS | Ask what the peer allows | `200 OK` |

=== "Code"

    ```markdown
    | Method  | Meaning                  | Response |
    | ------- | ------------------------ | -------- |
    | INVITE  | Start a call             | `200 OK` |
    | BYE     | End a call               | `200 OK` |
    | OPTIONS | Ask what the peer allows | `200 OK` |
    ```

## Wide table

=== "Preview"

    | Option      | Type     | Default | Environment variable  | Since   | What it does                                  |
    | ----------- | -------- | ------- | --------------------- | ------- | --------------------------------------------- |
    | `timeout`   | `float`  | `32.0`  | `MYPROJECT_TIMEOUT`   | `0.0.1` | Seconds to wait for an answer before failing. |
    | `transport` | `string` | `"udp"` | `MYPROJECT_TRANSPORT` | `0.0.1` | Protocol used to reach the server.            |
    | `retries`   | `int`    | `3`     | `MYPROJECT_RETRIES`   | `0.0.1` | Attempts after the first one.                 |

=== "Code"

    ```markdown
    | Option      | Type     | Default | Environment variable  | Since   | What it does                                  |
    | ----------- | -------- | ------- | --------------------- | ------- | --------------------------------------------- |
    | `timeout`   | `float`  | `32.0`  | `MYPROJECT_TIMEOUT`   | `0.0.1` | Seconds to wait for an answer before failing. |
    | `transport` | `string` | `"udp"` | `MYPROJECT_TRANSPORT` | `0.0.1` | Protocol used to reach the server.            |
    | `retries`   | `int`    | `3`     | `MYPROJECT_RETRIES`   | `0.0.1` | Attempts after the first one.                 |
    ```
