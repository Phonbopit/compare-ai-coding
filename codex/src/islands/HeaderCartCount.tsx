import { useEffect } from 'preact/hooks';
import { useStore } from '@nanostores/preact';
import { cartCount, hydrateCart } from '../stores/cart';

export default function HeaderCartCount() {
  const count = useStore(cartCount);

  useEffect(() => {
    hydrateCart();
  }, []);

  return (
    <span class="ml-2 inline-flex min-w-6 items-center justify-center rounded-pill bg-ink px-2 py-0.5 text-xs font-bold text-white">
      {count}
    </span>
  );
}
