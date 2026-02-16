import { useStore } from "@nanostores/preact";
import {
  $cartItems,
  $cartTotal,
  updateQuantity,
  removeFromCart,
  clearCart,
} from "../stores/cart";
import { formatPrice } from "../data/products";

export default function CartView() {
  const items = useStore($cartItems);
  const total = useStore($cartTotal);

  if (items.length === 0) {
    return (
      <div class="flex flex-col items-center justify-center py-20 text-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="mb-4 h-16 w-16 text-gray-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width={1.5}
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
          />
        </svg>
        <p class="text-lg font-medium text-gray-600">Your cart is empty</p>
        <a
          href="/"
          class="mt-4 inline-block rounded-(--radius-button) bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 transition-colors"
        >
          Continue Shopping
        </a>
      </div>
    );
  }

  return (
    <div class="grid gap-8 lg:grid-cols-3">
      {/* Item list */}
      <div class="lg:col-span-2">
        <div class="divide-y divide-gray-200">
          {items.map((item) => (
            <div
              key={`${item.productId}:${item.variantId}`}
              class="flex gap-4 py-6"
            >
              <a href={`/products/${item.slug}`} class="shrink-0">
                <img
                  src={item.image}
                  alt={item.name}
                  class="h-24 w-24 rounded-lg object-cover sm:h-32 sm:w-32"
                />
              </a>
              <div class="flex flex-1 flex-col justify-between">
                <div>
                  <a
                    href={`/products/${item.slug}`}
                    class="font-semibold text-gray-900 hover:text-brand-600 transition-colors"
                  >
                    {item.name}
                  </a>
                  <p class="mt-0.5 text-sm text-gray-500">{item.color}</p>
                  <p class="mt-1 text-sm font-medium text-gray-700">
                    {formatPrice(item.price_cents)}
                  </p>
                </div>
                <div class="mt-3 flex items-center gap-4">
                  <div class="inline-flex items-center rounded-(--radius-button) border border-gray-300">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(
                          item.productId,
                          item.variantId,
                          item.quantity - 1,
                        )
                      }
                      class="px-2.5 py-1 text-sm text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      -
                    </button>
                    <span class="min-w-8 text-center text-sm font-medium">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(
                          item.productId,
                          item.variantId,
                          item.quantity + 1,
                        )
                      }
                      disabled={item.quantity >= item.maxQuantity}
                      class="px-2.5 py-1 text-sm text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      removeFromCart(item.productId, item.variantId)
                    }
                    class="text-sm text-red-500 hover:text-red-700 transition-colors"
                  >
                    Remove
                  </button>
                  <span class="ml-auto font-semibold text-gray-900">
                    {formatPrice(item.price_cents * item.quantity)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Order summary sidebar */}
      <div class="lg:col-span-1">
        <div class="rounded-(--radius-card) border border-gray-200 bg-gray-50 p-6">
          <h2 class="text-lg font-semibold text-gray-900">Order Summary</h2>
          <div class="mt-4 space-y-3 text-sm">
            <div class="flex justify-between">
              <span class="text-gray-600">Subtotal</span>
              <span class="font-medium text-gray-900">
                {formatPrice(total)}
              </span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600">Shipping</span>
              <span class="text-gray-500">Calculated at checkout</span>
            </div>
            <div class="border-t border-gray-200 pt-3 flex justify-between">
              <span class="text-base font-semibold text-gray-900">Total</span>
              <span class="text-base font-semibold text-gray-900">
                {formatPrice(total)}
              </span>
            </div>
          </div>
          <button
            type="button"
            disabled
            class="mt-6 w-full rounded-(--radius-button) bg-gray-300 px-6 py-3 text-sm font-semibold text-gray-500 cursor-not-allowed"
          >
            Checkout (Coming Soon)
          </button>
          <button
            type="button"
            onClick={() => clearCart()}
            class="mt-3 w-full rounded-(--radius-button) border border-gray-300 px-6 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
}
