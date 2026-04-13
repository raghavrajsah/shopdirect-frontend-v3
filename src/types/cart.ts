/**
 * Cart domain types.
 */

import type { Inventory, Pricing, Rating } from './product';

// ---------------------------------------------------------------------------
// ProductSnapshot — embedded pricing/inventory snapshot stored on each line
// item so the cart is self-contained.
// ---------------------------------------------------------------------------

export interface ProductSnapshot {
  id: string;
  price?: number;
  salePrice?: number | null;
  pricing?: Pricing;
  rating: Rating | null;
  reviewCount?: number;
  inventory: Inventory | null;
}

// ---------------------------------------------------------------------------
// CartItem — a single line item inside the cart.
// ---------------------------------------------------------------------------

export interface CartItem {
  id: string;
  productId: string;
  sku: string;
  slug?: string;
  title: string;
  quantity: number;
  price: number;
  image: string;
  brand?: string;
  productSnapshot: ProductSnapshot;
}

// ---------------------------------------------------------------------------
// CartTotals — computed totals returned by `calculateCartTotal()`.
// ---------------------------------------------------------------------------

export interface CartTotals {
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  itemCount: number;
}

// ---------------------------------------------------------------------------
// Cart — the full server-side cart object returned by `/cart`.
// ---------------------------------------------------------------------------

export interface Cart {
  id: string;
  items: CartItem[];
  updatedAt: string | null;
}
