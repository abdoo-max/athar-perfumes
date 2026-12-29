import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';

export interface CartItem {
  key: string;
  productId: string;
  sizeMl: 50 | 100;
  quantity: number;
  engraving?: {
    target: 'bottle' | 'card';
    text: string;
  };
}

export interface ToastMessage {
  id: number;
  text: string;
  tone?: 'bronze' | 'emerald';
}

interface StoreContextValue {
  wishlistIds: string[];
  toggleWishlist: (productId: string, productNameAr?: string) => void;
  isWishlisted: (productId: string) => boolean;
  cartItems: CartItem[];
  cartCount: number;
  addToCart: (productId: string, sizeMl: 50 | 100, productNameAr: string) => void;
  toast: ToastMessage | null;
  showToast: (text: string, tone?: 'bronze' | 'emerald') => void;
  dismissToast: () => void;
}

const WISHLIST_STORAGE_KEY = 'athar_wishlist_v1';
const CART_STORAGE_KEY = 'athar_cart_v1';

const StoreContext = createContext<StoreContextValue | null>(null);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(WISHLIST_STORAGE_KEY, [])
  );
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(CART_STORAGE_KEY, [])
  );
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [cartItems]);

  const showToast = useCallback((text: string, tone: 'bronze' | 'emerald' = 'bronze') => {
    setToast({ id: Date.now(), text, tone });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast((current) => (current?.id === toast.id ? null : current));
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const toggleWishlist = useCallback(
    (productId: string, productNameAr?: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        if (productNameAr) {
          showToast(
            exists
              ? `تمت إزالة «${productNameAr}» من المفضلة`
              : `تمت إضافة «${productNameAr}» إلى المفضلة`,
            'emerald'
          );
        }
        return next;
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const addToCart = useCallback(
    (productId: string, sizeMl: 50 | 100, productNameAr: string) => {
      const key = `${productId}__${sizeMl}`;
      setCartItems((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [...prev, { key, productId, sizeMl, quantity: 1 }];
      });
      showToast(`أُضيف «${productNameAr}» (${sizeMl} مل) إلى السلة`, 'bronze');
    },
    [showToast]
  );

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      wishlistIds,
      toggleWishlist,
      isWishlisted,
      cartItems,
      cartCount,
      addToCart,
      toast,
      showToast,
      dismissToast,
    }),
    [
      wishlistIds,
      toggleWishlist,
      isWishlisted,
      cartItems,
      cartCount,
      addToCart,
      toast,
      showToast,
      dismissToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
