import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  siteConfig,
  type PyramidIngredient,
  type PyramidLayer,
} from '../config/siteConfig';
import './FragrancePyramid.css';

interface FragrancePyramidProps {
  onSelectIngredient?: (ingredientNameAr: string) => void;
}

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const IngredientCardMotion: React.FC<{
  ingredient: PyramidIngredient;
  index: number;
  onSelectIngredient?: (ingredientNameAr: string) => void;
}> = ({ ingredient, index, onSelectIngredient }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  return (
    <motion.div
      ref={cardRef}
      className="ingredient-card"
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.8,
        delay: index * 0.14,
        ease: LUXURY_EASE,
      }}
    >
      <div className="ingredient-photo-wrap">
        <motion.div className="ingredient-photo-parallax" style={{ y: photoY }}>
          <img
            src={ingredient.image}
            alt={`${ingredient.nameAr} — ${ingredient.nameEn}`}
            className="ingredient-photo"
            loading="lazy"
            width={900}
            height={675}
          />
        </motion.div>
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
    </motion.div>
  );
};

const PyramidLayerRow: React.FC<{
  layer: PyramidLayer;
  isHighlighted: boolean;
  onSelectIngredient?: (ingredientNameAr: string) => void;
}> = ({ layer, isHighlighted, onSelectIngredient }) => {
  return (
    <motion.article
      id={`pyramid-layer-${layer.id}`}
      className={`pyramid-layer ${isHighlighted ? 'is-highlighted' : ''}`}
      initial={{ opacity: 0, y: 64, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.85, ease: LUXURY_EASE }}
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

      <div className={`pyramid-ingredients-grid pyramid-count-${layer.ingredients.length}`}>
        {layer.ingredients.map((ingredient, idx) => (
          <IngredientCardMotion
            key={ingredient.id}
            ingredient={ingredient}
            index={idx}
            onSelectIngredient={onSelectIngredient}
          />
        ))}
      </div>
    </motion.article>
  );
};

export const FragrancePyramid: React.FC<FragrancePyramidProps> = ({ onSelectIngredient }) => {
  const [activeLayerId, setActiveLayerId] = useState<'all' | 'top' | 'heart' | 'base'>('all');

  const handleSelectTier = (tierId: 'top' | 'heart' | 'base') => {
    setActiveLayerId((prev) => (prev === tierId ? 'all' : tierId));
  };

  return (
    <section id="pyramid" className="athar-pyramid-section" aria-labelledby="pyramid-heading">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
        >
          <span className="section-eyebrow">هندسة العطر</span>
          <h2 id="pyramid-heading" className="section-title">
            الهرم العطري لدار أَثَر
          </h2>
          <p className="section-subtitle">
            ثلاث طبقات متناغمة تتفتح ببطء على البشرة؛ تبدأ بنقاء الحمضيات والتوابل، تعبر قلباً
            مخملياً من الورد والزعفران، وتستقر في أثرٍ خالد من العود والعنبر والفانيليا.
          </p>
        </motion.div>

        {/* Interactive Architectural Pyramid Selector with Staggered Entrance */}
        <div className="pyramid-nav-stage" role="tablist" aria-label="طبقات الهرم العطري">
          {(
            [
              {
                id: 'top' as const,
                cls: 'tier-top',
                en: 'TOP NOTES',
                ar: 'النوتات العليا · البرغموت والفلفل الوردي',
              },
              {
                id: 'heart' as const,
                cls: 'tier-heart',
                en: 'HEART NOTES',
                ar: 'نوتات القلب · الورد الدمشقي والزعفران',
              },
              {
                id: 'base' as const,
                cls: 'tier-base',
                en: 'BASE NOTES',
                ar: 'نوتات القاعدة · العود المعتّق والعنبر وفانيليا مدغشقر',
              },
            ] as const
          ).map((tier, idx) => (
            <motion.button
              key={tier.id}
              type="button"
              role="tab"
              aria-selected={activeLayerId === tier.id}
              className={`pyramid-tier-btn ${tier.cls} ${activeLayerId === tier.id ? 'is-active' : ''}`}
              onClick={() => handleSelectTier(tier.id)}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: idx * 0.12, ease: LUXURY_EASE }}
            >
              <span className="tier-en">{tier.en}</span>
              <span className="tier-ar">{tier.ar}</span>
            </motion.button>
          ))}

          {activeLayerId !== 'all' && (
            <motion.button
              type="button"
              className="pyramid-show-all-btn"
              onClick={() => setActiveLayerId('all')}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              عرض جميع طبقات الهرم العطري
            </motion.button>
          )}
        </div>

        {/* Three Layers Unfolding Progressively on Scroll */}
        <div className="pyramid-layers-stack">
          {siteConfig.fragrancePyramid
            .filter((layer) => activeLayerId === 'all' || layer.id === activeLayerId)
            .map((layer) => (
              <PyramidLayerRow
                key={layer.id}
                layer={layer}
                isHighlighted={activeLayerId === layer.id}
                onSelectIngredient={onSelectIngredient}
              />
            ))}
        </div>
      </div>
    </section>
  );
};
