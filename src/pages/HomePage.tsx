import React, { useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { FragrancePyramid } from '../components/FragrancePyramid';
import { CollectionSection } from '../components/CollectionSection';
import { ScentQuizSection } from '../components/ScentQuizSection';
import { EngravingStudioSection } from '../components/EngravingStudioSection';
import { BrandStorySection } from '../components/BrandStorySection';
import { FaqSection } from '../components/FaqSection';
import { type PerfumeCategory } from '../config/siteConfig';

interface HomePageProps {
  wishlistFilterTrigger: number;
}

export const HomePage: React.FC<HomePageProps> = ({ wishlistFilterTrigger }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<PerfumeCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlistOnly, setWishlistOnly] = useState(
    () => searchParams.get('wishlist') === '1'
  );
  const [engravingProductId, setEngravingProductId] = useState<string | null>(null);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }, [location.hash]);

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
    const rootTerm = ingredientNameAr.startsWith('ال')
      ? ingredientNameAr.slice(2)
      : ingredientNameAr;
    setSearchQuery(rootTerm);

    const collectionEl = document.getElementById('collection');
    if (collectionEl) {
      collectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleEngraveRecommended = (productId: string) => {
    setEngravingProductId(productId);
    const engravingEl = document.getElementById('engraving');
    if (engravingEl) {
      engravingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
      <ScentQuizSection onEngraveRecommended={handleEngraveRecommended} />
      <EngravingStudioSection selectedProductIdFromQuiz={engravingProductId} />
      <BrandStorySection />
      <FaqSection />
    </main>
  );
};
