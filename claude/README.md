# AstroShop

UI-only e-commerce site built with Astro 5, Tailwind CSS v4, and Preact islands.

## Getting Started

```bash
bun install
bun dev        # http://localhost:4321
```

## Build & Preview

```bash
bun run build    # outputs to dist/
bun run preview  # preview the build locally
```

## Deploy

Upload the `dist/` folder to any static hosting provider (Netlify, Vercel, Cloudflare Pages, etc.).

## Stack

- **Astro 5** — static site generation
- **Tailwind CSS v4** — styling via `@tailwindcss/vite` plugin
- **Preact** — interactive islands (cart, gallery, product detail)
- **nanostores** — lightweight state management with localStorage persistence
