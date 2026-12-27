---
description: Pictures with a caption, or one for each color scheme.
---

# Pictures

A click, or Enter, opens a picture at full size. Arrow keys move between the pictures of a page.

## Light and dark

=== "Preview"

    ![The home page](../assets/images/home-light.png#only-light)
    ![The home page](../assets/images/home-dark.png#only-dark)

=== "Code"

    ```markdown
    ![The home page](home-light.png#only-light)
    ![The home page](home-dark.png#only-dark)
    ```

## With a caption

=== "Preview"

    <figure markdown="span">
      ![A documentation page](../assets/images/docs-light.png#only-light)
      ![A documentation page](../assets/images/docs-dark.png#only-dark)
      <figcaption>A documentation page at 1440 pixels wide.</figcaption>
    </figure>

=== "Code"

    ```markdown
    <figure markdown="span">
      ![A documentation page](../assets/images/docs-light.png#only-light)
      ![A documentation page](../assets/images/docs-dark.png#only-dark)
      <figcaption>A documentation page at 1440 pixels wide.</figcaption>
    </figure>
    ```

## A slideshow

One `figure` for each slide.

===! "Preview"

    <div class="folio-slides" markdown>

    <figure markdown="span">
      ![The home page](../assets/images/home-light.png#only-light)
      ![The home page](../assets/images/home-dark.png#only-dark)
      <figcaption>The home page.</figcaption>
    </figure>

    <figure markdown="span">
      ![A documentation page](../assets/images/docs-light.png#only-light)
      ![A documentation page](../assets/images/docs-dark.png#only-dark)
      <figcaption>A documentation page.</figcaption>
    </figure>

    </div>

=== "Code"

    ```markdown
    <div class="folio-slides" markdown>

    <figure markdown="span">
      ![The home page](../assets/images/home-light.png#only-light)
      ![The home page](../assets/images/home-dark.png#only-dark)
      <figcaption>The home page.</figcaption>
    </figure>

    <figure markdown="span">
      ![A documentation page](../assets/images/docs-light.png#only-light)
      ![A documentation page](../assets/images/docs-dark.png#only-dark)
      <figcaption>A documentation page.</figcaption>
    </figure>

    </div>
    ```
