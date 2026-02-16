export interface ProductVariant {
  id: string;
  color: string;
  colorHex: string;
  inventory_count: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  images: string[];
  price_cents: number;
  currency: string;
  inventory_count: number;
  variants: ProductVariant[];
}

export const products: Product[] = [
  {
    id: 'classic-tee',
    slug: 'classic-tee',
    name: 'Classic T-Shirt',
    description: 'A comfortable, everyday essential made from 100% organic cotton. Perfect for layering or wearing on its own. Features a relaxed fit and reinforced seams for durability.',
    images: [
      'https://picsum.photos/seed/tee1/600/600',
      'https://picsum.photos/seed/tee2/600/600',
      'https://picsum.photos/seed/tee3/600/600'
    ],
    price_cents: 2999,
    currency: 'USD',
    inventory_count: 150,
    variants: [
      { id: 'tee-white', color: 'White', colorHex: '#ffffff', inventory_count: 50 },
      { id: 'tee-black', color: 'Black', colorHex: '#1a1a1a', inventory_count: 60 },
      { id: 'tee-navy', color: 'Navy', colorHex: '#1e3a5f', inventory_count: 40 }
    ]
  },
  {
    id: 'premium-hoodie',
    slug: 'premium-hoodie',
    name: 'Premium Hoodie',
    description: 'Ultra-soft fleece hoodie with a brushed interior. Features a spacious kangaroo pocket, ribbed cuffs, and an adjustable drawstring hood. Perfect for cool weather.',
    images: [
      'https://picsum.photos/seed/hoodie1/600/600',
      'https://picsum.photos/seed/hoodie2/600/600',
      'https://picsum.photos/seed/hoodie3/600/600'
    ],
    price_cents: 7999,
    currency: 'USD',
    inventory_count: 85,
    variants: [
      { id: 'hoodie-gray', color: 'Heather Gray', colorHex: '#9ca3af', inventory_count: 35 },
      { id: 'hoodie-black', color: 'Black', colorHex: '#1a1a1a', inventory_count: 30 },
      { id: 'hoodie-forest', color: 'Forest Green', colorHex: '#228b22', inventory_count: 20 }
    ]
  },
  {
    id: 'urban-sneakers',
    slug: 'urban-sneakers',
    name: 'Urban Sneakers',
    description: 'Lightweight and breathable sneakers designed for all-day comfort. Features a cushioned insole, durable rubber outsole, and minimalist aesthetic that pairs with any outfit.',
    images: [
      'https://picsum.photos/seed/sneaker1/600/600',
      'https://picsum.photos/seed/sneaker2/600/600',
      'https://picsum.photos/seed/sneaker3/600/600'
    ],
    price_cents: 12999,
    currency: 'USD',
    inventory_count: 60,
    variants: [
      { id: 'sneaker-white', color: 'White', colorHex: '#fafafa', inventory_count: 25 },
      { id: 'sneaker-black', color: 'Black/White', colorHex: '#2d2d2d', inventory_count: 35 }
    ]
  },
  {
    id: 'minimalist-watch',
    slug: 'minimalist-watch',
    name: 'Minimalist Watch',
    description: 'Elegant timepiece with a clean dial and premium leather strap. Features Japanese quartz movement, scratch-resistant mineral glass, and water resistance up to 30m.',
    images: [
      'https://picsum.photos/seed/watch1/600/600',
      'https://picsum.photos/seed/watch2/600/600',
      'https://picsum.photos/seed/watch3/600/600'
    ],
    price_cents: 18999,
    currency: 'USD',
    inventory_count: 40,
    variants: [
      { id: 'watch-silver', color: 'Silver/Brown', colorHex: '#c0c0c0', inventory_count: 20 },
      { id: 'watch-gold', color: 'Gold/Black', colorHex: '#d4af37', inventory_count: 12 },
      { id: 'watch-rose', color: 'Rose Gold/Navy', colorHex: '#b76e79', inventory_count: 8 }
    ]
  },
  {
    id: 'travel-backpack',
    slug: 'travel-backpack',
    name: 'Travel Backpack',
    description: 'Versatile 30L backpack with laptop compartment, multiple organizer pockets, and water-resistant fabric. Features padded shoulder straps and a hidden anti-theft pocket.',
    images: [
      'https://picsum.photos/seed/backpack1/600/600',
      'https://picsum.photos/seed/backpack2/600/600',
      'https://picsum.photos/seed/backpack3/600/600'
    ],
    price_cents: 9999,
    currency: 'USD',
    inventory_count: 70,
    variants: [
      { id: 'backpack-black', color: 'Black', colorHex: '#1a1a1a', inventory_count: 40 },
      { id: 'backpack-olive', color: 'Olive', colorHex: '#556b2f', inventory_count: 30 }
    ]
  },
  {
    id: 'wireless-headphones',
    slug: 'wireless-headphones',
    name: 'Wireless Headphones',
    description: 'Premium over-ear headphones with active noise cancellation and 40-hour battery life. Features memory foam ear cushions, Bluetooth 5.0, and a built-in microphone.',
    images: [
      'https://picsum.photos/seed/headphones1/600/600',
      'https://picsum.photos/seed/headphones2/600/600',
      'https://picsum.photos/seed/headphones3/600/600'
    ],
    price_cents: 24999,
    currency: 'USD',
    inventory_count: 45,
    variants: [
      { id: 'headphones-black', color: 'Matte Black', colorHex: '#1f1f1f', inventory_count: 25 },
      { id: 'headphones-silver', color: 'Silver', colorHex: '#e8e8e8', inventory_count: 20 }
    ]
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function formatPrice(cents: number, currency: string): string {
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency
  });
  return formatter.format(cents / 100);
}
