import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, ShoppingBag, Sparkles } from 'lucide-react';
import { formatPriceQAR, siteConfig } from '../config/siteConfig';
import { useStore } from '../context/StoreContext';
import './EngravingStudioSection.css';

interface EngravingStudioSectionProps {
  selectedProductIdFromQuiz?: string | null;
}

const MAX_ENGRAVING_LENGTH = 12;
const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const EngravingStudioSection: React.FC<EngravingStudioSectionProps> = ({
  selectedProductIdFromQuiz,
}) => {
  const [productId, setProductId] = useState<string>(siteConfig.products[0].id);
  const [target, setTarget] = useState<'bottle' | 'card'>('bottle');
  const [engravingText, setEngravingText] = useState<string>('أَثَر');
  const [sizeMl, setSizeMl] = useState<50 | 100>(100);
  const { addToCart, showToast } = useStore();

  useEffect(() => {
    if (selectedProductIdFromQuiz) {
      setProductId(selectedProductIdFromQuiz);
    }
  }, [selectedProductIdFromQuiz]);

  const product =
    siteConfig.products.find((p) => p.id === productId) ?? siteConfig.products[0];
  const activeSize =
    product.sizes.find((s) => s.ml === sizeMl) ?? product.sizes[0];

  const trimmedText = engravingText.trim();
  const isLatin = /^[A-Za-z0-9\s.&'-]+$/.test(trimmedText);

  const handleAddEngraved = () => {
    if (!trimmedText) {
      showToast('يرجى كتابة الاسم أو العبارة المراد نقشها (حتى 12 حرفاً).', 'bronze');
      return;
    }

    addToCart(
      product.id,
      activeSize.ml,
      product.nameAr,
      { target, text: trimmedText },
      { openDrawer: true }
    );
  };

  return (
    <section
      id="engraving"
      className="athar-engraving-section"
      aria-labelledby="engraving-heading"
    >
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
        >
          <span className="section-eyebrow">حرفية التخصيص · Bespoke Engraving</span>
          <h2 id="engraving-heading" className="section-title">
            معاينة النقش البرونزي المباشر
          </h2>
          <p className="section-subtitle">
            اجعل الإصدار قطعة فريدة تحمل اسمك أو إهداءً شخصياً؛ اكتب حتى ١٢ حرفاً بالعربية أو
            الإنجليزية وشاهد النقش البرونزي المحفور مباشرة قبل إضافته للسلة.
          </p>
        </motion.div>

        <div className="engraving-studio-grid">
          {/* Realistic Live Preview Stage */}
          <motion.div
            className="engraving-preview-stage"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: LUXURY_EASE }}
          >
            {target === 'bottle' ? (
              <div className="engraving-bottle-canvas" data-testid="engraving-bottle-preview">
                <img
                  src={product.images.primary}
                  alt={`معاينة نقش على قارورة ${product.nameAr}`}
                  className="engraving-bottle-photo editorial-melt-img"
                  width={864}
                  height={1152}
                />

                {/* Realistic Brushed-Bronze Etched Plaque / Glass Engraving Overlay */}
                <div className="engraving-etch-anchor" aria-live="polite">
                  <div className="engraving-etch-plate">
                    <span className="engraving-etch-sheen" aria-hidden="true" />
                    <span className="engraving-etch-micro">BESPOKE · ATHAR DOHA</span>
                    <span
                      className={`engraving-etch-text ${isLatin ? 'is-latin' : 'is-arabic'}`}
                      data-testid="engraving-live-text"
                    >
                      {trimmedText || 'اكتب نقشك هنا'}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="engraving-card-canvas" data-testid="engraving-card-preview">
                <div className="luxury-gift-card">
                  <div className="gift-card-inner-frame">
                    <div className="gift-card-crest">
                      <span className="gift-card-ar">أَثَر</span>
                      <span className="gift-card-en">ATHAR · DOHA</span>
                    </div>

                    <div className="gift-card-inscription-zone" aria-live="polite">
                      <span className="gift-card-label">إهداء خاص · PERSONALIZED EDITION</span>
                      <p
                        className={`gift-card-engraved-text ${isLatin ? 'is-latin' : 'is-arabic'}`}
                        data-testid="engraving-live-text"
                      >
                        {trimmedText || 'اكتب إهداءك هنا'}
                      </p>
                    </div>

                    <div className="gift-card-footer">
                      <span>{product.nameAr}</span>
                      <span>{product.nameEn} · {activeSize.label}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          {/* Atelier Controls Column */}
          <motion.div
            className="engraving-controls-col"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.12, ease: LUXURY_EASE }}
          >
            {/* 1. Choose Perfume */}
            <div className="engraving-control-block">
              <label htmlFor="engraving-product-select" className="engraving-label">
                ١. اختر الإصدار العطري
              </label>
              <select
                id="engraving-product-select"
                className="engraving-select"
                value={product.id}
                onChange={(e) => setProductId(e.target.value)}
              >
                {siteConfig.products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.editionNumber} — {p.nameAr} ({p.nameEn})
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Choose Bottle vs Gift Card */}
            <div className="engraving-control-block">
              <span className="engraving-label">٢. موضع النقش البرونزي</span>
              <div className="engraving-target-tabs" role="radiogroup" aria-label="موضع النقش">
                <button
                  type="button"
                  role="radio"
                  aria-checked={target === 'bottle'}
                  className={`engraving-target-btn ${target === 'bottle' ? 'is-selected' : ''}`}
                  onClick={() => setTarget('bottle')}
                >
                  <Sparkles size={15} strokeWidth={1.6} />
                  <span>نقش على القارورة</span>
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={target === 'card'}
                  className={`engraving-target-btn ${target === 'card' ? 'is-selected' : ''}`}
                  onClick={() => setTarget('card')}
                >
                  <Gift size={15} strokeWidth={1.6} />
                  <span>نقش على بطاقة الإهداء</span>
                </button>
              </div>
            </div>

            {/* 3. Custom Inscription Input (Max 12 chars) */}
            <div className="engraving-control-block">
              <div className="engraving-input-head">
                <label htmlFor="engraving-text-input" className="engraving-label">
                  ٣. النص المراد نقشه (عربي أو إنجليزي)
                </label>
                <span className="engraving-char-counter">
                  {engravingText.length} / {MAX_ENGRAVING_LENGTH}
                </span>
              </div>
              <input
                id="engraving-text-input"
                type="text"
                maxLength={MAX_ENGRAVING_LENGTH}
                value={engravingText}
                onChange={(e) => setEngravingText(e.target.value.slice(0, MAX_ENGRAVING_LENGTH))}
                placeholder="مثال: نورة أو A.K"
                className="engraving-text-input"
                autoComplete="off"
              />
              <div className="engraving-presets">
                {['أَثَر', 'الدوحة', 'A.M', 'NOURA'].map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    className="engraving-preset-chip"
                    onClick={() => setEngravingText(sample)}
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Size & Add to Cart */}
            <div className="engraving-control-block">
              <span className="engraving-label">٤. الحجم والسعر</span>
              <div className="engraving-size-grid">
                {product.sizes.map((size) => (
                  <button
                    key={size.ml}
                    type="button"
                    className={`size-pill-btn ${size.ml === activeSize.ml ? 'is-selected' : ''}`}
                    onClick={() => setSizeMl(size.ml)}
                  >
                    <span className="size-pill-ml">{size.label}</span>
                    <span className="size-pill-price">{formatPriceQAR(size.priceQAR)}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              id="engraving-add-to-cart-btn"
              className="btn btn-primary engraving-add-btn"
              onClick={handleAddEngraved}
            >
              <ShoppingBag size={17} strokeWidth={1.6} />
              <span>
                أضف «{product.nameAr}» بالنقش للسلة — {formatPriceQAR(activeSize.priceQAR)}
              </span>
            </button>

            <p className="engraving-helper-note">
              يُحفظ تخصيص النقش مرتبطاً بهذا العطر تحديداً داخل السلة، ويبقى محفوظاً عند تعديل
              الكمية أو إعادة تحميل الصفحة.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
