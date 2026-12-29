"""Build a small project with the theme and check what comes out."""

import json
import re
import subprocess
import sys
import tomllib
from pathlib import Path

import pytest

import zensical_folio

THEME = Path(zensical_folio.theme.__file__).parent
REPO = Path(__file__).parents[1]
# A URL a browser would fetch on its own: src, a stylesheet or preload link, url(), fetch().
FETCHED = re.compile(
    r"""(?:\bsrc=["']?|<link\b[^>]*rel=["']?(?:stylesheet|preload|preconnect)[^>]*href=["']?"""
    r"""|\burl\(\s*["']?|\bfetch\(\s*["']|@import\s+["'])(?:https?:)?//""",
    re.IGNORECASE,
)

CONFIG = """
[project]
site_name = "Check"
site_url = "https://example.github.io/check/"
repo_url = "https://github.com/example/check"

nav = [{ "Home" = "index.md" }, { "Changelog" = "https://example.com/changelog" }]

[project.theme]
name = "folio"
custom_dir = "overrides"

[project.extra.folio]
github = "example/check"
pypi = "check"
"""

PAGE = """---
description: A lead line.
---

# Title

```mermaid
graph TD; a --> b
```
"""


def build(
    root: Path,
    extra: str = "",
    facts: str = '{% set facts = {"stars": "1.2k"} %}',
    page: str = PAGE,
) -> Path:
    (root / "docs").mkdir()
    (root / "zensical.toml").write_text(CONFIG + extra, encoding="utf-8")
    partial = root / "overrides" / "partials" / "folio" / "facts.html"
    partial.parent.mkdir(parents=True)
    partial.write_text(facts, encoding="utf-8")
    (root / "docs" / "index.md").write_text(page, encoding="utf-8")
    subprocess.run(
        [sys.executable, "-m", "zensical", "build", "--strict"], cwd=root, check=True, timeout=300
    )
    return root / "site"


def test_build_has_theme_assets_and_fetches_nothing_from_elsewhere(tmp_path: Path) -> None:
    site = build(tmp_path)
    # Zensical copies the whole theme folder: no Python may sit in it.
    assert not [*site.rglob("*.py*"), *site.rglob("__pycache__")]
    for asset in THEME.joinpath("assets").rglob("*"):
        if asset.is_file():
            assert (site / asset.relative_to(THEME)).is_file(), asset

    page = (site / "index.html").read_text(encoding="utf-8")
    version = tomllib.loads((REPO / "pyproject.toml").read_text(encoding="utf-8"))
    query = f"?v={version['project']['version']}"
    assert f"assets/folio/css/tokens.css{query}" in page
    assert f"assets/folio/js/folio.js{query}" in page
    assert '<p class="folio-lead">A lead line.</p>' in page
    # Neither of the two things that make the built-in script call another server.
    assert 'data-md-component="source"' not in page
    assert 'class="mermaid"' not in page
    assert 'href="https://github.com/example/check"' in page
    assert 'href="https://pypi.org/project/check/"' in page
    assert "1.2k" in page
    # The footer's project column, and its attribution (generator is not false here).
    assert 'href="https://github.com/example/check/releases"' in page
    assert 'href="https://github.com/example/check/issues"' in page
    assert "Made with" in page
    # The next page of the menu is another site: no prefetch, no pager entry.
    assert 'rel="next" href="http' not in page
    assert "folio-pager__next" not in page

    ours = [*site.rglob("*.html"), *site.joinpath("assets", "folio").rglob("*.[cj]*s")]
    for file in ours:
        found = FETCHED.search(file.read_text(encoding="utf-8"))
        assert not found, f"{file}: {found.group()}"


def test_page_tokens_come_from_the_latest_release(tmp_path: Path) -> None:
    sha = "a" * 64
    facts = (
        "{% set facts = "
        + json.dumps(
            {"version": "1.2.3", "assets": {"app-1.2.3.msi": {"size": "22.7 MB", "sha256": sha}}}
        )
        + " %}"
    )
    page = (
        "---\ntokens: true\n---\n\n"
        "# Title\n\n"
        "Version %%VERSION%%. "
        "[%%SIZE:app-%%VERSION%%.msi%%](https://example.com/app-%%VERSION%%.msi)\n\n"
        "SHA256: %%SHA256:app-%%VERSION%%.msi%% and %%SIZE:missing.zip%%\n\n"
        "```bash\ncp app-%%VERSION%%.msi /tmp\n```\n"
    )
    site = build(tmp_path, facts=facts, page=page)
    text = (site / "index.html").read_text(encoding="utf-8")
    assert "Version 1.2.3." in text
    assert "22.7 MB" in text
    assert "app-1.2.3.msi" in text
    assert "SHA256: aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa and" in text
    assert "%%SIZE:missing.zip%%" in text
    assert "cp app-1.2.3.msi /tmp" in re.sub(r"<[^>]+>", "", text)

    # Without tokens: true the page keeps the tokens as written, as the docs that explain them do.
    other = tmp_path / "other"
    other.mkdir()
    site = build(other, facts=facts, page="# Title\n\nVersion %%VERSION%%.\n")
    assert "%%VERSION%%" in (site / "index.html").read_text(encoding="utf-8")


def test_own_mermaid_keeps_the_diagram_and_loads_it_before_the_built_in_script(
    tmp_path: Path,
) -> None:
    site = build(tmp_path, 'mermaid = "assets/mermaid.min.js"\n')
    page = (site / "index.html").read_text(encoding="utf-8")
    assert 'class="mermaid"' in page
    stand_in = page.index("window.mermaid || (window.mermaid =")
    assert page.index("assets/mermaid.min.js") < stand_in < page.index("assets/javascripts/bundle")


def test_generator_false_hides_the_made_with_line(tmp_path: Path) -> None:
    site = build(tmp_path, "\n[project.extra]\ngenerator = false\n")
    page = (site / "index.html").read_text(encoding="utf-8")
    assert "Made with" not in page
    # The rest of the footer stays.
    assert 'href="https://github.com/example/check/releases"' in page


@pytest.mark.parametrize(
    ("options", "expected"),
    [
        ('accent = "violet"\ndensity = "compact"\nbase = "slate"\nradius = 0',
         "accent-violet density-compact base-slate radius-0"),
        ('accent = "green"\ndensity = "large"\nbase = "gray"\nradius = 0.625',
         "accent-green density-large base-gray radius-625"),
        ('accent = "teal"\ndensity = 3\nbase = "Slate"\nradius = 0.42', ""),
    ],
)  # fmt: skip
def test_appearance_options_reach_the_page_and_unknown_ones_are_dropped(
    tmp_path: Path, options: str, expected: str
) -> None:
    site = build(tmp_path, f"\n[project.extra.folio.appearance]\n{options}\n")
    page = (site / "index.html").read_text(encoding="utf-8")
    found = re.search(r'<meta name="folio-appearance" content="([^"]*)"', page)
    assert found
    assert found.group(1).strip() == expected
    assert 'id="folio-look"' in page
    for width in ("compact", "normal", "wide"):
        assert f'name="folio-width" value="{width}"' in page


def test_home_terminal_hides_text_only_through_an_animation() -> None:
    css = THEME / "assets/folio/css"
    home = (css / "home.css").read_text(encoding="utf-8")
    assert "animation: folio-type" in home
    assert home.count("visibility: hidden") == 1  # keyframe only: without animation, all shows
    assert "animation: none !important" in (css / "appearance.css").read_text(encoding="utf-8")


def test_diagram_colours_that_paint_text_stay_readable() -> None:
    css = (THEME / "assets/folio/css/tokens.css").read_text(encoding="utf-8")
    assert "--md-mermaid-node-fg-color: transparent;" in css
    assert "--md-mermaid-sequence-number-bg-color: var(--text);" in css
    assert "--md-mermaid-sequence-number-fg-color: var(--page);" in css
    assert "--md-mermaid-sequence-label-fg-color: var(--text);" in css


def test_home_pictures_become_a_slideshow(tmp_path: Path) -> None:
    site = build(tmp_path)
    home = (THEME / "partials/home/hero.html").read_text(encoding="utf-8")
    assert "home.pictures" in home and "folio-slides" in home
    assert (site / "assets/folio/js/slides.js").is_file()
    assert "assets/folio/js/slides.js" in (site / "index.html").read_text(encoding="utf-8")


def test_home_code_moves_the_first_block_to_the_hero() -> None:
    home = (THEME / "home.html").read_text(encoding="utf-8")
    hero = (THEME / "partials/home/hero.html").read_text(encoding="utf-8")
    assert "home.code" in home and "folio-terminal" in hero and "data-painted" in hero


def test_home_with_sidebar_keeps_the_menu() -> None:
    home = (THEME / "home.html").read_text(encoding="utf-8")
    css = (THEME / "assets/folio/css/home.css").read_text(encoding="utf-8")
    assert "folio-home--sidebar" in home and ":not(.folio-home--sidebar)" in css


def test_home_has_an_empty_place_for_a_block_of_your_own(tmp_path: Path) -> None:
    partial = tmp_path / "overrides" / "partials" / "home" / "extra.html"
    partial.parent.mkdir(parents=True)
    partial.write_text('<p id="own">{{ home.title }}</p>', encoding="utf-8")
    front = "---\ntemplate: home.html\nhome:\n  title: Mine\n---\n"
    (tmp_path / "docs").mkdir()
    (tmp_path / "docs" / "index.md").write_text(front, encoding="utf-8")
    (tmp_path / "zensical.toml").write_text(CONFIG, encoding="utf-8")
    subprocess.run(
        [sys.executable, "-m", "zensical", "build", "--strict"],
        cwd=tmp_path,
        check=True,
        timeout=300,
    )
    assert '<p id="own">Mine</p>' in (tmp_path / "site" / "index.html").read_text(encoding="utf-8")
