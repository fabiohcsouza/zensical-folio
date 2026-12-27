---
description: Adicione o pacote ao projeto e diga o nome do tema.
---

# Instalação

O Folio pede Python 3.11 ou mais novo e instala o Zensical junto.

## Adicionar o pacote

=== "uv"

    ```bash
    uv add --dev "zensical-folio @ git+https://github.com/fabiohcsouza/zensical-folio@v0.0.1"
    ```

=== "pip"

    ```bash
    pip install "zensical-folio @ git+https://github.com/fabiohcsouza/zensical-folio@v0.0.1"
    ```

## Escolher o tema

Um `zensical.toml` na raiz do projeto é o bastante:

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
