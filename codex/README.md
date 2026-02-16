# Astro UI Shop

UI-only e-commerce storefront built with Astro 5, Tailwind CSS v4 (`@theme` in `global.css`), and Preact islands.

## Features

- Landing page (`/`) with hero and featured product grid
- Product page (`/products/[slug]`) with image gallery, price, description, stock status, color variants, quantity, and add-to-cart
- Cart page (`/cart`) with quantity controls, remove item, subtotal, and disabled checkout placeholder
- Product and variant catalog in `src/data/products.ts`
- Cart state via `nanostores` with `localStorage` persistence
- Header cart count as a Preact island
- Fully static output (`dist/`) for deployment on any static host

## Tech Stack

- Astro 5
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Preact islands
- nanostores + @nanostores/preact
- TypeScript

## Install

```bash
bun install
```

## Run in Development

```bash
bun run dev
```

## Build for Production

```bash
bun run build
```

Build output is generated in:

```txt
dist/
```

## Preview Production Build

```bash
bun run preview
```

## Deployment

Deploy the contents of `dist/` to any static host, including:

- Netlify
- Cloudflare Pages
- GitHub Pages
- Vercel (static deployment)
