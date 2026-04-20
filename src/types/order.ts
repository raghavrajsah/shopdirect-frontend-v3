/**
 * Order domain types.
 */

import type { Address } from './user';

// ---------------------------------------------------------------------------
// OrderItem — a line item snapshot stored on a placed order.
// The legacy data uses `name` on some items and `title` on others.
// ---------------------------------------------------------------------------

export interface OrderItem {
  productId: string;
  name?: string;
  title?: string;
  quantity: number;
  price: number;
  image: string;
}

// ---------------------------------------------------------------------------
// OrderPaymentInfo — payment summary embedded in an order record.
// ---------------------------------------------------------------------------

export interface OrderPaymentInfo {
  brand: string;
  last4: string;
  status: string;
}

// ---------------------------------------------------------------------------
// OrderCustomer — customer reference embedded when placing an order.
// ---------------------------------------------------------------------------

export interface OrderCustomer {
  email: string;
  userId?: string;
}

// ---------------------------------------------------------------------------
// Order — a placed (or historical) order.
// The legacy data uses `placedAt` on some orders and `orderedAt` on others.
// ---------------------------------------------------------------------------

export interface Order {
  id: string;
  status: string;
  placedAt?: string;
  orderedAt?: string;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  payment: OrderPaymentInfo;
  shippingAddress: Omit<Address, 'id' | 'label'>;
  items: OrderItem[];
  customer?: OrderCustomer;
}
