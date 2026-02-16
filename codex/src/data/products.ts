export type ProductVariant = {
  id: string;
  color: string;
  inventory_count: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  images: string[];
  price_cents: number;
  currency: string;
  inventory_count: number;
  variants: ProductVariant[];
};

export const products: Product[] = [
  {
    id: 'p-aurora-tote',
    slug: 'aurora-tote',
    name: 'Aurora Carry Tote',
    description:
      'A lightweight canvas tote with reinforced straps and an internal zip pocket for daily essentials.',
    images: [
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?auto=format&fit=crop&w=1200&q=80'
    ],
    price_cents: 7800,
    currency: 'USD',
    inventory_count: 18,
    variants: [
      { id: 'v-sand', color: 'Sand', inventory_count: 7 },
      { id: 'v-moss', color: 'Moss', inventory_count: 6 },
      { id: 'v-ink', color: 'Ink', inventory_count: 5 }
    ]
  },
  {
    id: 'p-coast-shirt',
    slug: 'coast-oxford-shirt',
    name: 'Coast Oxford Shirt',
    description:
      'Soft brushed cotton oxford shirt cut for everyday wear with a tailored but relaxed fit.',
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1200&q=80'
    ],
    price_cents: 6400,
    currency: 'USD',
    inventory_count: 14,
    variants: [
      { id: 'v-cloud', color: 'Cloud', inventory_count: 8 },
      { id: 'v-stone', color: 'Stone', inventory_count: 4 },
      { id: 'v-ocean', color: 'Ocean', inventory_count: 2 }
    ]
  },
  {
    id: 'p-dune-sneaker',
    slug: 'dune-knit-sneaker',
    name: 'Dune Knit Sneaker',
    description:
      'Breathable knit sneaker with flexible sole and all-day cushioning for city walks.',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=1200&q=80'
    ],
    price_cents: 9900,
    currency: 'USD',
    inventory_count: 10,
    variants: [
      { id: 'v-ivory', color: 'Ivory', inventory_count: 4 },
      { id: 'v-char', color: 'Charcoal', inventory_count: 4 },
      { id: 'v-clay', color: 'Clay', inventory_count: 2 }
    ]
  },
  {
    id: 'p-lumen-bottle',
    slug: 'lumen-thermal-bottle',
    name: 'Lumen Thermal Bottle',
    description:
      'Double-wall stainless bottle that keeps drinks cold for 18 hours and hot for 10.',
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1611725341450-74d61f45232a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571689936114-b16146a89fdb?auto=format&fit=crop&w=1200&q=80'
    ],
    price_cents: 4200,
    currency: 'USD',
    inventory_count: 22,
    variants: [
      { id: 'v-sage', color: 'Sage', inventory_count: 9 },
      { id: 'v-coral', color: 'Coral', inventory_count: 7 },
      { id: 'v-night', color: 'Night', inventory_count: 6 }
    ]
  },
  {
    id: 'p-nova-lamp',
    slug: 'nova-desk-lamp',
    name: 'Nova Desk Lamp',
    description:
      'Matte-finish desk lamp with three dim levels and an adjustable swivel arm.',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1543198126-a8ad8e47fb22?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80'
    ],
    price_cents: 8600,
    currency: 'USD',
    inventory_count: 6,
    variants: [
      { id: 'v-pearl', color: 'Pearl', inventory_count: 3 },
      { id: 'v-olive', color: 'Olive', inventory_count: 2 },
      { id: 'v-ember', color: 'Ember', inventory_count: 1 }
    ]
  },
  {
    id: 'p-metro-wallet',
    slug: 'metro-slim-wallet',
    name: 'Metro Slim Wallet',
    description:
      'Compact leather wallet with RFID lining, six card slots, and a quick-access sleeve.',
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1552251773-2c7e3f7ddf94?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80'
    ],
    price_cents: 5400,
    currency: 'USD',
    inventory_count: 0,
    variants: [
      { id: 'v-tan', color: 'Tan', inventory_count: 0 },
      { id: 'v-black', color: 'Black', inventory_count: 0 },
      { id: 'v-rust', color: 'Rust', inventory_count: 0 }
    ]
  }
];

export const featuredProducts = products.slice(0, 4);

export const productsBySlug = new Map(products.map((product) => [product.slug, product]));
