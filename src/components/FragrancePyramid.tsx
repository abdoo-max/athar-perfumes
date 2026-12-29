import React, { useState } from 'react';
import { siteConfig, type PyramidLayer } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import './FragrancePyramid.css';

interface FragrancePyramidProps {
  onSelectIngredient?: (ingredientNameAr: string) => void;
}

const PyramidLayerRow: React.FC<{
  layer: PyramidLayer;
  index: number;
  isHighlighted: boolean;
  onSelectIngredient?: (ingredientNameAr: string) => void;
}> = ({ layer, index, isHighlighted, onSelectIngredient }) => {
  const { ref, isVisible } = useReveal<HTMLElement>(0.12);

  return (
    <article
      ref={ref}
      id={`pyramid-layer-${layer.id}`}
      className={`pyramid-layer reveal ${isVisible ? 'is-visible' : ''} ${isHighlighted ? 'is-highlighted' : ''}`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <div className="pyramid-layer-meta">
        <div className="pyramid-layer-header">
          <span className="pyramid-step-num">{layer.stepNumber}</span>
          <div>
            <span className="pyramid-layer-en">{layer.titleEn}</span>
            <h3 className="pyramid-layer-title">{layer.titleAr}</h3>
          </div>
        </div>
        <p className="pyramid-layer-timing">{layer.timingAr}</p>
        <p className="pyramid-layer-summary">{layer.summaryAr}</p>
      </div>

      <div
        className={`pyramid-ingredients-grid pyramid-count-${layer.ingredients.length}`}
      >
        {layer.ingredients.map((ingredient) => (
          <div key={ingredient.id} className="ingredient-card">
            <div className="ingredient-photo-wrap">
              <img
                src={ingredient.image}
                alt={`${ingredient.nameAr} — ${ingredient.nameEn}`}
                className="ingredient-photo"
                loading="lazy"
                width={900}
                height={675}
              />
              <span className="ingredient-origin-tag">{ingredient.originAr}</span>
            </div>

            <div className="ingredient-body">
              <div className="ingredient-titles">
                <h4 className="ingredient-name-ar">{ingredient.nameAr}</h4>
                <span className="ingredient-name-en">{ingredient.nameEn}</span>
              </div>
              <p className="ingredient-desc">{ingredient.descriptionAr}</p>

              {onSelectIngredient && (
                <button
                  type="button"
                  className="ingredient-filter-link"
                  onClick={() => onSelectIngredient(ingredient.nameAr)}
                >
                  استكشف العطور بهذا المكوّن
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </article>
  );
};

export const FragrancePyramid: React.FC<FragrancePyramidProps> = ({ onSelectIngredient }) => {
  const [activeLayerId, setActiveLayerId] = useState<'all' | 'top' | 'heart' | 'base'>('all');
  const { ref: headerRef, isVisible: headerVisible } = useReveal<HTMLDivElement>(0.15);

  const handleSelectTier = (tierId: 'top' | 'heart' | 'base') => {
    setActiveLayerId((prev) => (prev === tierId ? 'all' : tierId));
  };

  return (
    <section id="pyramid" className="athar-pyramid-section" aria-labelledby="pyramid-heading">
      <div className="container">
        <div
          ref={headerRef}
          className={`section-header reveal ${headerVisible ? 'is-visible' : ''}`}
        >
          <span className="section-eyebrow">هندسة العطر</span>
          <h2 id="pyramid-heading" className="section-title">
            الهرم العطري لدار أَثَر
          </h2>
          <p className="section-subtitle">
            ثلاث طبقات متناغمة تتفتح ببطء على البشرة؛ تبدأ بنقاء الحمضيات والتوابل، تعبر قلباً
            مخملياً من الورد والزعفران، وتستقر في أثرٍ خالد من العود والعنبر والفانيليا.
          </p>
        </div>

        {/* Interactive Architectural Pyramid Selector */}
        <div className="pyramid-nav-stage" role="tablist" aria-label="طبقات الهرم العطري">
          <button
            type="button"
            role="tab"
            aria-selected={activeLayerId === 'top'}
            className={`pyramid-tier-btn tier-top ${activeLayerId === 'top' ? 'is-active' : ''}`}
            onClick={() => handleSelectTier('top')}
          >
            <span className="tier-en">TOP NOTES</span>
            <span className="tier-ar">النوتات العليا · البرغموت والفلفل الوردي</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeLayerId === 'heart'}
            className={`pyramid-tier-btn tier-heart ${activeLayerId === 'heart' ? 'is-active' : ''}`}
            onClick={() => handleSelectTier('heart')}
          >
            <span className="tier-en">HEART NOTES</span>
            <span className="tier-ar">نوتات القلب · الورد الدمشقي والزعفران</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeLayerId === 'base'}
            className={`pyramid-tier-btn tier-base ${activeLayerId === 'base' ? 'is-active' : ''}`}
            onClick={() => handleSelectTier('base')}
          >
            <span className="tier-en">BASE NOTES</span>
            <span className="tier-ar">نوتات القاعدة · العود المعتّق والعنبر وفانيليا مدغشقر</span>
          </button>

          {activeLayerId !== 'all' && (
            <button
              type="button"
              className="pyramid-show-all-btn"
              onClick={() => setActiveLayerId('all')}
            >
              عرض جميع طبقات الهرم العطري
            </button>
          )}
        </div>

        {/* Three Layers Unfolding Editorial Showcase */}
        <div className="pyramid-layers-stack">
          {siteConfig.fragrancePyramid
            .filter((layer) => activeLayerId === 'all' || layer.id === activeLayerId)
            .map((layer, index) => (
              <PyramidLayerRow
                key={layer.id}
                layer={layer}
                index={index}
                isHighlighted={activeLayerId === layer.id}
                onSelectIngredient={onSelectIngredient}
              />
            ))}
        </div>
      </div>
    </section>
  );
};
