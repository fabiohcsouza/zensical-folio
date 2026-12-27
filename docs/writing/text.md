---
description: Headings, paragraphs, lists, quotes and footnotes.
---

# Headings and text

=== "Preview"

    A paragraph with **bold**, *italic*, `inline code`, a [link to another page](code.md),
    ~~struck text~~ and ==marked text==. Press ++ctrl+k++ to search.

=== "Code"

    ```markdown
    A paragraph with **bold**, *italic*, `inline code`, a [link to another page](code.md),
    ~~struck text~~ and ==marked text==. Press ++ctrl+k++ to search.
    ```

===! "Preview"

    ## Second level

    Listed under "On this page".

    ### Third level

    Listed too, one step in.

    #### Fourth level

    Listed too, two steps in.

=== "Code"

    ```markdown
    ## Second level

    Listed under "On this page".

    ### Third level

    Listed too, one step in.

    #### Fourth level

    Listed too, two steps in.
    ```

## Lists

=== "Preview"

    - One item
    - Another item, long enough to wrap onto a second line in the reading column so that the
      indent can be seen
        - A nested item
    - [x] A finished task
    - [ ] A task still open

    1. First
    2. Second
    3. Third

=== "Code"

    ```markdown
    - One item
    - Another item, long enough to wrap onto a second line in the reading column so that the
      indent can be seen
        - A nested item
    - [x] A finished task
    - [ ] A task still open

    1. First
    2. Second
    3. Third
    ```

## Quotes and definitions

=== "Preview"

    > A quote is indented and muted.

    Folio
    :   A sheet folded once, and a book made of such sheets.

    Theme
    :   The templates and styles a site is built with.

=== "Code"

    ```markdown
    > A quote is indented and muted.

    Folio
    :   A sheet folded once, and a book made of such sheets.

    Theme
    :   The templates and styles a site is built with.
    ```

## Footnotes

=== "Preview"

    A sentence with a footnote.[^1]

=== "Code"

    ```markdown
    A sentence with a footnote.[^1]

    [^1]: The footnote, at the end of the page.
    ```

[^1]: The footnote, at the end of the page.

---

Text after a horizontal line.
