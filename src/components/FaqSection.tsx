import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import './FaqSection.css';

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(siteConfig.faqs[0]?.id ?? null);

  return (
    <section id="faq" className="athar-faq-section" aria-labelledby="faq-heading">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
        >
          <span className="section-eyebrow">استفسارات العملاء · FAQ</span>
          <h2 id="faq-heading" className="section-title">
            الأسئلة الشائعة
          </h2>
          <p className="section-subtitle">
            إجابات واضحة حول التوصيل داخل دولة قطر، خدمة النقش البرونزي، طرق الدفع، وسياسات
            الطلبات الخاصة بدار أَثَر.
          </p>
        </motion.div>

        <div className="faq-list">
          {siteConfig.faqs.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div key={item.id} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span className="faq-index">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="faq-question">{item.question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    {isOpen ? (
                      <Minus size={17} strokeWidth={1.6} />
                    ) : (
                      <Plus size={17} strokeWidth={1.6} />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      className="faq-answer-wrap"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.36, ease: LUXURY_EASE }}
                    >
                      <p className="faq-answer">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
