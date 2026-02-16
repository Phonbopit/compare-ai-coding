import { useStore } from '@nanostores/preact';
import { cart, updateQuantity, removeFromCart, getCartTotal } from '../../stores/cart';
import { formatPrice } from '../../data/products';
import QuantitySelector from './QuantitySelector';

export default function Cart() {
  const items = useStore(cart);
  const total = getCartTotal();

  if (items.length === 0) {
    return (
      <div class="text-center py-16">
        <div class="w-20 h-20 mx-auto mb-6 rounded-full bg-slate-100 flex items-center justify-center">
          <svg class="w-10 h-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
          </svg>
        </div>
        <h2 class="text-xl font-semibold text-slate-900 mb-2">Your cart is empty</h2>
        <p class="text-slate-500 mb-6">Looks like you haven't added anything to your cart yet.</p>
        <a
          href="/"
          class="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
        >
          Continue Shopping
        </a>
      </div>
    );
  }

  return (
    <div class="lg:grid lg:grid-cols-12 lg:gap-x-12">
      <div class="lg:col-span-7">
        <ul class="divide-y divide-slate-200">
          {items.map((item) => (
            <li key={`${item.productId}-${item.variantId}`} class="py-6 flex gap-4">
              <a href={`/products/${item.product.slug}`} class="shrink-0">
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  class="w-24 h-24 object-cover rounded-lg"
                />
              </a>
              <div class="flex-1 min-w-0">
                <div class="flex justify-between gap-4">
                  <div>
                    <a href={`/products/${item.product.slug}`} class="font-medium text-slate-900 hover:text-primary-600">
                      {item.product.name}
                    </a>
                    <div class="flex items-center gap-2 mt-1">
                      <span
                        class="w-4 h-4 rounded-full border border-slate-300"
                        style={{ backgroundColor: item.variant.colorHex }}
                      />
                      <span class="text-sm text-slate-500">{item.variant.color}</span>
                    </div>
                  </div>
                  <p class="font-medium text-slate-900">
                    {formatPrice(item.product.price_cents * item.quantity, item.product.currency)}
                  </p>
                </div>
                <div class="mt-4 flex items-center justify-between">
                  <QuantitySelector
                    quantity={item.quantity}
                    max={item.variant.inventory_count}
                    onChange={(qty) => updateQuantity(item.productId, item.variantId, qty)}
                  />
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId, item.variantId)}
                    class="text-sm font-medium text-red-600 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div class="lg:col-span-5 mt-10 lg:mt-0">
        <div class="bg-slate-100 rounded-xl p-6 sticky top-24">
          <h2 class="text-lg font-semibold text-slate-900 mb-4">Order Summary</h2>
          <div class="space-y-3 text-sm">
            <div class="flex justify-between">
              <span class="text-slate-600">Subtotal</span>
              <span class="font-medium text-slate-900">{formatPrice(total, 'USD')}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-600">Shipping</span>
              <span class="font-medium text-slate-900">Free</span>
            </div>
          </div>
          <div class="border-t border-slate-300 mt-4 pt-4 flex justify-between">
            <span class="text-base font-semibold text-slate-900">Total</span>
            <span class="text-base font-semibold text-slate-900">{formatPrice(total, 'USD')}</span>
          </div>
          <button
            disabled
            class="mt-6 w-full py-3 px-6 bg-slate-400 text-white font-medium rounded-lg cursor-not-allowed"
            title="Checkout is disabled in this demo"
          >
            Checkout (Demo)
          </button>
          <p class="mt-3 text-xs text-center text-slate-500">
            This is a UI demo. Checkout is disabled.
          </p>
          <a
            href="/"
            class="mt-4 block text-center text-sm font-medium text-primary-600 hover:text-primary-700"
          >
            Continue Shopping
          </a>
        </div>
      </div>
    </div>
  );
}
