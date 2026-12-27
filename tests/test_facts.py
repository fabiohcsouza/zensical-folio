from pathlib import Path

import pytest

from zensical_folio import facts


@pytest.mark.parametrize(
    ("count", "text"),
    [
        (7, "7"),
        (999, "999"),
        (1200, "1.2k"),
        (4000, "4k"),
        (93_900, "93.9k"),
        (999_999, "1M"),
        (0, None),
        (None, None),
    ],
)
def test_short_formats_counts_and_leaves_out_zero(count: int | None, text: str | None) -> None:
    assert facts.short(count) == text


def test_missing_data_writes_only_what_exists(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    config = tmp_path / "zensical.toml"
    config.write_text(
        '[project.theme]\ncustom_dir = "overrides"\n[project.extra.folio]\ngithub = "a/b"\n'
    )
    # A repository with stars, no forks and no release (the second request fails).
    answers = {facts.API + "a/b": {"stargazers_count": 1200, "forks_count": 0}}
    monkeypatch.setattr(facts, "fetch", lambda url: answers.get(url, {}))
    assert facts.main([str(config)]) == 0
    written = tmp_path / "overrides/partials/folio/facts.html"
    assert '{% set facts = {"stars": "1.2k"} %}' in written.read_text()

    # No network: still a success, and no number at all.
    answers.clear()
    assert facts.main([str(config)]) == 0
    assert "{% set facts = {} %}" in written.read_text()
