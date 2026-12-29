"""Write the repository's numbers where the theme can read them at build time.

    python -m zensical_folio.facts [zensical.toml ...]

The numbers go to `partials/folio/facts.html` in the project's `custom_dir`, which layers
over the empty one of the theme. A missing number is left out; nothing here fails a build.
Pages may write `%%VERSION%%`, `%%SIZE:<asset>%%` and `%%SHA256:<asset>%%`: the theme fills
them from the latest release.
"""

import json
import os
import re
import sys
import tomllib
import urllib.error
import urllib.request
from pathlib import Path

API = "https://api.github.com/repos/"
# The tag comes from outside and ends up in a template: plain version characters only.
VERSION = re.compile(r"[\w.+-]{1,32}", re.ASCII)
SHA256 = re.compile(r"[0-9a-f]{64}")


def short(count: object) -> str | None:
    """1200 -> "1.2k". Zero or anything that is not a count gives None."""
    if not isinstance(count, int) or count <= 0:
        return None
    for limit, size, unit in ((999_950, 1_000_000, "M"), (1000, 1000, "k")):
        if count >= limit:
            return f"{count / size:.1f}".removesuffix(".0") + unit
    return str(count)


def size(count: int) -> str:
    """22733652 -> "22.7 MB". Bytes below a thousand stay bytes."""
    if count < 1000:
        return f"{count} B"
    for limit, unit in ((1_000_000_000, "GB"), (1_000_000, "MB"), (1000, "KB")):
        if count >= limit:
            return f"{count / limit:.1f}".removesuffix(".0") + f" {unit}"
    raise AssertionError  # every count is below 1000 or reaches a unit


def fetch(url: str) -> dict:
    """GET a JSON object from the GitHub API; {} if it cannot be had."""
    request = urllib.request.Request(
        url, headers={"Accept": "application/vnd.github+json", "User-Agent": "zensical-folio"}
    )
    if token := os.environ.get("GITHUB_TOKEN"):
        request.add_unredirected_header("Authorization", f"Bearer {token}")
    try:
        with urllib.request.urlopen(request, timeout=15) as response:
            return json.load(response)
    except (urllib.error.URLError, OSError, ValueError) as error:
        print(f"folio: warning: {url}: {error}", file=sys.stderr)
        return {}


def assets(release: dict) -> dict[str, dict[str, str]]:
    """The files of a release by name: size and sha256, each only when it is known."""
    found = {}
    for asset in release.get("assets") or []:
        name, count = asset.get("name"), asset.get("size")
        if not isinstance(name, str) or not isinstance(count, int):
            continue
        entry = {"size": size(count)} if count >= 0 else {}
        digest = str(asset.get("digest") or "").removeprefix("sha256:")
        if SHA256.fullmatch(digest):
            entry["sha256"] = digest
        if entry:
            found[name] = entry
    return found


def gather(repo: str) -> dict[str, object]:
    """The facts of `owner/repo` that exist: version, stars, forks, release assets."""
    info = fetch(API + repo)
    release = fetch(f"{API}{repo}/releases/latest") if info else {}
    tag = str(release.get("tag_name") or "")
    version = re.sub(r"^v(?=\d)", "", tag)
    facts = {
        "version": version if VERSION.fullmatch(version) else None,
        "stars": short(info.get("stargazers_count")),
        "forks": short(info.get("forks_count")),
        "assets": assets(release),
    }
    return {name: value for name, value in facts.items() if value}


def write(config: Path) -> None:
    project = tomllib.loads(config.read_text(encoding="utf-8")).get("project", {})
    github = project.get("extra", {}).get("folio", {}).get("github", "")
    repo = github.removeprefix("https://github.com/").strip("/")
    custom_dir = project.get("theme", {}).get("custom_dir")
    if not re.fullmatch(r"[\w.-]+/[\w.-]+", repo):
        print(f'folio: warning: {config}: no extra.folio.github = "owner/repo"', file=sys.stderr)
        return
    if not custom_dir:
        print(f"folio: warning: {config}: set project.theme.custom_dir", file=sys.stderr)
        return
    target = config.parent / custom_dir / "partials" / "folio" / "facts.html"
    target.parent.mkdir(parents=True, exist_ok=True)
    facts = gather(repo)
    target.write_text(
        "{#- Written by python -m zensical_folio.facts: not for git. -#}\n"
        f"{{% set facts = {json.dumps(facts)} %}}\n",
        encoding="utf-8",
    )
    print(f"folio: {repo}: {facts or 'no numbers'} -> {target}")


def main(paths: list[str]) -> int:
    for path in paths or ["zensical.toml"]:
        try:
            write(Path(path))
        except (OSError, ValueError) as error:
            print(f"folio: warning: {path}: {error}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
