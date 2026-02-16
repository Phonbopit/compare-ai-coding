# AESTHETE - Minimalist E-commerce UI

A high-end, UI-only e-commerce prototype built with **Astro 5**, **Tailwind CSS v4**, and **Preact**.

## ✨ Features

- **Astro 5**: Modern static site generation with the latest features.
- **Tailwind CSS v4**: Using the new `@theme` configuration in CSS and Vite-native processing.
- **Preact Islands**: Lightweight interactivity for cart management and product selection.
- **Nanostores**: Reactive state management with `localStorage` persistence.
- **Minimalist Aesthetic**: Luxury-focused design with high-quality typography and whitespace.
- **Responsive**: Fully optimized for mobile, tablet, and desktop.

## 📁 Structure

- `src/data/products.ts`: Source of truth for product data.
- `src/stores/cart.ts`: Cart state logic using Nanostores.
- `src/components/`: Mix of Astro components and Preact islands.
- `src/pages/`: Dynamic routing for products and dedicated cart page.

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.17.1, v20.3.0, or higher)
- [npm](https://www.npmjs.com/)

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

The build output will be in the `dist/` directory, ready for deployment to any static host (Vercel, Netlify, GitHub Pages, etc.).

## 🛠 Tech Stack

- **Framework**: [Astro 5](https://astro.build/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Interactivity**: [Preact](https://preactjs.com/)
- **State**: [Nanostores](https://github.com/nanostores/nanostores)
