import { useState } from 'preact/hooks';
import type { Product, ProductVariant } from '../../data/products';
import { formatPrice } from '../../data/products';
import ImageGallery from './ImageGallery';
import QuantitySelector from './QuantitySelector';
import AddToCart from './AddToCart';

interface Props {
  product: Product;
}

export default function ProductDetails({ product }: Props) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(product.variants[0]);
  const [quantity, setQuantity] = useState(1);

  const handleVariantChange = (variant: ProductVariant) => {
    setSelectedVariant(variant);
    if (quantity > variant.inventory_count && variant.inventory_count > 0) {
      setQuantity(variant.inventory_count);
    }
  };

  return (
    <div class="lg:grid lg:grid-cols-2 lg:gap-x-12">
      <div class="lg:col-span-1">
        <ImageGallery images={product.images} productAlt={product.name} />
      </div>

      <div class="mt-8 lg:mt-0 lg:col-span-1">
        <h1 class="text-3xl font-bold text-slate-900 tracking-tight">
          {product.name}
        </h1>

        <p class="mt-4 text-2xl text-slate-900 font-semibold">
          {formatPrice(product.price_cents, product.currency)}
        </p>

        <div class="mt-6">
          <h3 class="text-sm font-medium text-slate-900">Color</h3>
          <div class="mt-2 flex gap-3">
            {product.variants.map((variant) => (
              <button
                key={variant.id}
                onClick={() => handleVariantChange(variant)}
                class={`
                  relative flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all
                  ${selectedVariant.id === variant.id
                    ? 'border-primary-600 bg-primary-50'
                    : 'border-slate-200 hover:border-slate-300'
                  }
                `}
              >
                <span
                  class="w-5 h-5 rounded-full border border-slate-300"
                  style={{ backgroundColor: variant.colorHex }}
                />
                <span class="text-sm font-medium text-slate-700">{variant.color}</span>
                {variant.inventory_count === 0 && (
                  <span class="text-xs text-red-500">(Out of stock)</span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div class="mt-6">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-medium text-slate-900">Quantity</h3>
            <p class="text-sm text-slate-500">
              {selectedVariant.inventory_count > 0 
                ? `${selectedVariant.inventory_count} available`
                : 'Out of stock'
              }
            </p>
          </div>
          <div class="mt-2">
            <QuantitySelector
              quantity={quantity}
              max={selectedVariant.inventory_count}
              onChange={setQuantity}
            />
          </div>
        </div>

        <div class="mt-8">
          <AddToCart
            product={product}
            selectedVariant={selectedVariant}
            quantity={quantity}
          />
        </div>

        <div class="mt-8 border-t border-slate-200 pt-8">
          <h3 class="text-sm font-medium text-slate-900 mb-3">Description</h3>
          <p class="text-slate-600 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div class="mt-6 flex items-center gap-2 text-sm">
          <span class={`
            inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium
            ${product.inventory_count > 10
              ? 'bg-green-100 text-green-800'
              : product.inventory_count > 0
                ? 'bg-amber-100 text-amber-800'
                : 'bg-red-100 text-red-800'
            }
          `}>
            <span class={`
              w-1.5 h-1.5 rounded-full
              ${product.inventory_count > 10
                ? 'bg-green-500'
                : product.inventory_count > 0
                  ? 'bg-amber-500'
                  : 'bg-red-500'
              }
            `} />
            {product.inventory_count > 10
              ? 'In Stock'
              : product.inventory_count > 0
                ? 'Low Stock'
                : 'Out of Stock'
            }
          </span>
          <span class="text-slate-400">|</span>
          <span class="text-slate-500">SKU: {product.id.toUpperCase()}</span>
        </div>
      </div>
    </div>
  );
}
