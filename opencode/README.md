# E-Commerce UI

A static e-commerce site built with Astro 5, Tailwind CSS v4, and Preact islands.

## Features

- Landing page with hero + featured products grid
- Product detail pages with image gallery, variant selector, quantity controls
- Cart with localStorage persistence
- Clean, responsive UI

## Install

```bash
bun install
```

## Development

```bash
bun dev
```

Open http://localhost:4321

## Build

```bash
bun run build
```

Outputs to `dist/` for deployment to any static host (Netlify, Vercel, Cloudflare Pages, etc.)

## Preview Production Build

```bash
bun run preview
```

## Tech Stack

- **Astro 5** - Static site generator
- **Tailwind CSS v4** - Utility-first CSS with `@theme` configuration
- **Preact** - Interactive islands (cart, add-to-cart)
- **Nanostores** - State management with localStorage persistence
