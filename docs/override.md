---
description: Replace one part of the theme without copying the rest.
---

# Override

Point `custom_dir` at a folder of your own and keep the theme name:

```toml title="zensical.toml"
[project.theme]
name = "folio"
custom_dir = "overrides"
```

A file in `overrides/` replaces the file of the same name in the theme.

```text
my-project/
├── zensical.toml
├── docs/
└── overrides/
    ├── main.html                  replaces the theme's main.html
    └── partials/
        └── home/
            └── highlights.html    replaces the highlight area
```

## The highlight area

Create `overrides/partials/home/highlights.html` to draw your own block on the home page.
It can read `home`, the front matter of the page:

```html title="overrides/partials/home/highlights.html"
<section class="folio-section">
  <h2>Supported formats</h2>
  <p>{{ home.formats | join(", ") }}</p>
</section>
```

## The whole page

To change `main.html`, start from Folio's page, not from `base.html`:

```html title="overrides/main.html"
{% extends "folio/base.html" %}

{% block extrahead %}
  <meta name="theme-color" content="#0a0a0a">
{% endblock %}
```

Templates are [minijinja](https://docs.rs/minijinja/), which covers most of Jinja.
