---
description: Adicione o pacote e escolha o tema.
---

# Instalação

Precisa do Python 3.11 ou mais novo. O Zensical é instalado junto.

## Adicionar o pacote

=== "uv"

    ```bash
    uv add --dev zensical-folio
    ```

=== "pip"

    ```bash
    pip install zensical-folio
    ```

## Escolher o tema

No `zensical.toml`, na raiz do projeto:

```toml title="zensical.toml"
[project]
site_name = "Meu projeto"
site_url = "https://example.github.io/meu-projeto/"

[project.theme]
name = "folio"
language = "pt-BR"
```

## Gerar o site

=== "uv"

    ```bash
    uv run zensical serve
    uv run zensical build --strict
    ```

=== "pip"

    ```bash
    zensical serve
    zensical build --strict
    ```
