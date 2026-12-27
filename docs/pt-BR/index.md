---
title: Folio
description: Um tema de documentação discreto para o Zensical, o mesmo para vários projetos.
template: home.html
home:
  buttons:
    - { label: Instalar, href: install/ }
  terminal:
    - "$ cat zensical.toml"
    - "[project]"
    - "site_name = \"Meu projeto\""
    - "[project.theme]"
    - "name = \"folio\""
    - "$ uv run zensical serve"
  highlights:
    - icon: lucide/panel-left
      title: Fácil de achar
      text: Menu em grupos, caminho da página, lista de títulos e anterior e próximo.
    - icon: lucide/sun-moon
      title: Claro, escuro ou do sistema
      text: Cinzas neutros nos dois, com contraste para ler por horas.
    - icon: lucide/shield-check
      title: Nada de terceiros
      text: Fontes, scripts e ícones saem do próprio site.
  install:
    - { label: uv, command: 'uv add --dev "zensical-folio @ git+https://github.com/fabiohcsouza/zensical-folio@v0.0.1"' }
    - { label: pip, command: 'pip install "zensical-folio @ git+https://github.com/fabiohcsouza/zensical-folio@v0.0.1"' }
---
