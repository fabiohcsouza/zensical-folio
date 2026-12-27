---
description: Mermaid diagrams, drawn with your own copy of the library.
---

# Diagrams

Set [`extra.folio.mermaid`](../configure.md) to draw them. Without it they stay as code.

## Flowchart

=== "Preview"

    ```mermaid
    flowchart LR
      write[Write] --> build[Build] --> publish[Publish]
    ```

=== "Code"

    ````markdown
    ```mermaid
    flowchart LR
      write[Write] --> build[Build] --> publish[Publish]
    ```
    ````

## Sequence

===! "Preview"

    ```mermaid
    sequenceDiagram
      autonumber
      actor Reader
      participant Site
      Reader->>Site: Search
      loop every key
        Site-->>Reader: Results
      end
    ```

=== "Code"

    ````markdown
    ```mermaid
    sequenceDiagram
      autonumber
      actor Reader
      participant Site
      Reader->>Site: Search
      loop every key
        Site-->>Reader: Results
      end
    ```
    ````

## Classes

===! "Preview"

    ```mermaid
    classDiagram
      class Page {
        title
        render()
      }
      Page <|-- HomePage
    ```

=== "Code"

    ````markdown
    ```mermaid
    classDiagram
      class Page {
        title
        render()
      }
      Page <|-- HomePage
    ```
    ````
