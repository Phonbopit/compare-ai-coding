import type { Product } from '../data/products';

export function getVariantInventory(product: Product, variantId: string): number {
  const variant = product.variants.find((item) => item.id === variantId);
  return variant?.inventory_count ?? 0;
}

export function getProductInventory(product: Product): number {
  const variantTotal = product.variants.reduce((sum, variant) => sum + variant.inventory_count, 0);
  if (variantTotal > 0) {
    return variantTotal;
  }
  return product.inventory_count;
}

export function stockLabel(inventoryCount: number): { text: string; tone: 'ok' | 'low' | 'out' } {
  if (inventoryCount <= 0) {
    return { text: 'Out of stock', tone: 'out' };
  }

  if (inventoryCount <= 4) {
    return { text: 'Low stock', tone: 'low' };
  }

  return { text: 'In stock', tone: 'ok' };
}
