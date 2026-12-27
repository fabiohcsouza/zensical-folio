---
title: My app
description: A home page with a picture of the app.
template: home.html
home:
  name: My app
  buttons:
    - { label: Download, href: ../../install/ }
    - { label: Read the docs, href: ../component/ }
  picture:
    light: assets/images/docs-light.png
    dark: assets/images/docs-dark.png
    alt: The main window
  highlights_title: What it does
  highlights:
    - { icon: lucide/zap, title: Fast, text: Opens in under a second. }
    - { icon: lucide/lock, title: Private, text: Your files stay on your machine. }
    - { icon: lucide/refresh-cw, title: Up to date, text: Updates itself. }
  install: uv tool install my-app
---
