import { createContext, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { buildCartItem, syncCart } from '../services/cartService';
import type { CartItem, Product } from '../types';

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  lastAddedProductId: string | null;
  addToCart: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
}

interface CartProviderProps {
  children: ReactNode;
}

var CartContext = createContext<CartContextValue | null>(null);
var CART_STORAGE_KEY = 'shopdirect-cart';

export function CartProvider(props: CartProviderProps) {
  var children = props.children;
  var [items, setItems] = useState<CartItem[]>([]);
  var [isDrawerOpen, setIsDrawerOpen] = useState(false);
  var [lastAddedProductId, setLastAddedProductId] = useState<string | null>(null);
  var hasHydrated = useRef(false);

  function openDrawer(): void {
    setIsDrawerOpen(true);
  }

  function closeDrawer(): void {
    setIsDrawerOpen(false);
  }

  function addToCart(product: Product, quantity?: number): void {
    var nextItem: CartItem = buildCartItem(product, quantity || 1);

    setItems(function updateCart(currentItems: CartItem[]): CartItem[] {
      var existingItem = currentItems.find(function matchItem(item: CartItem): boolean {
        return (item.productId || item.id) === nextItem.productId;
      });

      if (!existingItem) {
        return currentItems.concat(nextItem);
      }

      return currentItems.map(function mergeItem(item: CartItem): CartItem {
        if ((item.productId || item.id) !== nextItem.productId) {
          return item;
        }

        return {
          ...item,
          quantity: item.quantity + nextItem.quantity,
        };
      });
    });

    setLastAddedProductId(nextItem.productId);
    setIsDrawerOpen(true);
  }

  function updateQuantity(productId: string, quantity: number): void {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setItems(function updateExistingItems(currentItems: CartItem[]): CartItem[] {
      return currentItems.map(function updateItem(item: CartItem): CartItem {
        if ((item.productId || item.id) !== productId) {
          return item;
        }

        return {
          ...item,
          quantity: quantity,
        };
      });
    });
  }

  function removeFromCart(productId: string): void {
    setItems(function filterItems(currentItems: CartItem[]): CartItem[] {
      return currentItems.filter(function removeItem(item: CartItem): boolean {
        return (item.productId || item.id) !== productId;
      });
    });
  }

  function clearCart(): void {
    setItems([]);
  }

  useEffect(function hydrateCart() {
    var storedCart = window.localStorage.getItem(CART_STORAGE_KEY);

    if (storedCart) {
      setItems(JSON.parse(storedCart) as CartItem[]);
    }

    hasHydrated.current = true;
  }, []);

  useEffect(
    function persistCart() {
      if (!hasHydrated.current) {
        return;
      }

      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
      syncCart(items).catch(function ignoreCartSyncError() {});
    },
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items: items,
        isDrawerOpen: isDrawerOpen,
        lastAddedProductId: lastAddedProductId,
        addToCart: addToCart,
        updateQuantity: updateQuantity,
        removeFromCart: removeFromCart,
        clearCart: clearCart,
        openDrawer: openDrawer,
        closeDrawer: closeDrawer,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartContext;
