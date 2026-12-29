---
description: Installers for Windows, macOS and Linux, and other ways to get the app.
tokens: true
---

# Download

My app %%VERSION%%. [All releases and notes](https://github.com/example/my-app/releases) and the
checksums of the files: [SHA256SUMS](https://github.com/example/my-app/releases/download/v%%VERSION%%/SHA256SUMS).

## Installers

<div class="grid cards cols-3" markdown>

-   :fontawesome-brands-windows: **Windows** <span class="folio-info" tabindex="0" role="note" aria-label="Windows 10 or newer. The portable ZIP needs no installation: run the .exe from any folder." data-tip="Windows 10 or newer. The portable ZIP needs no installation: run the .exe from any folder.">:lucide-info:</span>

    [Download .msi](https://github.com/example/my-app/releases/download/v%%VERSION%%/my-app-%%VERSION%%.msi){ .md-button .md-button--primary } [Portable .zip](https://github.com/example/my-app/releases/download/v%%VERSION%%/my-app-%%VERSION%%.zip){ .md-button }

-   :fontawesome-brands-apple: **macOS** <span class="folio-info" tabindex="0" role="note" aria-label="13 or newer, Apple silicon. On an Intel Mac, build from source." data-tip="13 or newer, Apple silicon. On an Intel Mac, build from source.">:lucide-info:</span>

    [Download .dmg](https://github.com/example/my-app/releases/download/v%%VERSION%%/my-app-%%VERSION%%-macos-apple-silicon.dmg){ .md-button .md-button--primary }

-   :fontawesome-brands-linux: **Linux** <span class="folio-info" tabindex="0" role="note" aria-label="x86_64. Make the file executable before running it: chmod +x my-app.AppImage." data-tip="x86_64. Make the file executable before running it: chmod +x my-app.AppImage.">:lucide-info:</span>

    [Download .AppImage](https://github.com/example/my-app/releases/download/v%%VERSION%%/my-app-%%VERSION%%-x86_64.AppImage){ .md-button .md-button--primary }

</div>

## Verify

Compare the file's SHA256 with the hash of the same name in
[SHA256SUMS](https://github.com/example/my-app/releases/download/v%%VERSION%%/SHA256SUMS).

=== "Linux"

    ```bash
    sha256sum --ignore-missing -c SHA256SUMS
    ```

=== "macOS"

    ```bash
    shasum -a 256 my-app-%%VERSION%%-macos-apple-silicon.dmg
    ```

=== "Windows"

    ```powershell
    Get-FileHash .\my-app-*.msi -Algorithm SHA256
    ```

The files are not signed, so the system warns the first time: [First run](install.md#first-run).

## Other ways

=== "uv"

    With [uv](https://docs.astral.sh/uv/) and Python 3.12 or newer:

    ```bash
    uvx my-app                       # run it
    uv tool install my-app           # or keep it installed
    uvx my-app@latest                # the newest release
    ```

    Not released yet, from the `dev` branch:

    ```bash
    uvx --from git+https://github.com/example/my-app@dev my-app
    ```

=== "Source"

    ```bash
    git clone https://github.com/example/my-app
    cd my-app
    uv sync
    uv run my-app
    ```

=== "Arch"

    The project's `PKGBUILD` installs the AppImage of the release:

    ```bash
    curl -fsSL --create-dirs -o ~/my-app-bin/PKGBUILD https://raw.githubusercontent.com/example/my-app/dev/packaging/aur/PKGBUILD
    makepkg -si -D ~/my-app-bin
    ```

Next: [Install](install.md) for requirements and extras.
