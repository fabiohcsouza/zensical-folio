"""Every accent and base colour in tokens.css stays readable in light and dark."""

import re
from pathlib import Path

import pytest

import zensical_folio

CSS = Path(zensical_folio.theme.__file__).parent / "assets" / "folio" / "css" / "tokens.css"
SHEET = CSS.read_text(encoding="utf-8")
TEXT = 4.5  # WCAG AA, normal text
RING = 3.0  # WCAG AA, the focus ring


def variables(selector: str) -> dict[str, str]:
    found = re.search(rf"^{re.escape(selector)} \{{(.*?)^\}}", SHEET, re.M | re.S)
    assert found, selector
    return dict(re.findall(r"(--[\w-]+): ([^;]+);", found.group(1)))


def rgb(colour: str) -> list[float]:
    digits = colour.lstrip("#")
    if len(digits) == 3:
        digits = "".join(d * 2 for d in digits)
    return [int(digits[i : i + 2], 16) / 255 for i in (0, 2, 4)]


def over(colour: str, below: list[float]) -> list[float]:
    """A #rrggbbaa fill as it looks on a background."""
    alpha = int(colour[7:9], 16) / 255
    return [a * alpha + b * (1 - alpha) for a, b in zip(rgb(colour), below, strict=True)]


def luminance(channels: list[float]) -> float:
    r, g, b = (c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def ratio(a: list[float], b: list[float]) -> float:
    high, low = sorted((luminance(a), luminance(b)), reverse=True)
    return (high + 0.05) / (low + 0.05)


def base(name: str, dark: bool) -> dict[str, str]:
    scheme = '[data-md-color-scheme="slate"]' if dark else "[data-md-color-scheme]"
    neutral = variables(scheme)
    if name == "neutral":
        return neutral
    return neutral | variables(f':where(:root:has(meta[content~="base-{name}"])) {scheme}')


BASES = ["neutral", *sorted(set(re.findall(r'content~="base-(\w+)"', SHEET)))]
ACCENTS = {
    name: (light, dark)
    for name, light, dark in re.findall(
        r'data-folio-accent="(\w+)"\] \{ --al: (#\w+); --ad: (#\w+); \}', SHEET
    )
}


def test_the_sheet_has_every_base_and_accent() -> None:
    assert BASES == ["neutral", "gray", "slate", "stone", "zinc"]
    assert sorted(ACCENTS) == ["blue", "green", "orange", "pink", "red", "violet", "yellow"]


@pytest.mark.parametrize("dark", [False, True], ids=["light", "dark"])
@pytest.mark.parametrize("name", BASES)
def test_text_and_accents_are_readable(name: str, dark: bool) -> None:
    colours = base(name, dark)
    page = rgb(colours["--page"])
    # Page, code, and the neutral fill under the current item.
    backgrounds = [page, rgb(colours["--solid"]), over(colours["--fill"], page)]
    for background in backgrounds:
        assert ratio(rgb(colours["--text"]), background) >= TEXT
        assert ratio(rgb(colours["--muted"]), background) >= TEXT
        # The label on the primary button is --page, so the page case covers it.
        for accent, pair in ACCENTS.items():
            assert ratio(rgb(pair[dark]), background) >= TEXT, accent
    # The default ring is the fallback in --focus; an accent's ring is the accent.
    ring = re.search(r"var\(--a[ld], (#\w+)\)", colours["--focus"])
    assert ring
    for background in backgrounds:
        assert ratio(rgb(ring.group(1)), background) >= RING
