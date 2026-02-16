import { useState } from 'preact/hooks';
import type { Product, ProductVariant } from '../../data/products';
import { addToCart } from '../../stores/cart';

interface Props {
  product: Product;
  selectedVariant: ProductVariant;
  quantity: number;
  onAdded?: () => void;
}

export default function AddToCart({ product, selectedVariant, quantity, onAdded }: Props) {
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const isOutOfStock = selectedVariant.inventory_count === 0;
  const requestedQuantityExceedsStock = quantity > selectedVariant.inventory_count;
  const isDisabled = isOutOfStock || requestedQuantityExceedsStock || quantity < 1;

  const handleAddToCart = () => {
    if (isDisabled) return;

    setIsAdding(true);
    
    setTimeout(() => {
      addToCart(product, selectedVariant, quantity);
      setIsAdding(false);
      setShowSuccess(true);
      onAdded?.();
      
      setTimeout(() => setShowSuccess(false), 2000);
    }, 300);
  };

  return (
    <button
      onClick={handleAddToCart}
      disabled={isDisabled || isAdding}
      class={`
        w-full py-3 px-6 rounded-lg font-medium text-white
        transition-all duration-200 flex items-center justify-center gap-2
        ${isDisabled 
          ? 'bg-slate-300 cursor-not-allowed' 
          : showSuccess
            ? 'bg-green-600'
            : 'bg-primary-600 hover:bg-primary-700 active:scale-[0.98]'
        }
      `}
    >
      {isAdding ? (
        <>
          <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Adding...
        </>
      ) : showSuccess ? (
        <>
          <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          Added to Cart!
        </>
      ) : isOutOfStock ? (
        'Out of Stock'
      ) : requestedQuantityExceedsStock ? (
        'Insufficient Stock'
      ) : (
        'Add to Cart'
      )}
    </button>
  );
}
