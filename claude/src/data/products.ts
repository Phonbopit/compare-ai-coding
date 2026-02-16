export interface ProductVariant {
  id: string;
  color: string;
  hex: string;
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
    id: "1",
    slug: "alpine-backpack",
    name: "Alpine Backpack",
    description:
      "A rugged 45L backpack built for multi-day treks. Features a breathable mesh back panel, rain cover, and multiple compression straps for a secure carry.",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1581791538302-03537b9c97bf?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1546938576-6e6a64bc024c?w=600&h=600&fit=crop",
    ],
    price_cents: 12900,
    currency: "USD",
    inventory_count: 24,
    variants: [
      { id: "1-forest", color: "Forest Green", hex: "#228B22", inventory_count: 10 },
      { id: "1-slate", color: "Slate Gray", hex: "#708090", inventory_count: 8 },
      { id: "1-ember", color: "Ember Orange", hex: "#E25822", inventory_count: 6 },
    ],
  },
  {
    id: "2",
    slug: "trail-runner-shoes",
    name: "Trail Runner Shoes",
    description:
      "Lightweight trail running shoes with aggressive grip and rock plate protection. The breathable upper keeps your feet cool on long ascents.",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=600&fit=crop",
    ],
    price_cents: 14900,
    currency: "USD",
    inventory_count: 18,
    variants: [
      { id: "2-black", color: "Black", hex: "#1a1a1a", inventory_count: 8 },
      { id: "2-crimson", color: "Crimson", hex: "#DC143C", inventory_count: 5 },
      { id: "2-navy", color: "Navy Blue", hex: "#000080", inventory_count: 3 },
      { id: "2-sand", color: "Sand", hex: "#C2B280", inventory_count: 2 },
    ],
  },
  {
    id: "3",
    slug: "summit-tent",
    name: "Summit 2P Tent",
    description:
      "Ultralight two-person tent weighing just 1.8 kg. Double-wall design with full-coverage rainfly keeps you dry in any weather.",
    images: [
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1563299796-17596ed6b017?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=600&h=600&fit=crop",
    ],
    price_cents: 24900,
    currency: "USD",
    inventory_count: 7,
    variants: [
      { id: "3-sage", color: "Sage", hex: "#87AE73", inventory_count: 4 },
      { id: "3-sunset", color: "Sunset Orange", hex: "#FAD6A5", inventory_count: 3 },
    ],
  },
  {
    id: "4",
    slug: "merino-base-layer",
    name: "Merino Base Layer",
    description:
      "Premium 200-weight merino wool base layer. Naturally odor-resistant and temperature-regulating for year-round comfort on the trail.",
    images: [
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&h=600&fit=crop",
    ],
    price_cents: 8900,
    currency: "USD",
    inventory_count: 35,
    variants: [
      { id: "4-charcoal", color: "Charcoal", hex: "#36454F", inventory_count: 15 },
      { id: "4-oatmeal", color: "Oatmeal", hex: "#D4C5A9", inventory_count: 12 },
      { id: "4-marine", color: "Marine Blue", hex: "#1B4D6E", inventory_count: 8 },
    ],
  },
  {
    id: "5",
    slug: "headlamp-pro",
    name: "Headlamp Pro 600",
    description:
      "Rechargeable 600-lumen headlamp with red night-vision mode. IPX8 waterproof rating and 40-hour battery life on low setting.",
    images: [
      "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1511497584788-876760111969?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=600&h=600&fit=crop",
    ],
    price_cents: 4900,
    currency: "USD",
    inventory_count: 42,
    variants: [
      { id: "5-black", color: "Black", hex: "#1a1a1a", inventory_count: 20 },
      { id: "5-orange", color: "Signal Orange", hex: "#FF6600", inventory_count: 15 },
      { id: "5-green", color: "Olive", hex: "#556B2F", inventory_count: 7 },
    ],
  },
  {
    id: "6",
    slug: "trekking-poles",
    name: "Carbon Trekking Poles",
    description:
      "Ultralight carbon fiber trekking poles with cork grips and quick-lock adjustment. Collapsible to 36 cm for easy packing.",
    images: [
      "https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=600&h=600&fit=crop",
    ],
    price_cents: 11900,
    currency: "USD",
    inventory_count: 15,
    variants: [
      { id: "6-silver", color: "Silver", hex: "#C0C0C0", inventory_count: 8 },
      { id: "6-red", color: "Alpine Red", hex: "#C41E3A", inventory_count: 4 },
      { id: "6-blue", color: "Ice Blue", hex: "#71A6D2", inventory_count: 3 },
    ],
  },
  {
    id: "7",
    slug: "insulated-water-bottle",
    name: "Insulated Water Bottle",
    description:
      "Double-walled vacuum insulated 750 ml bottle. Keeps drinks cold for 24 hours or hot for 12. Wide mouth fits ice cubes and most water filters.",
    images: [
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1523362628745-0c100fc988a1?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1570831739435-6601aa3fa4fb?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&h=600&fit=crop",
    ],
    price_cents: 3900,
    currency: "USD",
    inventory_count: 60,
    variants: [
      { id: "7-midnight", color: "Midnight", hex: "#191970", inventory_count: 20 },
      { id: "7-moss", color: "Moss", hex: "#8A9A5B", inventory_count: 18 },
      { id: "7-coral", color: "Coral", hex: "#FF7F50", inventory_count: 15 },
      { id: "7-white", color: "Arctic White", hex: "#F5F5F5", inventory_count: 7 },
    ],
  },
  {
    id: "8",
    slug: "down-jacket",
    name: "800-Fill Down Jacket",
    description:
      "Lightweight 800-fill-power goose down jacket with water-resistant shell. Packs into its own chest pocket for minimal pack volume.",
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1544923246-77307dd270b4?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?w=600&h=600&fit=crop",
    ],
    price_cents: 19900,
    currency: "USD",
    inventory_count: 5,
    variants: [
      { id: "8-black", color: "Black", hex: "#1a1a1a", inventory_count: 2 },
      { id: "8-cobalt", color: "Cobalt", hex: "#0047AB", inventory_count: 2 },
      { id: "8-burgundy", color: "Burgundy", hex: "#800020", inventory_count: 1 },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function formatPrice(cents: number): string {
  return formatter.format(cents / 100);
}
