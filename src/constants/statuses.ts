import type { RequestStatus, OrderStatus, PaymentStatus } from '../types';

interface RequestStatusMap {
  idle: RequestStatus;
  loading: RequestStatus;
  success: RequestStatus;
  error: RequestStatus;
}

interface OrderStatusMap {
  pending: OrderStatus;
  processing: OrderStatus;
  placed: OrderStatus;
  delivered: OrderStatus;
}

interface PaymentStatusMap {
  idle: PaymentStatus;
  authorized: PaymentStatus;
  declined: PaymentStatus;
  captured: PaymentStatus;
}

export const REQUEST_STATUS: RequestStatusMap = {
  idle: 'idle',
  loading: 'loading',
  success: 'success',
  error: 'error',
};

export const ORDER_STATUS: OrderStatusMap = {
  pending: 'pending',
  processing: 'processing',
  placed: 'placed',
  delivered: 'delivered',
};

export const PAYMENT_STATUS: PaymentStatusMap = {
  idle: 'idle',
  authorized: 'authorized',
  declined: 'declined',
  captured: 'captured',
};
