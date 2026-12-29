import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { siteConfig, type PerfumeProduct } from '../config/siteConfig';

export interface EngravingConfig {
  target: 'bottle' | 'card';
  text: string;
}

export interface CartItem {
  key: string;
  productId: string;
  sizeMl: 50 | 100;
  quantity: number;
  engraving?: EngravingConfig;
}

export interface HydratedCartItem extends CartItem {
  product: PerfumeProduct;
  unitPriceQAR: number;
  lineTotalQAR: number;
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
  hydratedCart: HydratedCartItem[];
  cartCount: number;
  subtotalQAR: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (
    productId: string,
    sizeMl: 50 | 100,
    productNameAr: string,
    engraving?: EngravingConfig,
    options?: { openDrawer?: boolean }
  ) => void;
  updateQuantity: (itemKey: string, delta: number) => void;
  removeFromCart: (itemKey: string) => void;
  clearCart: () => void;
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

function buildCartItemKey(
  productId: string,
  sizeMl: 50 | 100,
  engraving?: EngravingConfig
): string {
  const cleanText = engraving?.text.trim() ?? '';
  if (!cleanText || !engraving) {
    return `${productId}__${sizeMl}`;
  }
  return `${productId}__${sizeMl}__${engraving.target}__${cleanText}`;
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(WISHLIST_STORAGE_KEY, [])
  );
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(CART_STORAGE_KEY, [])
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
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

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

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
    (
      productId: string,
      sizeMl: 50 | 100,
      productNameAr: string,
      engraving?: EngravingConfig,
      options?: { openDrawer?: boolean }
    ) => {
      const normalizedEngraving: EngravingConfig | undefined =
        engraving && engraving.text.trim().length > 0
          ? { target: engraving.target, text: engraving.text.trim().slice(0, 12) }
          : undefined;

      const key = buildCartItemKey(productId, sizeMl, normalizedEngraving);

      setCartItems((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId,
            sizeMl,
            quantity: 1,
            engraving: normalizedEngraving,
          },
        ];
      });

      const engravingMsg = normalizedEngraving
        ? ` مع نقش «${normalizedEngraving.text}»`
        : '';
      showToast(`أُضيف «${productNameAr}» (${sizeMl} مل)${engravingMsg} إلى السلة`, 'bronze');

      if (options?.openDrawer) {
        setIsCartOpen(true);
      }
    },
    [showToast]
  );

  const updateQuantity = useCallback((itemKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === itemKey
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback(
    (itemKey: string) => {
      setCartItems((prev) => prev.filter((item) => item.key !== itemKey));
      showToast('تمت إزالة الإصدار من السلة', 'emerald');
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const hydratedCart = useMemo<HydratedCartItem[]>(() => {
    const items: HydratedCartItem[] = [];
    for (const item of cartItems) {
      const product = siteConfig.products.find((p) => p.id === item.productId);
      if (!product) continue;
      const sizeObj = product.sizes.find((s) => s.ml === item.sizeMl) ?? product.sizes[0];
      const unitPriceQAR = sizeObj.priceQAR;
      items.push({
        ...item,
        product,
        unitPriceQAR,
        lineTotalQAR: unitPriceQAR * item.quantity,
      });
    }
    return items;
  }, [cartItems]);

  const cartCount = useMemo(
    () => hydratedCart.reduce((sum, item) => sum + item.quantity, 0),
    [hydratedCart]
  );

  const subtotalQAR = useMemo(
    () => hydratedCart.reduce((sum, item) => sum + item.lineTotalQAR, 0),
    [hydratedCart]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      wishlistIds,
      toggleWishlist,
      isWishlisted,
      cartItems,
      hydratedCart,
      cartCount,
      subtotalQAR,
      isCartOpen,
      openCart,
      closeCart,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toast,
      showToast,
      dismissToast,
    }),
    [
      wishlistIds,
      toggleWishlist,
      isWishlisted,
      cartItems,
      hydratedCart,
      cartCount,
      subtotalQAR,
      isCartOpen,
      openCart,
      closeCart,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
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
