import { useEffect } from 'preact/hooks';
import { useStore } from '@nanostores/preact';
import {
  cartCount,
  cartItems,
  cartSubtotalCents,
  decrementItem,
  hydrateCart,
  incrementItem,
  removeItem
} from '../stores/cart';
import { formatMoney } from '../lib/money';

export default function CartItems() {
  const lines = useStore(cartItems);
  const count = useStore(cartCount);
  const subtotal = useStore(cartSubtotalCents);

  useEffect(() => {
    hydrateCart();
  }, []);

  if (lines.length === 0) {
    return (
      <section class="mx-auto w-full max-w-6xl px-5 pb-24">
        <div class="rounded-card border border-dashed border-line bg-surface p-10 text-center">
          <h2 class="font-display text-3xl">Cart is empty</h2>
          <p class="mt-3 text-muted">Add a product from the catalog to see it here.</p>
          <a
            href="/"
            class="mt-6 inline-flex rounded-pill bg-accent px-6 py-3 text-sm font-bold text-white transition hover:bg-accent-strong"
          >
            Browse products
          </a>
        </div>
      </section>
    );
  }

  return (
    <section class="mx-auto grid w-full max-w-6xl gap-8 px-5 pb-24 lg:grid-cols-[1.4fr,0.8fr]">
      <div class="space-y-4">
        {lines.map((line) => (
          <article key={line.key} class="rounded-card border border-line bg-surface p-4 shadow-soft sm:p-5">
            <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div class="flex min-w-0 items-center gap-4">
                <img src={line.image} alt={line.name} class="h-24 w-24 rounded-xl object-cover" />
                <div class="space-y-1">
                  <a href={`/products/${line.productSlug}`} class="font-display text-xl hover:underline">
                    {line.name}
                  </a>
                  <p class="text-sm text-muted">Color: {line.variantColor}</p>
                  <p class="text-sm font-semibold text-muted">{formatMoney(line.unitPriceCents, line.currency)} each</p>
                </div>
              </div>

              <div class="space-y-2 sm:text-right">
                <p class="text-sm font-semibold text-muted">Line total</p>
                <p class="text-lg font-bold text-ink">
                  {formatMoney(line.unitPriceCents * line.quantity, line.currency)}
                </p>
              </div>
            </div>

            <div class="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
              <div class="inline-flex items-center rounded-pill border border-line bg-canvas p-1">
                <button
                  type="button"
                  class="h-9 w-9 rounded-pill text-xl leading-none transition hover:bg-surface"
                  onClick={() => decrementItem(line.key)}
                  aria-label={`Decrease quantity of ${line.name}`}
                >
                  -
                </button>
                <span class="w-10 text-center text-sm font-semibold">{line.quantity}</span>
                <button
                  type="button"
                  class="h-9 w-9 rounded-pill text-xl leading-none transition hover:bg-surface disabled:opacity-40"
                  onClick={() => incrementItem(line.key)}
                  disabled={line.quantity >= line.inventoryCount}
                  aria-label={`Increase quantity of ${line.name}`}
                >
                  +
                </button>
              </div>

              <button
                type="button"
                class="text-sm font-semibold text-danger underline-offset-4 hover:underline"
                onClick={() => removeItem(line.key)}
              >
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>

      <aside class="h-fit space-y-5 rounded-card border border-line bg-surface p-6 shadow-soft">
        <div class="flex items-center justify-between">
          <p class="text-sm font-semibold text-muted">Items</p>
          <p class="font-semibold">{count}</p>
        </div>
        <div class="flex items-center justify-between border-t border-line pt-4">
          <p class="font-display text-2xl">Subtotal</p>
          <p class="text-xl font-bold">{formatMoney(subtotal, 'USD')}</p>
        </div>

        <button
          type="button"
          disabled
          class="w-full cursor-not-allowed rounded-pill bg-muted px-5 py-3 text-sm font-bold text-white"
        >
          Checkout (Coming soon)
        </button>
        <p class="text-xs text-muted">Checkout is intentionally disabled for this UI-only demo.</p>
      </aside>
    </section>
  );
}
