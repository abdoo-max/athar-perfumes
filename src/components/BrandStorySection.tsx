import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './BrandStorySection.css';

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const BASE_URL = import.meta.env.BASE_URL;
const asset = (p: string) => `${BASE_URL}${p.replace(/^\/+/, '')}`;

const CRAFT_PILLARS = [
  {
    num: '٠١',
    title: 'فن الاستخلاص والتعتيق البطيء',
    body: 'نستخلص الزيوت العطرية النقيّة على مهل ونمنح كل تركيبة أشهرها الكاملة من التعتيق في أوعية داكنة، لتتجانس الجزيئات وتكتسب عمقاً لا يُصنع على عجل.',
  },
  {
    num: '٠٢',
    title: 'انتقاء أندر الخامات العالمية والشرقية',
    body: 'من برغموت كالابريا المقطوف فجراً وورد دمشق الطازج، إلى خيوط الزعفران الملكي والعود المعتّق والعنبر وفانيليا مدغشقر — كل مكوّن يُختار لمصدره الأصلي لا لبديله.',
  },
  {
    num: '٠٣',
    title: 'حرفية القوارير والبرونز المطروق',
    body: 'صُمّمت كل قارورة كقطعة نحتية ثقيلة من الكريستال المصقول بغطاء برونزي مطروق ومغناطيسي، تُقدّم داخل صندوق كتان كحلي مبطّن بمخمل الزمرد العميق.',
  },
  {
    num: '٠٤',
    title: 'إصدارات محدودة ومرقّمة',
    body: 'لا نؤمن بالإنتاج التجاري المفتوح؛ تصدر عطور أَثَر في دفعات صغيرة مرقّمة تحفظ ندرة العطر وتجعل كل زجاجة توقيعاً شخصياً لمن يقتنيها.',
  },
];

export const BrandStorySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const primaryPhotoY = useTransform(scrollYProgress, [0, 1], [-22, 22]);
  const secondaryPhotoY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="athar-story-section"
      aria-labelledby="story-heading"
    >
      <div className="container">
        <div className="story-editorial-grid">
          {/* Editorial Copy Column */}
          <motion.div
            className="story-copy-col"
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: LUXURY_EASE }}
          >
            <span className="section-eyebrow">قصة الدار · Maison ATHAR</span>
            <h2 id="story-heading" className="story-headline">
              حيث يلتقي إرث الشرق بدقة العطور النيش العالمية
            </h2>
            <p className="story-lead">
              ولدت دار «أَثَر» في الدوحة من شغفٍ صادق بفن العطور المستقلة؛ أردنا أن نبتكر عطوراً
              لا تتبع الصيحات العابرة، بل تروي حكاية مكان وذاكرة وحضور يبقى طويلاً بعد أن يهدأ
              المجلس.
            </p>

            <div className="story-pillars-list">
              {CRAFT_PILLARS.map((pillar, idx) => (
                <motion.article
                  key={pillar.num}
                  className="story-pillar"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.7,
                    delay: idx * 0.08,
                    ease: LUXURY_EASE,
                  }}
                >
                  <span className="story-pillar-num">{pillar.num}</span>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.body}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>

          {/* Editorial Craftsmanship Photography Column */}
          <div className="story-visuals-col">
            <figure className="story-figure story-figure-main">
              <motion.div style={{ y: primaryPhotoY }} className="story-parallax-frame">
                <img
                  src={asset('images/editorial/packaging-detail.webp')}
                  alt="صندوق اقتناء دار أَثَر الفاخر من الكتان الكحلي ومخمل الزمرد"
                  loading="lazy"
                  width={1152}
                  height={864}
                />
              </motion.div>
              <figcaption>
                صندوق الاقتناء المرقّم — كتان كحلي داكن ومخمل زمردي وقفل برونزي مصقول
              </figcaption>
            </figure>

            <figure className="story-figure story-figure-secondary">
              <motion.div style={{ y: secondaryPhotoY }} className="story-parallax-frame">
                <img
                  src={asset('images/editorial/craft-macro.webp')}
                  alt="تفاصيل غطاء البرونز المطروق ومرشّ عطر أَثَر الكريستالي"
                  loading="lazy"
                  width={1152}
                  height={864}
                />
              </motion.div>
              <figcaption>
                حرفية البرونز المطروق يدوياً وانكسار الضوء داخل الكريستال المدخّن
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
