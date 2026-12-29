import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, RotateCcw, ShoppingBag, Sparkles } from 'lucide-react';
import { formatPriceQAR, siteConfig, type PerfumeProduct } from '../config/siteConfig';
import { useStore } from '../context/StoreContext';
import './ScentQuizSection.css';

type OccasionKey = 'work' | 'events' | 'daily' | 'evening';
type MoodKey = 'calm' | 'bold' | 'mysterious' | 'classic';
type TimeKey = 'morning' | 'evening' | 'all-day';

interface QuizAnswers {
  occasion?: OccasionKey;
  mood?: MoodKey;
  time?: TimeKey;
}

interface ScentQuizSectionProps {
  onEngraveRecommended?: (productId: string) => void;
}

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const OCCASION_OPTIONS: { id: OccasionKey; label: string; hint: string }[] = [
  { id: 'work', label: 'العمل', hint: 'حضور أنيق متوازن يفرض الاحترام بهدوء' },
  { id: 'events', label: 'المناسبات', hint: 'إطلالة فاخرة ذات بصمة لا تُنسى في المجالس' },
  { id: 'daily', label: 'الاستخدام اليومي', hint: 'توقيع مريح ونقي يرافقك بخفة وأناقة' },
  { id: 'evening', label: 'السهرات', hint: 'عمق دافئ وفوحان آسر للأمسيات الخاصة' },
];

const MOOD_OPTIONS: { id: MoodKey; label: string; hint: string }[] = [
  { id: 'calm', label: 'هادئ', hint: 'نعومة حريرية ودفء مخملي يبعث الطمأنينة' },
  { id: 'bold', label: 'جريء', hint: 'شخصية قوية متبّلة بحضور لافت وواثق' },
  { id: 'mysterious', label: 'غامض', hint: 'طبقات داكنة من العود والعنبر تثير الفضول' },
  { id: 'classic', label: 'كلاسيكي', hint: 'توازن أرستقراطي راقٍ مستلهم من الفخامة الخالدة' },
];

const TIME_OPTIONS: { id: TimeKey; label: string; hint: string }[] = [
  { id: 'morning', label: 'الصباح', hint: 'بداية مشرقة ونقية تنسجم مع ضوء النهار' },
  { id: 'evening', label: 'المساء', hint: 'دفء عميق يزدهر مع برودة الليل والأمسيات' },
  { id: 'all-day', label: 'طوال اليوم', hint: 'تطوّر متناغم وثبات ممتد من الصباح حتى المساء' },
];

const OCCASION_LABELS: Record<OccasionKey, string> = {
  work: 'أجواء العمل',
  events: 'المناسبات الراقية',
  daily: 'الاستخدام اليومي',
  evening: 'السهرات الخاصة',
};

const MOOD_LABELS: Record<MoodKey, string> = {
  calm: 'الطابع الهادئ المخملي',
  bold: 'الحضور الجريء الواثق',
  mysterious: 'الغموض الآسر',
  classic: 'الأناقة الكلاسيكية',
};

const TIME_LABELS: Record<TimeKey, string> = {
  morning: 'أوقات الصباح',
  evening: 'ساعات المساء',
  'all-day': 'الارتداء طوال اليوم',
};

function computeBestPerfume(answers: QuizAnswers): PerfumeProduct {
  let bestProduct: PerfumeProduct = siteConfig.products[0];
  let bestScore = -1;

  for (const product of siteConfig.products) {
    let score = 0;
    const { occasions, moods, times } = product.quizProfile;

    if (answers.occasion && occasions.includes(answers.occasion)) {
      score += 4;
      if (occasions[0] === answers.occasion) score += 1.5;
    }
    if (answers.mood && moods.includes(answers.mood)) {
      score += 4;
      if (moods[0] === answers.mood) score += 1.5;
    }
    if (answers.time && times.includes(answers.time)) {
      score += 3;
      if (times[0] === answers.time) score += 1;
    }

    if (score > bestScore) {
      bestScore = score;
      bestProduct = product;
    }
  }

  return bestProduct;
}

export const ScentQuizSection: React.FC<ScentQuizSectionProps> = ({
  onEngraveRecommended,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [selectedSizeMl, setSelectedSizeMl] = useState<50 | 100>(100);
  const { addToCart } = useStore();

  const recommended = useMemo(() => computeBestPerfume(answers), [answers]);
  const activeSize =
    recommended.sizes.find((s) => s.ml === selectedSizeMl) ?? recommended.sizes[0];

  const handleChooseOccasion = (occasion: OccasionKey) => {
    setAnswers((prev) => ({ ...prev, occasion }));
    setStep(2);
  };

  const handleChooseMood = (mood: MoodKey) => {
    setAnswers((prev) => ({ ...prev, mood }));
    setStep(3);
  };

  const handleChooseTime = (time: TimeKey) => {
    setAnswers((prev) => ({ ...prev, time }));
    setStep(4);
  };

  const handleReset = () => {
    setAnswers({});
    setStep(1);
  };

  const progressPercent = step === 4 ? 100 : Math.round((step / 3) * 100);

  const matchReason =
    answers.occasion && answers.mood && answers.time
      ? `اخترنا لك «${recommended.nameAr}» لأنه يجمع ${MOOD_LABELS[answers.mood]} مع ملاءمة مثالية لـ${OCCASION_LABELS[answers.occasion]} في ${TIME_LABELS[answers.time]}، بتركيبة ${recommended.familyAr} تبرز فيها نوتات ${recommended.notes.heart[0]} و${recommended.notes.base[0]} بثبات ${recommended.longevityLabel}.`
      : recommended.shortDescription;

  return (
    <section
      id="discover"
      className="athar-quiz-section"
      aria-labelledby="discover-heading"
    >
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
        >
          <span className="section-eyebrow">استشارة عطرية خاصة · Scent Discovery</span>
          <h2 id="discover-heading" className="section-title">
            اكتشف أثرك
          </h2>
          <p className="section-subtitle">
            ثلاث خطوات قصيرة لنرسم لك التوقيع العطري الأقرب لشخصيتك ومزاجك من بين إصدارات دار
            أَثَر الستة.
          </p>
        </motion.div>

        {/* Visible Progress Indicator */}
        <div className="quiz-progress-shell" aria-label="تقدم اختبار العطر">
          <div className="quiz-progress-meta">
            <span>
              {step === 4 ? 'النتيجة · توقيعك المقترح' : `الخطوة ${step} من ٣`}
            </span>
            <span>{progressPercent}%</span>
          </div>
          <div className="quiz-progress-track">
            <motion.div
              className="quiz-progress-fill"
              initial={false}
              animate={{ scaleX: progressPercent / 100 }}
              transition={{ duration: 0.5, ease: LUXURY_EASE }}
            />
          </div>
        </div>

        {/* Interactive Open Editorial Quiz Stage */}
        <div className="quiz-stage">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="quiz-step-1"
                className="quiz-step-panel"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: LUXURY_EASE }}
              >
                <span className="quiz-step-kicker">٠١ · المناسبة</span>
                <h3 className="quiz-step-question">ما المناسبة التي تبحث لها عن عطرك؟</h3>
                <div className="quiz-options-grid">
                  {OCCASION_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`quiz-option-btn ${answers.occasion === opt.id ? 'is-selected' : ''}`}
                      onClick={() => handleChooseOccasion(opt.id)}
                    >
                      <strong className="quiz-option-label">{opt.label}</strong>
                      <span className="quiz-option-hint">{opt.hint}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="quiz-step-2"
                className="quiz-step-panel"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: LUXURY_EASE }}
              >
                <div className="quiz-step-top">
                  <span className="quiz-step-kicker">٠٢ · المزاج</span>
                  <button
                    type="button"
                    className="quiz-back-btn"
                    onClick={() => setStep(1)}
                  >
                    <ArrowRight size={14} />
                    <span>السابق</span>
                  </button>
                </div>
                <h3 className="quiz-step-question">ما الطابع والمزاج الذي يعبّر عن حضورك؟</h3>
                <div className="quiz-options-grid">
                  {MOOD_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`quiz-option-btn ${answers.mood === opt.id ? 'is-selected' : ''}`}
                      onClick={() => handleChooseMood(opt.id)}
                    >
                      <strong className="quiz-option-label">{opt.label}</strong>
                      <span className="quiz-option-hint">{opt.hint}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="quiz-step-3"
                className="quiz-step-panel"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: LUXURY_EASE }}
              >
                <div className="quiz-step-top">
                  <span className="quiz-step-kicker">٠٣ · الوقت</span>
                  <button
                    type="button"
                    className="quiz-back-btn"
                    onClick={() => setStep(2)}
                  >
                    <ArrowRight size={14} />
                    <span>السابق</span>
                  </button>
                </div>
                <h3 className="quiz-step-question">متى تفضّل ارتداء هذا العطر غالباً؟</h3>
                <div className="quiz-options-grid quiz-options-3">
                  {TIME_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`quiz-option-btn ${answers.time === opt.id ? 'is-selected' : ''}`}
                      onClick={() => handleChooseTime(opt.id)}
                    >
                      <strong className="quiz-option-label">{opt.label}</strong>
                      <span className="quiz-option-hint">{opt.hint}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="quiz-result"
                className="quiz-result-grid"
                data-testid="quiz-recommendation-result"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.55, ease: LUXURY_EASE }}
              >
                <div className="quiz-result-visual">
                  <img
                    src={recommended.images.primary}
                    alt={recommended.nameAr}
                    className="quiz-result-img editorial-melt-img"
                    width={864}
                    height={1152}
                  />
                </div>

                <div className="quiz-result-body">
                  <span className="quiz-result-kicker">
                    توقيعك العطري المقترح · {recommended.editionNumber}
                  </span>
                  <span className="quiz-result-en">{recommended.nameEn}</span>
                  <h3 className="quiz-result-ar">{recommended.nameAr}</h3>
                  <p className="quiz-result-reason">{matchReason}</p>

                  <div className="quiz-result-notes">
                    <span>{recommended.familyAr}</span>
                    <span>·</span>
                    <span>{recommended.longevityLabel}</span>
                    <span>·</span>
                    <span>{recommended.projectionLabel}</span>
                  </div>

                  {/* Size Selector */}
                  <div className="quiz-result-sizes">
                    {recommended.sizes.map((size) => (
                      <button
                        key={size.ml}
                        type="button"
                        className={`size-pill-btn ${size.ml === activeSize.ml ? 'is-selected' : ''}`}
                        onClick={() => setSelectedSizeMl(size.ml)}
                      >
                        <span className="size-pill-ml">{size.label}</span>
                        <span className="size-pill-price">{formatPriceQAR(size.priceQAR)}</span>
                      </button>
                    ))}
                  </div>

                  <div className="quiz-result-actions">
                    <button
                      type="button"
                      id="quiz-add-to-cart-btn"
                      className="btn btn-primary"
                      onClick={() =>
                        addToCart(recommended.id, activeSize.ml, recommended.nameAr, undefined, {
                          openDrawer: true,
                        })
                      }
                    >
                      <ShoppingBag size={16} strokeWidth={1.6} />
                      <span>أضف للسلة — {formatPriceQAR(activeSize.priceQAR)}</span>
                    </button>

                    {onEngraveRecommended && (
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => onEngraveRecommended(recommended.id)}
                      >
                        <Sparkles size={15} strokeWidth={1.6} />
                        <span>انقش اسمك عليه</span>
                      </button>
                    )}

                    <Link
                      to={`/product/${recommended.slug}`}
                      className="quiz-details-text-link"
                    >
                      عرض صفحة الإصدار الكاملة
                    </Link>
                  </div>

                  <button
                    type="button"
                    className="quiz-restart-btn"
                    onClick={handleReset}
                  >
                    <RotateCcw size={14} />
                    <span>إعادة الاختبار باختيارات أخرى</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
