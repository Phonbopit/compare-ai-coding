import { useStore } from "@nanostores/preact";
import { $cartCount } from "../stores/cart";

export default function CartCount() {
  const count = useStore($cartCount);
  const display = count > 99 ? "99+" : String(count);

  return (
    <a href="/cart" class="relative inline-flex items-center p-2 text-gray-700 hover:text-brand-600 transition-colors">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width={2}
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
        />
      </svg>
      {count > 0 && (
        <span class="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-xs font-bold text-white">
          {display}
        </span>
      )}
    </a>
  );
}
