import { useEffect, useState } from 'react';
import { PAYMENT_STATUS, REQUEST_STATUS } from '../constants/statuses';
import { placeOrder } from '../services/orderService';
import { authorizePayment } from '../services/paymentService';
import validateEmail from '../utils/validateEmail';
import type {
  CartItem,
  CartTotals,
  CheckoutForm,
  Order,
  PaymentStatus,
  RequestStatus,
  User,
} from '../types';

interface SubmitCheckoutPayload {
  items: CartItem[];
  totals: CartTotals;
  user?: { id: string } | null;
}

interface UseCheckoutReturn {
  checkoutForm: CheckoutForm;
  status: RequestStatus;
  paymentStatus: PaymentStatus;
  error: string;
  latestOrder: Order | null;
  setFieldValue: (name: keyof CheckoutForm, value: string) => void;
  submitCheckout: (payload: SubmitCheckoutPayload) => Promise<Order | null>;
}

function createInitialForm(user: User | null | undefined): CheckoutForm {
  var primaryAddress = user && user.savedAddresses && user.savedAddresses[0];

  return {
    email: (user && user.email) || '',
    fullName: (user && (user.fullName || [user.firstName, user.lastName].filter(Boolean).join(' '))) || '',
    address1: (primaryAddress && primaryAddress.address1) || '',
    city: (primaryAddress && primaryAddress.city) || '',
    state: (primaryAddress && primaryAddress.state) || '',
    postalCode:
      (primaryAddress && (primaryAddress.postalCode || primaryAddress.zip)) || '',
    cardName: '',
    cardNumber: '',
    expiry: '',
  };
}

export default function useCheckout(user: User | null | undefined): UseCheckoutReturn {
  var [checkoutForm, setCheckoutForm] = useState<CheckoutForm>(createInitialForm(user));
  var [status, setStatus] = useState<RequestStatus>(REQUEST_STATUS.idle as RequestStatus);
  var [paymentStatus, setPaymentStatus] = useState<PaymentStatus>(PAYMENT_STATUS.idle as PaymentStatus);
  var [error, setError] = useState('');
  var [latestOrder, setLatestOrder] = useState<Order | null>(null);

  useEffect(
    function refreshCheckoutForm() {
      setCheckoutForm(function mergeWithUser(currentForm) {
        return {
          ...createInitialForm(user),
          cardName: currentForm.cardName,
          cardNumber: currentForm.cardNumber,
          expiry: currentForm.expiry,
        };
      });
    },
    [user]
  );

  function setFieldValue(name: keyof CheckoutForm, value: string): void {
    setCheckoutForm(function updateField(currentForm) {
      return {
        ...currentForm,
        [name]: value,
      };
    });
  }

  async function submitCheckout(payload: SubmitCheckoutPayload): Promise<Order | null> {
    if (!validateEmail(checkoutForm.email)) {
      setError('Please enter a valid email address.');
      return null;
    }

    setStatus(REQUEST_STATUS.loading as RequestStatus);
    setPaymentStatus(PAYMENT_STATUS.idle as PaymentStatus);

    try {
      var payment = await authorizePayment(checkoutForm, payload.totals.total);
      setPaymentStatus(payment.status as PaymentStatus);

      var order = await placeOrder({
        items: payload.items,
        totals: payload.totals,
        checkoutForm: checkoutForm,
        payment: payment,
        user: payload.user,
      });

      setLatestOrder(order as Order);
      setStatus(REQUEST_STATUS.success as RequestStatus);
      setError('');
      return order as Order;
    } catch (err) {
      setStatus(REQUEST_STATUS.error as RequestStatus);
      setPaymentStatus(PAYMENT_STATUS.declined as PaymentStatus);
      setError('Checkout could not be completed.');
      return null;
    }
  }

  return {
    checkoutForm: checkoutForm,
    status: status,
    paymentStatus: paymentStatus,
    error: error,
    latestOrder: latestOrder,
    setFieldValue: setFieldValue,
    submitCheckout: submitCheckout,
  };
}
