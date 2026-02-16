import { atom, computed } from 'nanostores';

const STORAGE_KEY = 'astro_shop_cart_v1';
const isBrowser = typeof window !== 'undefined';

export type CartLine = {
  key: string;
  productId: string;
  productSlug: string;
  variantId: string;
  variantColor: string;
  name: string;
  image: string;
  unitPriceCents: number;
  currency: string;
  inventoryCount: number;
  quantity: number;
};

type CartLineInput = Omit<CartLine, 'key'>;

export const cartItems = atom<CartLine[]>([]);

export const cartCount = computed(cartItems, (lines) =>
  lines.reduce((sum, line) => sum + line.quantity, 0)
);

export const cartSubtotalCents = computed(cartItems, (lines) =>
  lines.reduce((sum, line) => sum + line.quantity * line.unitPriceCents, 0)
);

let hydrated = false;

function buildKey(productId: string, variantId: string): string {
  return `${productId}::${variantId}`;
}

function clampQuantity(value: number, max: number): number {
  const safeMax = Math.max(0, max);
  if (safeMax === 0) {
    return 0;
  }
  return Math.max(1, Math.min(value, safeMax));
}

function isValidLine(value: unknown): value is CartLine {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const line = value as Partial<CartLine>;
  return (
    typeof line.key === 'string' &&
    typeof line.productId === 'string' &&
    typeof line.productSlug === 'string' &&
    typeof line.variantId === 'string' &&
    typeof line.variantColor === 'string' &&
    typeof line.name === 'string' &&
    typeof line.image === 'string' &&
    typeof line.unitPriceCents === 'number' &&
    Number.isFinite(line.unitPriceCents) &&
    typeof line.currency === 'string' &&
    typeof line.inventoryCount === 'number' &&
    Number.isFinite(line.inventoryCount) &&
    typeof line.quantity === 'number' &&
    Number.isFinite(line.quantity)
  );
}

export function hydrateCart(): void {
  if (!isBrowser || hydrated) {
    return;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      hydrated = true;
      return;
    }

    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      hydrated = true;
      cartItems.set([]);
      return;
    }

    const lines = parsed.filter(isValidLine).map((line) => ({
      ...line,
      quantity: clampQuantity(line.quantity, line.inventoryCount),
      key: buildKey(line.productId, line.variantId)
    }));

    cartItems.set(lines.filter((line) => line.quantity > 0));
  } catch {
    cartItems.set([]);
  } finally {
    hydrated = true;
  }
}

if (isBrowser) {
  cartItems.listen((lines) => {
    if (!hydrated) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  });
}

export function addItem(input: CartLineInput, requestedQty: number): void {
  hydrateCart();

  const key = buildKey(input.productId, input.variantId);
  const maxQty = Math.max(0, input.inventoryCount);

  if (maxQty === 0) {
    return;
  }

  cartItems.set(
    cartItems
      .get()
      .map((line) => ({ ...line }))
      .reduce<CartLine[]>((next, line) => {
        if (line.key !== key) {
          next.push(line);
          return next;
        }

        const quantity = clampQuantity(line.quantity + requestedQty, maxQty);
        next.push({ ...line, quantity, inventoryCount: input.inventoryCount });
        return next;
      }, [])
  );

  const exists = cartItems.get().some((line) => line.key === key);
  if (!exists) {
    const quantity = clampQuantity(requestedQty, maxQty);
    cartItems.set([...cartItems.get(), { ...input, key, quantity }]);
  }
}

export function incrementItem(key: string): void {
  hydrateCart();

  cartItems.set(
    cartItems.get().map((line) => {
      if (line.key !== key) {
        return line;
      }
      return { ...line, quantity: clampQuantity(line.quantity + 1, line.inventoryCount) };
    })
  );
}

export function decrementItem(key: string): void {
  hydrateCart();

  cartItems.set(
    cartItems.get().flatMap((line) => {
      if (line.key !== key) {
        return line;
      }

      const quantity = line.quantity - 1;
      if (quantity <= 0) {
        return [];
      }

      return { ...line, quantity };
    })
  );
}

export function setQuantity(key: string, quantity: number): void {
  hydrateCart();

  cartItems.set(
    cartItems.get().flatMap((line) => {
      if (line.key !== key) {
        return line;
      }

      const next = clampQuantity(quantity, line.inventoryCount);
      if (next <= 0) {
        return [];
      }

      return { ...line, quantity: next };
    })
  );
}

export function removeItem(key: string): void {
  hydrateCart();
  cartItems.set(cartItems.get().filter((line) => line.key !== key));
}

export function clearCart(): void {
  hydrateCart();
  cartItems.set([]);
}
