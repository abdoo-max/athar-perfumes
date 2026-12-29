import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Clock,
  Gift,
  Heart,
  Package,
  ShoppingBag,
  Sparkles,
  Wind,
} from 'lucide-react';
import { formatPriceQAR, siteConfig } from '../config/siteConfig';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import './ProductDetailPage.css';

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = useMemo(
    () => siteConfig.products.find((p) => p.slug === slug),
    [slug]
  );

  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [selectedSizeMl, setSelectedSizeMl] = useState<50 | 100>(100);
  const { isWishlisted, toggleWishlist, addToCart } = useStore();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setActivePhotoIndex(0);
    setSelectedSizeMl(100);
  }, [slug]);

  useEffect(() => {
    if (product) {
      document.title = `${product.nameAr} (${product.nameEn}) — ${siteConfig.brand.fullTitle}`;
    } else {
      document.title = `الإصدار غير موجود — ${siteConfig.brand.fullTitle}`;
    }
    return () => {
      document.title = 'أَثَر | ATHAR — دار العطور النيش الفاخرة في قطر';
    };
  }, [product]);

  if (!product) {
    return (
      <main className="product-not-found container">
        <h1>الإصدار المطلوب غير متوفر</h1>
        <p>يمكنك العودة لاستعراض جميع عطور دار أَثَر النادرة.</p>
        <Link to="/" className="btn btn-primary">
          <ArrowRight size={17} strokeWidth={1.7} />
          <span>العودة إلى الرئيسية</span>
        </Link>
      </main>
    );
  }

  const activeSize =
    product.sizes.find((s) => s.ml === selectedSizeMl) ?? product.sizes[0];
  const activePhoto = product.images.gallery[activePhotoIndex] ?? product.images.gallery[0];
  const wishlisted = isWishlisted(product.id);

  const relatedProducts = siteConfig.products
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  return (
    <main className="product-detail-page">
      <div className="container">
        {/* Breadcrumb & Back */}
        <nav className="detail-breadcrumb" aria-label="مسار التصفح">
          <Link to="/" className="detail-back-link">
            <ArrowRight size={16} strokeWidth={1.7} />
            <span>العودة إلى المنيو</span>
          </Link>
          <span className="detail-breadcrumb-sep" aria-hidden="true">/</span>
          <span className="detail-breadcrumb-current">{product.nameAr}</span>
        </nav>

        {/* Two-Column Editorial Product Stage */}
        <section className="detail-hero-grid" aria-labelledby="detail-product-title">
          {/* Multi-Photo Gallery */}
          <motion.div
            className="detail-gallery"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: LUXURY_EASE }}
          >
            <figure className="detail-main-figure">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePhoto.src}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="detail-main-img"
                  width={864}
                  height={1152}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: LUXURY_EASE }}
                />
              </AnimatePresence>
              <span className="detail-edition-badge">{product.editionNumber}</span>
              <figcaption className="detail-photo-caption">{activePhoto.caption}</figcaption>
            </figure>

            <div className="detail-thumbs-row" role="tablist" aria-label="صور العطر">
              {product.images.gallery.map((photo, idx) => (
                <button
                  key={`${photo.src}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={idx === activePhotoIndex}
                  className={`detail-thumb-btn ${idx === activePhotoIndex ? 'is-active' : ''}`}
                  onClick={() => setActivePhotoIndex(idx)}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="detail-thumb-img"
                    loading="lazy"
                    width={160}
                    height={160}
                  />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Product Details & Specifications */}
          <div className="detail-info-col">
            <div className="detail-top-meta">
              <span className="detail-family-label">
                {product.familyAr} · {product.familyEn}
              </span>
              <span className="detail-concentration">{product.concentration}</span>
            </div>

            <span className="detail-name-en">{product.nameEn}</span>
            <h1 id="detail-product-title" className="detail-name-ar">
              {product.nameAr}
            </h1>
            <p className="detail-subtitle">{product.subtitleAr}</p>

            <div className="detail-price-row">
              <span className="detail-price-amount">{formatPriceQAR(activeSize.priceQAR)}</span>
              <span className="detail-price-note">شامل صندوق الاقتناء الفاخر · {activeSize.label}</span>
            </div>

            <p className="detail-description">{product.fullDescription}</p>

            {/* Size Selection */}
            <div className="detail-block">
              <h2 className="detail-block-title">اختر الحجم</h2>
              <div className="detail-size-options" role="radiogroup" aria-label="الأحجام المتوفرة">
                {product.sizes.map((size) => {
                  const isSelected = size.ml === activeSize.ml;
                  return (
                    <button
                      key={size.ml}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      className={`detail-size-card ${isSelected ? 'is-selected' : ''}`}
                      onClick={() => setSelectedSizeMl(size.ml)}
                    >
                      <span className="detail-size-ml">{size.label}</span>
                      <span className="detail-size-price">{formatPriceQAR(size.priceQAR)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary Actions */}
            <div className="detail-actions-row">
              <button
                type="button"
                id="detail-add-to-cart"
                className="btn btn-primary detail-add-btn"
                onClick={() =>
                  addToCart(product.id, activeSize.ml, product.nameAr, undefined, {
                    openDrawer: true,
                  })
                }
              >
                <ShoppingBag size={18} strokeWidth={1.7} />
                <span>أضف للسلة — {formatPriceQAR(activeSize.priceQAR)}</span>
              </button>

              <button
                type="button"
                id="detail-wishlist-btn"
                className={`btn btn-secondary detail-wishlist-btn ${wishlisted ? 'is-active' : ''}`}
                aria-pressed={wishlisted}
                onClick={() => toggleWishlist(product.id, product.nameAr)}
              >
                <Heart
                  size={18}
                  strokeWidth={1.7}
                  fill={wishlisted ? 'currentColor' : 'none'}
                />
                <span>{wishlisted ? 'في المفضلة' : 'حفظ للمفضلة'}</span>
              </button>
            </div>

            {/* Longevity & Projection */}
            <div className="detail-metrics-grid">
              <div className="detail-metric-box">
                <Clock size={18} strokeWidth={1.6} />
                <div>
                  <span className="metric-label">الثبات</span>
                  <strong className="metric-value">{product.longevityLabel}</strong>
                </div>
              </div>
              <div className="detail-metric-box">
                <Wind size={18} strokeWidth={1.6} />
                <div>
                  <span className="metric-label">الفوحان</span>
                  <strong className="metric-value">{product.projectionLabel}</strong>
                </div>
              </div>
            </div>

            {/* Olfactory Notes Pyramid */}
            <div className="detail-block detail-notes-card">
              <h2 className="detail-block-title">الهرم العطري للإصدار</h2>
              <div className="detail-notes-list">
                <div className="detail-note-tier">
                  <span className="note-tier-label">النوتات العليا · TOP</span>
                  <p className="note-tier-items">{product.notes.top.join(' · ')}</p>
                </div>
                <div className="detail-note-tier">
                  <span className="note-tier-label">نوتات القلب · HEART</span>
                  <p className="note-tier-items">{product.notes.heart.join(' · ')}</p>
                </div>
                <div className="detail-note-tier">
                  <span className="note-tier-label">نوتات القاعدة · BASE</span>
                  <p className="note-tier-items">{product.notes.base.join(' · ')}</p>
                </div>
              </div>
            </div>

            {/* Optional Engraving Before Adding to Cart */}
            <div className="detail-atelier-cards">
              <div className="atelier-info-card">
                <div className="atelier-info-head">
                  <Sparkles size={17} strokeWidth={1.6} />
                  <h3>خيارات النقش البرونزي الشخصي (اختياري)</h3>
                </div>
                <p style={{ marginBottom: '0.85rem' }}>
                  أضف نقشاً برونزياً مخصصاً حتى ١٢ حرفاً على القارورة أو بطاقة الإهداء، أو{' '}
                  <Link
                    to="/#engraving"
                    style={{
                      color: 'var(--color-bronze-light)',
                      borderBottom: '1px solid var(--hairline-strong)',
                    }}
                  >
                    جرّب المعاينة المباشرة في استوديو النقش
                  </Link>
                  .
                </p>
              </div>

              <div className="atelier-info-card">
                <div className="atelier-info-head">
                  <Package size={17} strokeWidth={1.6} />
                  <h3>التغليف وصندوق الاقتناء</h3>
                </div>
                <p>{product.packagingInfo}</p>
              </div>

              <div className="atelier-info-card">
                <div className="atelier-info-head">
                  <Gift size={17} strokeWidth={1.6} />
                  <h3>التوصيل داخل قطر</h3>
                </div>
                <p>{siteConfig.delivery.summaryNote}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Related Editions */}
        <section className="detail-related-section" aria-labelledby="related-heading">
          <div className="detail-related-header">
            <span className="section-eyebrow">استكشف المزيد</span>
            <h2 id="related-heading" className="section-title">
              إصدارات أخرى من دار أَثَر
            </h2>
          </div>

          <div className="collection-grid">
            {relatedProducts.map((relProduct, idx) => (
              <ProductCard key={relProduct.id} product={relProduct} index={idx} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};
