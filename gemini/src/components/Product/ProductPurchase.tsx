import { useState } from 'preact/hooks';
import type { Product, Variant } from '../../data/products';
import { addToCart } from '../../stores/cart';

interface Props {
  product: Product;
}

export default function ProductPurchase({ product }: Props) {
  const [selectedVariant, setSelectedVariant] = useState<Variant>(product.variants[0]);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: product.currency,
  }).format(product.price_cents / 100);

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart({
      productId: product.id,
      variantId: selectedVariant.id,
      quantity,
    });
    
    // Simple feedback loop
    setTimeout(() => {
      setIsAdding(false);
    }, 1000);
  };

  const isOutOfStock = selectedVariant.inventory_count === 0;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-serif mb-2 italic">{product.name}</h1>
        <p className="text-xl font-light">{formattedPrice}</p>
      </div>

      <p className="text-gray-600 leading-relaxed text-sm tracking-wide">
        {product.description}
      </p>

      {product.variants.length > 1 && (
        <div className="space-y-4">
          <h3 className="text-xs uppercase tracking-[0.2em] font-semibold">Select Color</h3>
          <div className="flex flex-wrap gap-3">
            {product.variants.map((v) => (
              <button
                key={v.id}
                onClick={() => setSelectedVariant(v)}
                className={`px-4 py-2 text-xs uppercase tracking-widest border transition-all duration-300 ${
                  selectedVariant.id === v.id
                    ? 'border-primary bg-primary text-white'
                    : 'border-gray-200 hover:border-gray-400'
                }`}
              >
                {v.color}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-4">
        <h3 className="text-xs uppercase tracking-[0.2em] font-semibold">Quantity</h3>
        <div className="flex items-center space-x-4">
          <div className="flex border border-gray-200">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-4 py-2 hover:bg-secondary transition-colors"
              disabled={isOutOfStock}
            >
              -
            </button>
            <span className="px-6 py-2 border-x border-gray-200 min-w-[50px] text-center">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="px-4 py-2 hover:bg-secondary transition-colors"
              disabled={isOutOfStock}
            >
              +
            </button>
          </div>
          
          <span className={`text-[10px] uppercase tracking-widest ${isOutOfStock ? 'text-red-500' : 'text-gray-400'}`}>
            {isOutOfStock ? 'Sold Out' : `${selectedVariant.inventory_count} available`}
          </span>
        </div>
      </div>

      <button
        onClick={handleAddToCart}
        disabled={isOutOfStock || isAdding}
        className={`w-full py-4 text-sm uppercase tracking-[0.3em] transition-all duration-500 ${
          isOutOfStock
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
            : isAdding
            ? 'bg-accent text-white'
            : 'bg-primary text-white hover:bg-black'
        }`}
      >
        {isOutOfStock ? 'Sold Out' : isAdding ? 'Added to Bag' : 'Add to Bag'}
      </button>
    </div>
  );
}
