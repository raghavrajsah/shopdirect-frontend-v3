/**
 * Shared status enums and API-layer types.
 *
 * These mirror the string-constant objects in `constants/statuses.js` so that
 * migrated files can use typed values instead of plain strings.
 */

// ---------------------------------------------------------------------------
// Request lifecycle status
// ---------------------------------------------------------------------------

export type RequestStatus = 'idle' | 'loading' | 'success' | 'error';

// ---------------------------------------------------------------------------
// Order status
// ---------------------------------------------------------------------------

export type OrderStatus = 'pending' | 'processing' | 'placed' | 'delivered';

// ---------------------------------------------------------------------------
// Payment status
// ---------------------------------------------------------------------------

export type PaymentStatus = 'idle' | 'authorized' | 'declined' | 'captured';

// ---------------------------------------------------------------------------
// HeroBanner — promotional banner on the homepage
// ---------------------------------------------------------------------------

export interface HeroBanner {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
}
