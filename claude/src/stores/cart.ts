import { computed } from "nanostores";
import { persistentAtom } from "@nanostores/persistent";
import type { Product, ProductVariant } from "../data/products";

export interface CartItem {
  productId: string;
  variantId: string;
  name: string;
  color: string;
  image: string;
  slug: string;
  price_cents: number;
  currency: string;
  quantity: number;
  maxQuantity: number;
}

export const $cartItems = persistentAtom<CartItem[]>("cart-items", [], {
  encode: JSON.stringify,
  decode: JSON.parse,
});

export const $cartCount = computed($cartItems, (items) =>
  items.reduce((sum, item) => sum + item.quantity, 0),
);

export const $cartTotal = computed($cartItems, (items) =>
  items.reduce((sum, item) => sum + item.price_cents * item.quantity, 0),
);

function cartKey(productId: string, variantId: string) {
  return `${productId}:${variantId}`;
}

export function addToCart(
  product: Product,
  variant: ProductVariant,
  qty: number,
) {
  const items = $cartItems.get();
  const key = cartKey(product.id, variant.id);
  const existing = items.find(
    (i) => cartKey(i.productId, i.variantId) === key,
  );

  if (existing) {
    const newQty = Math.min(
      existing.quantity + qty,
      variant.inventory_count,
    );
    $cartItems.set(
      items.map((i) =>
        cartKey(i.productId, i.variantId) === key
          ? { ...i, quantity: newQty }
          : i,
      ),
    );
  } else {
    $cartItems.set([
      ...items,
      {
        productId: product.id,
        variantId: variant.id,
        name: product.name,
        color: variant.color,
        image: product.images[0],
        slug: product.slug,
        price_cents: product.price_cents,
        currency: product.currency,
        quantity: Math.min(qty, variant.inventory_count),
        maxQuantity: variant.inventory_count,
      },
    ]);
  }
}

export function updateQuantity(
  productId: string,
  variantId: string,
  newQty: number,
) {
  if (newQty <= 0) {
    removeFromCart(productId, variantId);
    return;
  }
  const items = $cartItems.get();
  const key = cartKey(productId, variantId);
  $cartItems.set(
    items.map((i) =>
      cartKey(i.productId, i.variantId) === key
        ? { ...i, quantity: Math.min(newQty, i.maxQuantity) }
        : i,
    ),
  );
}

export function removeFromCart(productId: string, variantId: string) {
  const key = cartKey(productId, variantId);
  $cartItems.set(
    $cartItems.get().filter((i) => cartKey(i.productId, i.variantId) !== key),
  );
}

export function clearCart() {
  $cartItems.set([]);
}
