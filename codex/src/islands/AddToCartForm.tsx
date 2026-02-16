import { useEffect, useMemo, useState } from 'preact/hooks';
import { addItem, hydrateCart } from '../stores/cart';
import { stockLabel } from '../lib/inventory';

type Variant = {
  id: string;
  color: string;
  inventory_count: number;
};

type ProductSummary = {
  id: string;
  slug: string;
  name: string;
  images: string[];
  price_cents: number;
  currency: string;
  variants: Variant[];
};

type AddToCartFormProps = {
  product: ProductSummary;
};

function clampQty(value: number, max: number) {
  if (max <= 0) {
    return 0;
  }
  return Math.max(1, Math.min(value, max));
}

export default function AddToCartForm({ product }: AddToCartFormProps) {
  const firstInStock = product.variants.find((variant) => variant.inventory_count > 0);
  const [selectedVariantId, setSelectedVariantId] = useState(
    firstInStock?.id ?? product.variants[0]?.id ?? ''
  );
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');

  useEffect(() => {
    hydrateCart();
  }, []);

  const selectedVariant = useMemo(
    () => product.variants.find((variant) => variant.id === selectedVariantId) ?? product.variants[0],
    [product.variants, selectedVariantId]
  );

  const inventory = selectedVariant?.inventory_count ?? 0;
  const stock = stockLabel(inventory);

  useEffect(() => {
    setQuantity((prev) => clampQty(prev, inventory));
  }, [inventory]);

  const outOfStock = inventory <= 0;

  const increment = () => setQuantity((prev) => clampQty(prev + 1, inventory));
  const decrement = () => setQuantity((prev) => clampQty(prev - 1, inventory));

  const onSubmit = (event: Event) => {
    event.preventDefault();
    if (!selectedVariant || outOfStock) {
      return;
    }

    addItem(
      {
        productId: product.id,
        productSlug: product.slug,
        variantId: selectedVariant.id,
        variantColor: selectedVariant.color,
        name: product.name,
        image: product.images[0],
        unitPriceCents: product.price_cents,
        currency: product.currency,
        inventoryCount: selectedVariant.inventory_count
      },
      quantity
    );

    setMessage(`${quantity} item${quantity > 1 ? 's' : ''} added to cart`);
  };

  return (
    <form class="space-y-7" onSubmit={onSubmit}>
      <div class="space-y-3">
        <p class="text-sm font-semibold text-muted">Color</p>
        <div class="flex flex-wrap gap-2">
          {product.variants.map((variant) => {
            const active = variant.id === selectedVariant?.id;
            const unavailable = variant.inventory_count <= 0;
            return (
              <button
                key={variant.id}
                type="button"
                onClick={() => {
                  setSelectedVariantId(variant.id);
                  setMessage('');
                }}
                class={`rounded-pill border px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? 'border-accent bg-accent text-white'
                    : 'border-line bg-surface text-ink hover:border-accent'
                } ${unavailable ? 'opacity-55' : ''}`}
                aria-pressed={active}
              >
                {variant.color}
              </button>
            );
          })}
        </div>
      </div>

      <div class="space-y-3">
        <p class="text-sm font-semibold text-muted">Stock</p>
        <span
          class={`inline-flex items-center rounded-pill border px-3 py-1 text-xs font-semibold tracking-wide ${
            stock.tone === 'out'
              ? 'border-danger/25 bg-danger/10 text-danger'
              : stock.tone === 'low'
                ? 'border-amber-300 bg-amber-100 text-amber-800'
                : 'border-emerald-300 bg-emerald-100 text-emerald-800'
          }`}
        >
          {stock.text}
        </span>
      </div>

      <div class="space-y-3">
        <label for="quantity" class="text-sm font-semibold text-muted">
          Quantity
        </label>
        <div class="inline-flex items-center rounded-pill border border-line bg-surface p-1">
          <button
            type="button"
            class="h-9 w-9 rounded-pill text-xl leading-none transition hover:bg-canvas disabled:opacity-40"
            onClick={decrement}
            disabled={outOfStock || quantity <= 1}
            aria-label="Decrease quantity"
          >
            -
          </button>
          <input
            id="quantity"
            type="number"
            min={outOfStock ? 0 : 1}
            max={inventory}
            value={quantity}
            onInput={(event) => {
              const value = Number((event.currentTarget as HTMLInputElement).value);
              setQuantity(clampQty(Number.isNaN(value) ? 1 : value, inventory));
            }}
            class="w-14 border-0 bg-transparent text-center text-sm font-semibold outline-none"
          />
          <button
            type="button"
            class="h-9 w-9 rounded-pill text-xl leading-none transition hover:bg-canvas disabled:opacity-40"
            onClick={increment}
            disabled={outOfStock || quantity >= inventory}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={outOfStock}
        class="w-full rounded-pill bg-accent px-6 py-3 text-sm font-bold text-white transition hover:bg-accent-strong disabled:cursor-not-allowed disabled:bg-muted"
      >
        {outOfStock ? 'Unavailable' : 'Add to cart'}
      </button>

      {message && <p class="text-sm font-semibold text-accent-strong">{message}</p>}
    </form>
  );
}
