/**
 * Payment domain types.
 */

// ---------------------------------------------------------------------------
// CheckoutForm — the combined shipping + payment form fields managed by
// `useCheckout`.
// ---------------------------------------------------------------------------

export interface CheckoutForm {
  email: string;
  fullName: string;
  address1: string;
  city: string;
  state: string;
  postalCode: string;
  cardName: string;
  cardNumber: string;
  expiry: string;
}

// ---------------------------------------------------------------------------
// PaymentAuthorizationResult — response from `POST /payments/authorize`.
// ---------------------------------------------------------------------------

export interface PaymentAuthorizationResult {
  status: string;
  authorizationId: string;
  amount: number;
  last4: string;
  brand: string;
  maskedNumber: string;
}

// ---------------------------------------------------------------------------
// PlaceOrderPayload — the composite payload passed to `placeOrder()`.
// ---------------------------------------------------------------------------

export interface PlaceOrderPayload {
  items: Array<{
    productId: string;
    title?: string;
    name?: string;
    quantity: number;
    price: number;
    image: string;
  }>;
  totals: {
    subtotal: number;
    tax: number;
    shipping: number;
    total: number;
  };
  checkoutForm: CheckoutForm;
  payment: PaymentAuthorizationResult;
  user?: { id: string } | null;
}
