import { atom, onMount } from 'nanostores';
import { persistentAtom } from '@nanostores/persistent';
import type { Product, ProductVariant } from '../data/products';

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
  product: Product;
  variant: ProductVariant;
}

export const cart = persistentAtom<CartItem[]>('cart', [], {
  encode: JSON.stringify,
  decode: JSON.parse
});

export const cartCount = atom<number>(0);

export function updateCartCount() {
  const items = cart.get();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.set(count);
}

if (typeof window !== 'undefined') {
  cart.subscribe(() => updateCartCount());
  updateCartCount();
}

export function addToCart(product: Product, variant: ProductVariant, quantity: number = 1) {
  const items = cart.get();
  const existingIndex = items.findIndex(
    item => item.productId === product.id && item.variantId === variant.id
  );

  if (existingIndex >= 0) {
    items[existingIndex].quantity += quantity;
    cart.set([...items]);
  } else {
    cart.set([...items, { productId: product.id, variantId: variant.id, quantity, product, variant }]);
  }
}

export function updateQuantity(productId: string, variantId: string, quantity: number) {
  const items = cart.get();
  const index = items.findIndex(
    item => item.productId === productId && item.variantId === variantId
  );

  if (index >= 0) {
    if (quantity <= 0) {
      items.splice(index, 1);
    } else {
      items[index].quantity = quantity;
    }
    cart.set([...items]);
  }
}

export function removeFromCart(productId: string, variantId: string) {
  const items = cart.get();
  const filtered = items.filter(
    item => !(item.productId === productId && item.variantId === variantId)
  );
  cart.set(filtered);
}

export function getCartTotal(): number {
  const items = cart.get();
  return items.reduce((sum, item) => sum + (item.product.price_cents * item.quantity), 0);
}
