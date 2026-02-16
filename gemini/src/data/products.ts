export interface Variant {
  id: string;
  color: string;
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
  variants: Variant[];
}

export const products: Product[] = [
  {
    id: "1",
    slug: "minimalist-watch-gold",
    name: "Classic Gold Watch",
    description: "A timeless timepiece with a minimalist gold face and premium leather strap. Perfect for any occasion.",
    images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"],
    price_cents: 19500,
    currency: "USD",
    inventory_count: 50,
    variants: [
      { id: "v1-black", color: "Black Leather", inventory_count: 20 },
      { id: "v1-brown", color: "Brown Leather", inventory_count: 30 }
    ]
  },
  {
    id: "2",
    slug: "silk-scarf-emerald",
    name: "Emerald Silk Scarf",
    description: "Hand-woven silk scarf featuring a deep emerald hue and subtle geometric patterns.",
    images: ["https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80"],
    price_cents: 8500,
    currency: "USD",
    inventory_count: 25,
    variants: [
      { id: "v2-emerald", color: "Emerald", inventory_count: 15 },
      { id: "v2-teal", color: "Teal", inventory_count: 10 }
    ]
  },
  {
    id: "3",
    slug: "ceramic-vase-matte",
    name: "Matte Ceramic Vase",
    description: "Sculptural ceramic vase with a unique matte finish. A centerpiece for the modern home.",
    images: ["https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=800&q=80"],
    price_cents: 6500,
    currency: "USD",
    inventory_count: 40,
    variants: [
      { id: "v3-white", color: "Stone White", inventory_count: 20 },
      { id: "v3-charcoal", color: "Charcoal", inventory_count: 20 }
    ]
  },
  {
    id: "4",
    slug: "leather-tote-bag",
    name: "Essential Leather Tote",
    description: "Spacious and durable, this full-grain leather tote is designed for the modern professional.",
    images: ["https://images.unsplash.com/photo-1544816153-16ad46f4ff10?w=800&q=80"],
    price_cents: 25000,
    currency: "USD",
    inventory_count: 15,
    variants: [
      { id: "v4-tan", color: "Tan", inventory_count: 8 },
      { id: "v4-black", color: "Black", inventory_count: 7 }
    ]
  },
  {
    id: "5",
    slug: "scented-candle-sandalwood",
    name: "Sandalwood & Bergamot Candle",
    description: "Hand-poured soy wax candle with a calming woodsy scent and a slow, clean burn.",
    images: ["https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=800&q=80"],
    price_cents: 3200,
    currency: "USD",
    inventory_count: 100,
    variants: [
      { id: "v5-std", color: "Standard", inventory_count: 100 }
    ]
  },
  {
    id: "6",
    slug: "linen-bedding-set",
    name: "Pure Linen Bedding Set",
    description: "Breathable, soft, and naturally textured linen for the ultimate night's sleep.",
    images: ["https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80"],
    price_cents: 21000,
    currency: "USD",
    inventory_count: 10,
    variants: [
      { id: "v6-white", color: "Cloud White", inventory_count: 5 },
      { id: "v6-grey", color: "Fog Grey", inventory_count: 5 }
    ]
  },
  {
    id: "7",
    slug: "marble-serving-tray",
    name: "Carrara Marble Tray",
    description: "Solid Carrara marble tray with unique veining. Perfect for serving or organizing.",
    images: ["https://images.unsplash.com/photo-1590736704728-f4730bb3c3af?w=800&q=80"],
    price_cents: 12000,
    currency: "USD",
    inventory_count: 12,
    variants: [
      { id: "v7-white", color: "White Marble", inventory_count: 12 }
    ]
  },
  {
    id: "8",
    slug: "merino-wool-throw",
    name: "Merino Wool Throw",
    description: "Ultra-soft merino wool throw blanket, perfect for cozying up on the sofa.",
    images: ["https://images.unsplash.com/photo-1580302232304-26910a33ad43?w=800&q=80"],
    price_cents: 14500,
    currency: "USD",
    inventory_count: 30,
    variants: [
      { id: "v8-oat", color: "Oatmeal", inventory_count: 15 },
      { id: "v8-navy", color: "Navy", inventory_count: 15 }
    ]
  },
  {
    id: "9",
    slug: "brass-desk-lamp",
    name: "Mid-Century Brass Lamp",
    description: "Adjustable desk lamp with a brushed brass finish and a minimalist silhouette.",
    images: ["https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=800&q=80"],
    price_cents: 17500,
    currency: "USD",
    inventory_count: 8,
    variants: [
      { id: "v9-brass", color: "Brass", inventory_count: 8 }
    ]
  },
  {
    id: "10",
    slug: "glass-carafe-set",
    name: "Hand-Blown Glass Carafe",
    description: "Elegant glass carafe with two matching tumblers. Minimalist design for any table.",
    images: ["https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=800&q=80"],
    price_cents: 7500,
    currency: "USD",
    inventory_count: 20,
    variants: [
      { id: "v10-clear", color: "Clear", inventory_count: 15 },
      { id: "v10-smoke", color: "Smoke", inventory_count: 5 }
    ]
  }
];
