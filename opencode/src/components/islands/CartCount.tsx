import { useStore } from '@nanostores/preact';
import { cartCount } from '../../stores/cart';

export default function CartCount() {
  const count = useStore(cartCount);

  if (count === 0) return null;

  return (
    <span class="absolute -top-2 -right-2 bg-primary-600 text-white text-xs font-medium rounded-full h-5 w-5 flex items-center justify-center">
      {count}
    </span>
  );
}
