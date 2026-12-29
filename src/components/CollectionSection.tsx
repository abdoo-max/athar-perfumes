import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Heart, Search, X } from 'lucide-react';
import { siteConfig, type PerfumeCategory } from '../config/siteConfig';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';
import './CollectionSection.css';

interface CollectionSectionProps {
  selectedCategory: PerfumeCategory;
  onSelectCategory: (category: PerfumeCategory) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  wishlistOnly: boolean;
  onToggleWishlistOnly: () => void;
}

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function normalizeArabicText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim();
}

export const CollectionSection: React.FC<CollectionSectionProps> = ({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  wishlistOnly,
  onToggleWishlistOnly,
}) => {
  const { wishlistIds } = useStore();

  const filteredProducts = useMemo(() => {
    const query = normalizeArabicText(searchQuery);

    return siteConfig.products.filter((product) => {
      if (wishlistOnly && !wishlistIds.includes(product.id)) {
        return false;
      }

      if (selectedCategory !== 'all' && !product.categories.includes(selectedCategory)) {
        return false;
      }

      if (!query) return true;

      const searchableText = normalizeArabicText(
        [
          product.nameAr,
          product.nameEn,
          product.subtitleAr,
          product.shortDescription,
          product.familyAr,
          product.familyEn,
          ...product.notes.top,
          ...product.notes.heart,
          ...product.notes.base,
        ].join(' ')
      );

      return searchableText.includes(query);
    });
  }, [selectedCategory, searchQuery, wishlistOnly, wishlistIds]);

  const hasActiveFilters =
    selectedCategory !== 'all' || searchQuery.trim().length > 0 || wishlistOnly;

  const resetAllFilters = () => {
    onSelectCategory('all');
    onSearchChange('');
    if (wishlistOnly) onToggleWishlistOnly();
  };

  return (
    <section id="collection" className="athar-collection-section" aria-labelledby="collection-heading">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
        >
          <span className="section-eyebrow">المنيو الخاص · Collection</span>
          <h2 id="collection-heading" className="section-title">
            مجموعة إصدارات أَثَر
          </h2>
          <p className="section-subtitle">
            ستة توقيعات عطرية متفردة صُمّمت بعناية لتجمع أصالة العود والشرق برهافة العطور
            الفرنسية النيش. اختر الحجم المناسب لاستعراض السعر الفوري بالريال القطري.
          </p>
        </motion.div>

        {/* Hairline Filter, Instant Search & Wishlist Bar */}
        <motion.div
          className="collection-toolbar"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1, ease: LUXURY_EASE }}
        >
          <div className="collection-categories" role="tablist" aria-label="تصنيفات العطور">
            {siteConfig.categories.map((category) => {
              const isSelected = !wishlistOnly && selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`category-tab-btn ${isSelected ? 'is-active' : ''}`}
                  onClick={() => {
                    if (wishlistOnly) onToggleWishlistOnly();
                    onSelectCategory(category.id);
                  }}
                >
                  {category.label}
                </button>
              );
            })}

            <button
              type="button"
              id="wishlist-filter-btn"
              className={`category-tab-btn category-wishlist-btn ${wishlistOnly ? 'is-active' : ''}`}
              aria-pressed={wishlistOnly}
              onClick={onToggleWishlistOnly}
            >
              <Heart
                size={15}
                strokeWidth={1.7}
                fill={wishlistOnly ? 'currentColor' : 'none'}
              />
              <span>المفضلة ({wishlistIds.length})</span>
            </button>
          </div>

          <div className="collection-search-wrap">
            <label htmlFor="perfume-search-input" className="sr-only">
              ابحث باسم العطر أو المكونات أو العائلة العطرية
            </label>
            <Search size={17} strokeWidth={1.7} className="collection-search-icon" aria-hidden="true" />
            <input
              id="perfume-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="ابحث بالاسم، العود، الزعفران، أو العائلة..."
              className="collection-search-input"
              autoComplete="off"
            />
            {searchQuery && (
              <button
                type="button"
                className="collection-search-clear"
                aria-label="مسح البحث"
                onClick={() => onSearchChange('')}
              >
                <X size={15} strokeWidth={1.8} />
              </button>
            )}
          </div>
        </motion.div>

        {/* Active Result Summary */}
        <div className="collection-status-bar">
          <p className="collection-results-count">
            عرض <strong>{filteredProducts.length}</strong> من أصل{' '}
            <strong>{siteConfig.products.length}</strong> إصدارات
            {searchQuery.trim() ? ` للبحث عن «${searchQuery.trim()}»` : ''}
            {wishlistOnly ? ' ضمن قائمتك المفضلة' : ''}
          </p>

          {hasActiveFilters && (
            <button type="button" className="collection-reset-btn" onClick={resetAllFilters}>
              إعادة ضبط التصفية
            </button>
          )}
        </div>

        {/* Products Grid or Refined Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="collection-grid">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <motion.div
            className="collection-empty-state"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
          >
            <p className="collection-empty-title">
              {wishlistOnly
                ? 'قائمة المفضلة فارغة حالياً'
                : 'لم نعثر على عطر يطابق معايير البحث'}
            </p>
            <p className="collection-empty-desc">
              {wishlistOnly
                ? 'اضغط على رمز القلب في أي إصدار لحفظه هنا والعودة إليه في أي وقت.'
                : 'جرّب البحث بمكوّن آخر مثل العود، الزعفران، العنبر، البرغموت، أو استعرض جميع الإصدارات.'}
            </p>
            <button type="button" className="btn btn-secondary" onClick={resetAllFilters}>
              عرض جميع الإصدارات
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};
