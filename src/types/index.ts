/**
 * Canonical shared types for the ShopDirect frontend.
 *
 * Re-exports every domain interface so that consuming files can import from
 * a single entry-point:
 *
 *   import type { Product, CartItem, Order } from '../types';
 */

export type {
  Brand,
  Inventory,
  NormalizedProduct,
  Pricing,
  Product,
  ProductMedia,
  Rating,
} from './product';

export type {
  Cart,
  CartItem,
  CartTotals,
  ProductSnapshot,
} from './cart';

export type {
  Address,
  LoginCredentials,
  LoginResponse,
  Loyalty,
  User,
  UserPreferences,
} from './user';

export type {
  Order,
  OrderCustomer,
  OrderItem,
  OrderPaymentInfo,
} from './order';

export type {
  CheckoutForm,
  PaymentAuthorizationResult,
  PlaceOrderPayload,
} from './payment';

export type {
  HeroBanner,
  OrderStatus,
  PaymentStatus,
  RequestStatus,
} from './api';
