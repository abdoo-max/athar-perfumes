import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { FragrancePyramid } from '../components/FragrancePyramid';
import { CollectionSection } from '../components/CollectionSection';
import { siteConfig, type PerfumeCategory } from '../config/siteConfig';

interface HomePageProps {
  wishlistFilterTrigger: number;
}

export const HomePage: React.FC<HomePageProps> = ({ wishlistFilterTrigger }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<PerfumeCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlistOnly, setWishlistOnly] = useState(
    () => searchParams.get('wishlist') === '1'
  );

  useEffect(() => {
    if (searchParams.get('wishlist') === '1') {
      setWishlistOnly(true);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    if (wishlistFilterTrigger > 0) {
      setWishlistOnly(true);
    }
  }, [wishlistFilterTrigger]);

  const handleSelectIngredient = (ingredientNameAr: string) => {
    setWishlistOnly(false);
    setSelectedCategory('all');
    // Match root Arabic keyword cleanly (strip leading "ال")
    const rootTerm = ingredientNameAr.startsWith('ال')
      ? ingredientNameAr.slice(2)
      : ingredientNameAr;
    setSearchQuery(rootTerm);

    const collectionEl = document.getElementById('collection');
    if (collectionEl) {
      collectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main>
      <HeroSection />
      <FragrancePyramid onSelectIngredient={handleSelectIngredient} />
      <CollectionSection
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        wishlistOnly={wishlistOnly}
        onToggleWishlistOnly={() => setWishlistOnly((prev) => !prev)}
      />

      {/* Subtle Phase 1 End-of-Page Editorial Sign-Off (Full Story, FAQ & Footer arrive in Phases 3–4) */}
      <div
        style={{
          borderTop: '1px solid rgba(200, 155, 110, 0.14)',
          padding: '2.5rem 1.25rem',
          textAlign: 'center',
          color: 'var(--color-muted)',
          fontSize: '0.84rem',
          background: '#070d14',
        }}
      >
        <p style={{ color: 'var(--color-pearl)', fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: '0.35rem' }}>
          {siteConfig.brand.fullTitle}
        </p>
        <p>{siteConfig.brand.taglineAr}</p>
      </div>
    </main>
  );
};
