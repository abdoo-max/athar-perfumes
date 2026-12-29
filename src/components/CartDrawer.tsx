import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from 'lucide-react';
import { formatPriceQAR } from '../config/siteConfig';
import { useStore } from '../context/StoreContext';
import './CartDrawer.css';

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    closeCart,
    hydratedCart,
    cartCount,
    subtotalQAR,
    updateQuantity,
    removeFromCart,
  } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen, closeCart]);

  const handleGoToCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  const handleBrowseCollection = () => {
    closeCart();
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate('/');
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="cart-drawer-portal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            className="cart-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
          />

          {/* RTL Slide-In Panel */}
          <motion.aside
            className="cart-drawer-panel"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
          >
            <header className="cart-drawer-header">
              <div className="cart-drawer-title-group">
                <ShoppingBag size={18} strokeWidth={1.6} />
                <h2 id="cart-drawer-title">حقيبة المقتنيات ({cartCount})</h2>
              </div>

              <button
                type="button"
                id="cart-close-btn"
                className="cart-close-btn"
                aria-label="إغلاق السلة"
                onClick={closeCart}
              >
                <X size={20} strokeWidth={1.6} />
              </button>
            </header>

            {hydratedCart.length === 0 ? (
              <div className="cart-empty-body">
                <span className="cart-empty-mark">أَثَر</span>
                <p className="cart-empty-heading">حقيبة المقتنيات فارغة حالياً</p>
                <p className="cart-empty-copy">
                  استكشف ستة إصدارات حصرية من دار أَثَر، أو خصّص زجاجتك بنقش برونزي يحمل اسمك.
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleBrowseCollection}
                >
                  استكشف المنيو
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items-list">
                  {hydratedCart.map((item) => (
                    <article key={item.key} className="cart-line-item">
                      <Link
                        to={`/product/${item.product.slug}`}
                        className="cart-item-thumb-link"
                        onClick={closeCart}
                      >
                        <img
                          src={item.product.images.mobile}
                          alt={item.product.nameAr}
                          className="cart-item-thumb"
                          width={76}
                          height={96}
                        />
                      </Link>

                      <div className="cart-item-details">
                        <div className="cart-item-top">
                          <div>
                            <span className="cart-item-en">{item.product.nameEn}</span>
                            <h3 className="cart-item-ar">
                              <Link to={`/product/${item.product.slug}`} onClick={closeCart}>
                                {item.product.nameAr}
                              </Link>
                            </h3>
                          </div>
                          <button
                            type="button"
                            className="cart-remove-btn"
                            aria-label={`حذف ${item.product.nameAr} من السلة`}
                            onClick={() => removeFromCart(item.key)}
                          >
                            <Trash2 size={15} strokeWidth={1.6} />
                          </button>
                        </div>

                        <div className="cart-item-meta">
                          <span>الحجم: {item.sizeMl} مل</span>
                          <span>·</span>
                          <span>{formatPriceQAR(item.unitPriceQAR)}</span>
                        </div>

                        {item.engraving?.text && (
                          <div className="cart-item-engraving" data-testid="cart-item-engraving">
                            <Sparkles size={13} strokeWidth={1.6} />
                            <span>
                              {item.engraving.target === 'bottle'
                                ? 'نقش على القارورة:'
                                : 'نقش على بطاقة الإهداء:'}{' '}
                              <strong>«{item.engraving.text}»</strong>
                            </span>
                          </div>
                        )}

                        <div className="cart-item-footer">
                          <div className="cart-qty-control" aria-label="تعديل الكمية">
                            <button
                              type="button"
                              className="cart-qty-btn"
                              aria-label="تقليل الكمية"
                              onClick={() => updateQuantity(item.key, -1)}
                            >
                              <Minus size={13} strokeWidth={1.7} />
                            </button>
                            <span className="cart-qty-value">{item.quantity}</span>
                            <button
                              type="button"
                              className="cart-qty-btn"
                              aria-label="زيادة الكمية"
                              onClick={() => updateQuantity(item.key, 1)}
                            >
                              <Plus size={13} strokeWidth={1.7} />
                            </button>
                          </div>

                          <strong className="cart-line-total">
                            {formatPriceQAR(item.lineTotalQAR)}
                          </strong>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                <footer className="cart-drawer-footer">
                  <div className="cart-summary-rows">
                    <div className="cart-summary-row">
                      <span>المجموع الفرعي</span>
                      <span>{formatPriceQAR(subtotalQAR)}</span>
                    </div>
                    <div className="cart-summary-row cart-summary-total">
                      <span>الإجمالي التقديري</span>
                      <strong>{formatPriceQAR(subtotalQAR)}</strong>
                    </div>
                  </div>

                  <p className="cart-delivery-hint">
                    تُؤكد تفاصيل التوصيل داخل قطر وطريقة الدفع في الخطوة التالية.
                  </p>

                  <button
                    type="button"
                    id="cart-whatsapp-checkout-btn"
                    className="btn btn-primary cart-checkout-btn"
                    onClick={handleGoToCheckout}
                  >
                    <MessageCircle size={17} strokeWidth={1.7} />
                    <span>إتمام الطلب عبر واتساب</span>
                  </button>
                </footer>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
