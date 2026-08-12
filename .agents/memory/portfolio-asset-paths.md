---
name: Portfolio public asset paths
description: How static images/assets are referenced in the portfolio web app
---

Files placed in `artifacts/portfolio/public/images/` are referenced in JSX as root-relative paths like `/images/superops/ticket-widget.png` — **not** prefixed with `/portfolio/`.

**Why:** Vite resolves the BASE_PATH env var at build/serve time, so `public/` assets are automatically served at the correct path. The same pattern is used for the hero video (`/hero-bg-luma-clean.mp4`) and Kissflow case study images (`/case-study/new-page-builder.jpg`).

**How to apply:** When adding any new static asset to the portfolio, put it in `artifacts/portfolio/public/` and reference it with a `/`-prefixed path.
