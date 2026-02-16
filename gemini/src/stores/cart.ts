import { persistentAtom } from '@nanostores/persistent';
import { computed } from 'nanostores';

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export const cartItems = persistentAtom<CartItem[]>('cart', [], {
  encode: JSON.stringify,
  decode: JSON.parse,
});

export function addToCart({ productId, variantId, quantity }: CartItem) {
  const currentItems = cartItems.get();
  const existingItemIndex = currentItems.findIndex(
    (item) => item.productId === productId && item.variantId === variantId
  );

  if (existingItemIndex > -1) {
    const updatedItems = [...currentItems];
    updatedItems[existingItemIndex].quantity += quantity;
    cartItems.set(updatedItems);
  } else {
    cartItems.set([...currentItems, { productId, variantId, quantity }]);
  }
}

export function removeFromCart(productId: string, variantId: string) {
  cartItems.set(
    cartItems.get().filter(
      (item) => !(item.productId === productId && item.variantId === variantId)
    )
  );
}

export function updateQuantity(productId: string, variantId: string, quantity: number) {
  if (quantity <= 0) {
    removeFromCart(productId, variantId);
    return;
  }
  
  const updatedItems = cartItems.get().map((item) => {
    if (item.productId === productId && item.variantId === variantId) {
      return { ...item, quantity };
    }
    return item;
  });
  cartItems.set(updatedItems);
}

export const cartCount = computed(cartItems, (items) =>
  items.reduce((total, item) => total + item.quantity, 0)
);
