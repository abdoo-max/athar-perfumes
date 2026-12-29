import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Heart, ShoppingBag, Wind } from 'lucide-react';
import { formatPriceQAR, type PerfumeProduct } from '../config/siteConfig';
import { useStore } from '../context/StoreContext';
import './ProductCard.css';

interface ProductCardProps {
  product: PerfumeProduct;
  index: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
  const [selectedSizeMl, setSelectedSizeMl] = useState<50 | 100>(100);
  const { isWishlisted, toggleWishlist, addToCart } = useStore();

  const activeSize =
    product.sizes.find((s) => s.ml === selectedSizeMl) ?? product.sizes[0];
  const wishlisted = isWishlisted(product.id);

  const keyNotes = [
    product.notes.top[0],
    product.notes.heart[0],
    product.notes.base[0],
  ].filter(Boolean);

  return (
    <article
      className="product-card"
      data-product-slug={product.slug}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Editorial Top Meta Line (No Boxed Badges Over Photo) */}
      <div className="product-editorial-top">
        <span className="product-edition-num">
          {product.editionNumber} · {product.familyAr}
        </span>

        <button
          type="button"
          className={`product-wishlist-btn ${wishlisted ? 'is-active' : ''}`}
          aria-label={
            wishlisted
              ? `إزالة ${product.nameAr} من المفضلة`
              : `إضافة ${product.nameAr} إلى المفضلة`
          }
          aria-pressed={wishlisted}
          onClick={() => toggleWishlist(product.id, product.nameAr)}
        >
          <Heart
            size={17}
            strokeWidth={1.5}
            fill={wishlisted ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      {/* Borderless Melted Studio Bottle Stage with Soft Ambient Glow */}
      <div className="product-card-media">
        <div className="product-ambient-glow" aria-hidden="true" />
        <Link
          to={`/product/${product.slug}`}
          className="product-card-image-link"
          aria-label={`عرض تفاصيل عطر ${product.nameAr}`}
        >
          <picture>
            <source media="(max-width: 640px)" srcSet={product.images.mobile} />
            <img
              src={product.images.primary}
              alt={`${product.nameAr} — ${product.nameEn}`}
              className="product-card-img"
              loading="lazy"
              width={864}
              height={1152}
            />
          </picture>
        </Link>
      </div>

      {/* Open Editorial Body */}
      <div className="product-card-body">
        <div className="product-card-heading">
          <div>
            <span className="product-name-en">{product.nameEn}</span>
            <h3 className="product-name-ar">
              <Link to={`/product/${product.slug}`}>{product.nameAr}</Link>
            </h3>
          </div>
          <div className="product-price-block">
            <span className="product-price-value">{formatPriceQAR(activeSize.priceQAR)}</span>
            <span className="product-price-size">{activeSize.label}</span>
          </div>
        </div>

        <p className="product-short-desc">{product.shortDescription}</p>

        {/* Minimal Notes Line */}
        <p className="product-notes-line" aria-label="أبرز النوتات العطرية">
          {keyNotes.join('  ·  ')}
        </p>

        {/* Hairline Performance Specs */}
        <div className="product-specs-grid">
          <div className="product-spec-item">
            <Clock size={13} strokeWidth={1.5} aria-hidden="true" />
            <span>{product.longevityLabel}</span>
          </div>
          <div className="product-spec-item">
            <Wind size={13} strokeWidth={1.5} aria-hidden="true" />
            <span>{product.projectionLabel}</span>
            <span className="projection-bars" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((bar) => (
                <i
                  key={bar}
                  className={bar <= product.projectionLevel ? 'is-filled' : ''}
                />
              ))}
            </span>
          </div>
        </div>

        {/* Hairline Size Switcher (50ml / 100ml) */}
        <div className="product-size-row" role="group" aria-label={`اختيار حجم ${product.nameAr}`}>
          {product.sizes.map((size) => {
            const isSelected = size.ml === activeSize.ml;
            return (
              <button
                key={size.ml}
                type="button"
                className={`size-pill-btn ${isSelected ? 'is-selected' : ''}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedSizeMl(size.ml)}
              >
                <span className="size-pill-ml">{size.label}</span>
                <span className="size-pill-price">{formatPriceQAR(size.priceQAR)}</span>
              </button>
            );
          })}
        </div>

        {/* Architectural Actions */}
        <div className="product-card-actions">
          <button
            type="button"
            className="btn btn-primary product-add-btn"
            onClick={() => addToCart(product.id, activeSize.ml, product.nameAr)}
          >
            <ShoppingBag size={15} strokeWidth={1.6} />
            <span>أضف للسلة</span>
          </button>

          <Link
            to={`/product/${product.slug}`}
            className="btn btn-ghost product-details-btn"
            aria-label={`تفاصيل عطر ${product.nameAr}`}
          >
            <span>التفاصيل</span>
          </Link>
        </div>
      </div>
    </article>
  );
};
