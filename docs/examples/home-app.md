---
title: My app
description: A home page with pictures of the app.
template: home.html
home:
  sidebar: true
  name: My app
  buttons:
    - { label: Get started, href: ../getting-started/, icon: lucide/rocket }
    - { label: API, href: ../api/, icon: lucide/code }
    - { label: GitHub, href: "https://github.com/example/my-app", icon: fontawesome/brands/github }
  pictures:
    - { light: assets/images/docs-light.png, dark: assets/images/docs-dark.png, alt: A documentation page, caption: A documentation page. }
    - { light: assets/images/home-light.png, dark: assets/images/home-dark.png, alt: The home page, caption: The home page. }
  highlights_title: What it does
  highlights:
    - { icon: lucide/zap, title: Fast, text: Opens in under a second. }
    - { icon: lucide/lock, title: Private, text: Your files stay on your machine. }
    - { icon: lucide/refresh-cw, title: Up to date, text: Updates itself. }
  install: uv tool install my-app
---
