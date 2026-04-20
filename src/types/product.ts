/**
 * Product domain types.
 *
 * The legacy mock data uses several inconsistent shapes for pricing, images,
 * and ratings.  The interfaces below capture every variant that appears in
 * `mockData.js` and the service/component layers so that future migration
 * work can narrow them incrementally.
 */

// ---------------------------------------------------------------------------
// Nested value-objects
// ---------------------------------------------------------------------------

export interface Brand {
  name: string;
  country: string;
}

/**
 * Rating shape varies across products:
 *   { average, count }  — most common
 *   { value }           — some products omit count
 *   { value, count }    — hybrid
 *   { score, count }    — Ridge Backpack variant
 *
 * All fields are therefore optional.
 */
export interface Rating {
  average?: number;
  value?: number;
  score?: number;
  count?: number;
}

export interface Inventory {
  count: number;
  warehouse?: string;
  backorder?: boolean;
}

/** Alternate pricing object used by some products instead of a top-level `price`. */
export interface Pricing {
  current: number;
  compareAt: number | null;
}

/** Image container used by some products instead of `image` / `images`. */
export interface ProductMedia {
  primary: string;
}

// ---------------------------------------------------------------------------
// Product — raw shape coming from the API / mock data
// ---------------------------------------------------------------------------

export interface Product {
  id: string;
  slug?: string;
  name: string;
  category: string;
  description: string;
  shortDescription?: string;

  /* Pricing — exactly one of these groups is present per product */
  price?: number;
  salePrice?: number | null;
  pricing?: Pricing;

  /* Images — one of these is present */
  image?: string;
  images?: string[];
  media?: ProductMedia;

  rating: Rating | null;
  reviewCount?: number;

  brand: Brand;
  inventory: Inventory | null;
  badges: string[];
  featured: boolean;

  /* Product-specific extra fields */
  specs?: Record<string, string>;
  details?: Record<string, string>;
  colorways?: string[];
}

// ---------------------------------------------------------------------------
// NormalizedProduct — the shape returned by `normalizeProduct()` in
// `productService.js`, which flattens the variant fields above.
// ---------------------------------------------------------------------------

export interface NormalizedProduct extends Product {
  displayPrice: number;
  primaryImage: string;
  ratingValue: number;
  totalReviews: number;
}
