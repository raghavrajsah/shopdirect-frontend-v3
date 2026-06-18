/**
 * User & authentication domain types.
 */

// ---------------------------------------------------------------------------
// Address — used both in `User.savedAddresses` and `Order.shippingAddress`.
// The legacy data inconsistently uses `postalCode` vs `zip`.
// ---------------------------------------------------------------------------

export interface Address {
  id: string;
  label?: string;
  name?: string;
  address1: string;
  city: string;
  state: string;
  postalCode?: string;
  zip?: string;
  country?: string;
}

// ---------------------------------------------------------------------------
// Loyalty program
// ---------------------------------------------------------------------------

export interface Loyalty {
  tier: string;
  points: number;
}

// ---------------------------------------------------------------------------
// User preferences
// ---------------------------------------------------------------------------

export interface UserPreferences {
  currency: string;
  marketingOptIn: boolean;
}

// ---------------------------------------------------------------------------
// User — the authenticated shopper profile
// ---------------------------------------------------------------------------

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone: string | null;
  loyalty: Loyalty;
  cartId: string;
  preferences: UserPreferences;
  savedAddresses: Address[];
}

// ---------------------------------------------------------------------------
// LoginCredentials — payload sent to the login endpoint
// ---------------------------------------------------------------------------

export interface LoginCredentials {
  email: string;
  password: string;
}

// ---------------------------------------------------------------------------
// LoginResponse — shape returned by `POST /login`
// ---------------------------------------------------------------------------

export interface LoginResponse {
  token: string;
  user: User;
}
