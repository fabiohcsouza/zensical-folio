"""Folio: a documentation theme for Zensical."""

from pathlib import Path
from types import SimpleNamespace

# Zensical takes the folder of `__file__` and copies all in it: theme/ must hold no Python.
theme = SimpleNamespace(__file__=str(Path(__file__).parent / "theme" / "mkdocs_theme.yml"))
