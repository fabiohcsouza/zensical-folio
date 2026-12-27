---
title: Folio
description: Um tema de documentação para o Zensical, no estilo das docs do shadcn.
template: home.html
home:
  buttons:
    - { label: Instalar, href: install/, icon: lucide/rocket }
    - { label: GitHub, href: "https://github.com/fabiohcsouza/zensical-folio", icon: fontawesome/brands/github }
  terminal:
    - "$ cat zensical.toml"
    - "[project]"
    - "site_name = \"Meu projeto\""
    - "[project.theme]"
    - "name = \"folio\""
    - "$ uv run zensical serve"
  highlights:
    - icon: lucide/panel-left
      title: Navegação
      text: Menu em grupos, caminho da página, lista de títulos, anterior e próxima.
    - icon: lucide/sun-moon
      title: Aparência
      text: Claro, escuro ou do sistema, sete cores de destaque, densidade e tamanho do texto.
    - icon: lucide/shield-check
      title: Sem terceiros
      text: Fontes, scripts e ícones ficam no próprio site.
  install:
    - { label: uv, command: 'uv add --dev zensical-folio' }
    - { label: pip, command: 'pip install zensical-folio' }
---
