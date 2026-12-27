---
description: A workflow for GitHub Pages.
---

# Publish

This workflow builds the site on every push to `master` and once a week, so the release,
stars and forks stay current. Set Pages to "GitHub Actions" in the repository's settings.

```mermaid
flowchart LR
  push[Push or schedule] --> facts["Facts: release, stars, forks"]
  facts --> build[zensical build]
  build --> artifact[Pages artifact]
  artifact --> deploy[Deploy]
```

```yaml title=".github/workflows/docs.yml"
name: docs

on:
  push:
    branches: [master]
  schedule:
    - cron: "17 5 * * 1"
  workflow_dispatch:

permissions:
  contents: read

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: astral-sh/setup-uv@v10.4.2
      - run: uv sync --locked
      - run: uv run python -m zensical_folio.facts
        env:
          GITHUB_TOKEN: ${{ github.token }}
      - run: uv run zensical build --strict
      - uses: actions/upload-pages-artifact@v5
        with:
          path: site

  deploy:
    needs: build
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/deploy-pages@v5
        id: deployment
```

## After a release

The header shows the release known at build time, so build the site again once the GitHub
release exists:

```bash
gh workflow run docs.yml --ref master
```

A workflow that creates the release can end with that step. Its job needs `actions: write`:

```yaml
- run: gh workflow run docs.yml --ref master --repo "$GITHUB_REPOSITORY"
  env:
    GH_TOKEN: ${{ github.token }}
```

A `release` trigger is not enough: it runs on the tag, which the `github-pages` environment
rejects by default.
