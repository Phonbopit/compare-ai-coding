import { useStore } from '@nanostores/preact';
import { cartItems, removeFromCart, updateQuantity } from '../../stores/cart';
import { products } from '../../data/products';

export default function CartItems() {
  const $cartItems = useStore(cartItems);

  const cartDetails = $cartItems.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    const variant = product?.variants.find((v) => v.id === item.variantId);
    return {
      ...item,
      product,
      variant,
    };
  });

  const subtotalCents = cartDetails.reduce((total, item) => {
    return total + (item.product?.price_cents || 0) * item.quantity;
  }, 0);

  const formatPrice = (cents: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(cents / 100);
  };

  if ($cartItems.length === 0) {
    return (
      <div className="text-center py-24">
        <h2 className="text-2xl font-serif italic mb-6">Your bag is empty</h2>
        <a
          href="/#products"
          className="inline-block border border-primary px-10 py-4 text-sm uppercase tracking-widest hover:bg-primary hover:text-white transition-all"
        >
          Continue Shopping
        </a>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
      <div className="lg:col-span-8">
        <div className="border-b border-gray-100 pb-4 mb-8">
          <h1 className="text-xs uppercase tracking-[0.3em] font-medium text-gray-400">
            Shopping Bag ({$cartItems.length} Items)
          </h1>
        </div>

        <ul className="divide-y divide-gray-100">
          {cartDetails.map((item) => (
            <li key={`${item.productId}-${item.variantId}`} className="py-8 flex gap-6">
              <div className="w-24 h-32 bg-secondary flex-shrink-0">
                <img
                  src={item.product?.images[0]}
                  alt={item.product?.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-grow flex justify-between">
                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm uppercase tracking-wider font-medium mb-1">
                      {item.product?.name}
                    </h3>
                    <p className="text-xs text-gray-500 uppercase tracking-widest">
                      Color: {item.variant?.color}
                    </p>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="flex border border-gray-200">
                      <button
                        onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                        className="px-2 py-1 hover:bg-secondary"
                      >
                        -
                      </button>
                      <span className="px-3 py-1 text-xs">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                        className="px-2 py-1 hover:bg-secondary"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.productId, item.variantId)}
                      className="text-[10px] uppercase tracking-widest text-gray-400 hover:text-red-500 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="text-sm italic font-light">
                  {formatPrice((item.product?.price_cents || 0) * item.quantity)}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-4">
        <div className="bg-secondary p-8 sticky top-32">
          <h2 className="text-xs uppercase tracking-[0.3em] font-semibold mb-8">Summary</h2>
          
          <div className="space-y-4 mb-8">
            <div className="flex justify-between text-sm uppercase tracking-widest text-gray-500">
              <span>Subtotal</span>
              <span>{formatPrice(subtotalCents)}</span>
            </div>
            <div className="flex justify-between text-sm uppercase tracking-widest text-gray-500">
              <span>Shipping</span>
              <span className="text-[10px] italic">Complimentary</span>
            </div>
            <div className="border-t border-gray-200 pt-4 flex justify-between font-medium">
              <span className="uppercase tracking-widest">Total</span>
              <span>{formatPrice(subtotalCents)}</span>
            </div>
          </div>

          <button
            disabled
            className="w-full py-4 bg-primary/20 text-primary/50 cursor-not-allowed text-xs uppercase tracking-[0.3em] border border-primary/10"
          >
            Checkout (Disabled)
          </button>
          <p className="mt-4 text-[10px] text-center text-gray-400 uppercase tracking-widest">
            Taxes calculated at next step
          </p>
        </div>
      </div>
    </div>
  );
}
