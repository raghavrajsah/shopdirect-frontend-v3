interface Routes {
  home: string;
  productDetail: string;
  cart: string;
  checkout: string;
  orderConfirmation: string;
  profile: string;
}

export const ROUTES: Routes = {
  home: '/',
  productDetail: '/products/:productId',
  cart: '/cart',
  checkout: '/checkout',
  orderConfirmation: '/order-confirmation/:orderId',
  profile: '/profile',
};
