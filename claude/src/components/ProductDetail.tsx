import { useState } from "preact/hooks";
import type { Product, ProductVariant } from "../data/products";
import { formatPrice } from "../data/products";
import { addToCart } from "../stores/cart";

interface Props {
  product: Product;
}

export default function ProductDetail({ product }: Props) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants[0],
  );
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const outOfStock = selectedVariant.inventory_count === 0;
  const lowStock =
    selectedVariant.inventory_count > 0 &&
    selectedVariant.inventory_count <= 5;

  function handleVariantChange(variant: ProductVariant) {
    setSelectedVariant(variant);
    setQuantity(1);
  }

  function handleAdd() {
    if (outOfStock) return;
    addToCart(product, selectedVariant, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  }

  return (
    <div class="flex flex-col gap-6">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 sm:text-3xl">
          {product.name}
        </h1>
        <p class="mt-2 text-2xl font-bold text-brand-700">
          {formatPrice(product.price_cents)}
        </p>
      </div>

      {/* Stock badge */}
      <div>
        {outOfStock ? (
          <span class="inline-block rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-700">
            Out of Stock
          </span>
        ) : lowStock ? (
          <span class="inline-block rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-700">
            Only {selectedVariant.inventory_count} left
          </span>
        ) : (
          <span class="inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
            In Stock
          </span>
        )}
      </div>

      <p class="text-gray-600 leading-relaxed">{product.description}</p>

      {/* Color selector */}
      <div>
        <span class="text-sm font-medium text-gray-700">
          Color: {selectedVariant.color}
        </span>
        <div class="mt-2 flex gap-2" role="radiogroup" aria-label="Color">
          {product.variants.map((v) => {
            const isSelected = v.id === selectedVariant.id;
            const isDisabled = v.inventory_count === 0;
            return (
              <button
                key={v.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={v.color}
                disabled={isDisabled}
                onClick={() => handleVariantChange(v)}
                class={`h-9 w-9 rounded-full border-2 transition-all ${
                  isSelected
                    ? "border-brand-500 ring-2 ring-brand-300"
                    : "border-gray-300"
                } ${isDisabled ? "opacity-30 cursor-not-allowed" : "cursor-pointer hover:scale-110"}`}
                style={{ backgroundColor: v.hex }}
              />
            );
          })}
        </div>
      </div>

      {/* Quantity picker */}
      <div>
        <span class="text-sm font-medium text-gray-700">Quantity</span>
        <div class="mt-2 inline-flex items-center rounded-(--radius-button) border border-gray-300">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={quantity <= 1}
            class="px-3 py-2 text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            -
          </button>
          <span class="min-w-12 text-center text-sm font-medium">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() =>
              setQuantity((q) =>
                Math.min(selectedVariant.inventory_count, q + 1),
              )
            }
            disabled={quantity >= selectedVariant.inventory_count}
            class="px-3 py-2 text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            +
          </button>
        </div>
      </div>

      {/* Add to cart */}
      <button
        type="button"
        onClick={handleAdd}
        disabled={outOfStock || addedFeedback}
        class={`w-full rounded-(--radius-button) px-6 py-3 text-sm font-semibold transition-colors ${
          addedFeedback
            ? "bg-green-600 text-white"
            : outOfStock
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800"
        }`}
      >
        {addedFeedback
          ? "Added to Cart!"
          : outOfStock
            ? "Out of Stock"
            : "Add to Cart"}
      </button>
    </div>
  );
}
