import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowLeft } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import './HeroSection.css';

const BRONZE_PARTICLES = [
  { id: 1, left: '14%', top: '26%', size: 2.5, delay: '0s', duration: '12s' },
  { id: 2, left: '29%', top: '70%', size: 3.5, delay: '1.8s', duration: '15s' },
  { id: 3, left: '41%', top: '36%', size: 2, delay: '3.2s', duration: '13s' },
  { id: 4, left: '54%', top: '74%', size: 3, delay: '0.7s', duration: '16s' },
  { id: 5, left: '68%', top: '24%', size: 2.5, delay: '2.4s', duration: '14s' },
  { id: 6, left: '83%', top: '58%', size: 2, delay: '4.1s', duration: '11.5s' },
];

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const HeroSection: React.FC = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [pointerMotion, setPointerMotion] = useState({
    shiftX: 0,
    shiftY: 0,
    rotateX: 0,
    rotateY: 0,
    lightX: 30,
    lightY: 48,
  });
  const [canAnimatePointer, setCanAnimatePointer] = useState(false);

  // Reversible Scroll-Scrubbed Master Timeline (0 -> 1 across sticky 250svh track)
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.35,
  });

  // Bottle cinematic depth choreography (scrubbed & 100% reversible)
  const bottleScale = useTransform(smoothProgress, [0, 0.45, 1], [1, 1.13, 1.24]);
  const bottleY = useTransform(smoothProgress, [0, 0.5, 1], ['0%', '-3%', '-7%']);
  const bottleX = useTransform(smoothProgress, [0, 0.5, 1], ['0%', '4%', '7%']);
  const elixirGlowOpacity = useTransform(smoothProgress, [0, 0.45, 0.85, 1], [0.28, 0.72, 0.92, 0.65]);

  // Giant depth watermark counter-scrub
  const watermarkY = useTransform(smoothProgress, [0, 1], ['0%', '-22%']);
  const watermarkScale = useTransform(smoothProgress, [0, 1], [1, 1.12]);
  const watermarkOpacity = useTransform(smoothProgress, [0, 0.5, 1], [1, 0.65, 0.2]);

  // Beat 1: Opening Editorial Headline & CTAs (0.0 -> 0.36)
  const beat1Opacity = useTransform(smoothProgress, [0, 0.26, 0.38], [1, 1, 0]);
  const beat1Y = useTransform(smoothProgress, [0, 0.38], [0, -64]);
  const beat1PointerEvents = useTransform(smoothProgress, (v) => (v > 0.35 ? 'none' : 'auto'));

  // Beat 2: Olfactory Layers Reveal (Top & Heart Notes) (0.34 -> 0.70)
  const beat2Opacity = useTransform(smoothProgress, [0.3, 0.44, 0.62, 0.74], [0, 1, 1, 0]);
  const beat2Y = useTransform(smoothProgress, [0.3, 0.46, 0.74], [52, 0, -48]);

  // Beat 3: Liquid Core & Aged Oud Base Finale (0.68 -> 1.0)
  const beat3Opacity = useTransform(smoothProgress, [0.68, 0.82, 1], [0, 1, 1]);
  const beat3Y = useTransform(smoothProgress, [0.68, 0.84], [52, 0]);
  const beat3PointerEvents = useTransform(smoothProgress, (v) => (v < 0.7 ? 'none' : 'auto'));

  // Chapter scrub indicator bar height
  const scrubRailScaleY = useTransform(smoothProgress, [0, 1], [0.08, 1]);

  // Scroll cue fades gently after initial scrub
  const scrollCueOpacity = useTransform(smoothProgress, [0, 0.16], [1, 0]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    setCanAnimatePointer(!reduced && finePointer);
  }, []);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (!canAnimatePointer || !trackRef.current) return;
      const relX = event.clientX / window.innerWidth;
      const relY = event.clientY / window.innerHeight;

      setPointerMotion({
        shiftX: (0.5 - relX) * 16,
        shiftY: (0.5 - relY) * 10,
        rotateY: (relX - 0.5) * 3.2,
        rotateX: (0.5 - relY) * 2.2,
        lightX: Math.round(relX * 100),
        lightY: Math.round(relY * 100),
      });
    },
    [canAnimatePointer]
  );

  const handlePointerLeave = useCallback(() => {
    setPointerMotion({
      shiftX: 0,
      shiftY: 0,
      rotateX: 0,
      rotateY: 0,
      lightX: 30,
      lightY: 48,
    });
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      id="hero"
      ref={trackRef}
      className="athar-hero-track"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <section className="athar-hero" aria-label="الواجهة السينمائية لدار أَثَر للعطور">
        {/* Layer 1: Giant Editorial Depth Watermark with Counter-Scrub */}
        <motion.div
          className="athar-hero-watermark-layer"
          aria-hidden="true"
          style={{ y: watermarkY, scale: watermarkScale, opacity: watermarkOpacity }}
        >
          <span className="athar-hero-watermark-ar">أَثَر</span>
          <span className="athar-hero-watermark-en">ATHAR</span>
        </motion.div>

        {/* Layer 2: Full-Bleed Borderless Bottle Canvas Scrubbed by Scroll Progress */}
        <motion.div
          className="athar-hero-media-stage"
          aria-hidden="true"
          style={{ y: bottleY, x: bottleX, scale: bottleScale }}
          data-testid="hero-parallax-bottle"
        >
          <div
            className="athar-hero-media-motion"
            style={{
              transform: `perspective(1400px) translate3d(${pointerMotion.shiftX}px, ${pointerMotion.shiftY}px, 0) rotateX(${pointerMotion.rotateX}deg) rotateY(${pointerMotion.rotateY}deg) scale(1.04)`,
            }}
          >
            <picture>
              <source media="(max-width: 768px)" srcSet={siteConfig.hero.imageMobile} />
              <img
                src={siteConfig.hero.imageDesktop}
                alt={siteConfig.hero.imageAlt}
                className="athar-hero-fullbleed-img"
                width={1344}
                height={756}
                fetchPriority="high"
              />
            </picture>
          </div>

          {/* Intensifying Amber-Bronze Elixir Core Glow synced to Scroll */}
          <motion.div
            className="athar-hero-elixir-aura"
            style={{ opacity: elixirGlowOpacity }}
          />

          {/* Seamless Atmospheric Melting Veils into #0A111A */}
          <div className="athar-hero-veil-horizontal" />
          <div className="athar-hero-veil-vertical" />

          {/* Pointer-tracked bronze shimmer */}
          <div
            className="athar-hero-dynamic-light"
            style={{
              background: `radial-gradient(640px circle at ${pointerMotion.lightX}% ${pointerMotion.lightY}%, rgba(200, 155, 110, 0.16), rgba(15, 42, 38, 0.12) 44%, transparent 72%)`,
            }}
          />

          {/* Floating Bronze Motes */}
          <div className="athar-hero-particles">
            {BRONZE_PARTICLES.map((particle) => (
              <span
                key={particle.id}
                className="athar-bronze-particle"
                style={{
                  left: particle.left,
                  top: particle.top,
                  width: `${particle.size}px`,
                  height: `${particle.size}px`,
                  animationDelay: particle.delay,
                  animationDuration: particle.duration,
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Layer 3: Three Reversible Scroll-Scrubbed Editorial Beats */}
        <div className="container athar-hero-editorial-layer">
          {/* BEAT 1 — Opening Statement */}
          <motion.div
            className="athar-hero-beat athar-hero-copy"
            style={{
              y: beat1Y,
              opacity: beat1Opacity,
              pointerEvents: beat1PointerEvents,
            }}
            data-testid="hero-parallax-text"
          >
            <motion.p
              className="athar-hero-eyebrow"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: LUXURY_EASE, delay: 0.08 }}
            >
              {siteConfig.hero.eyebrow}
            </motion.p>

            <motion.h1
              className="athar-hero-title"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: LUXURY_EASE, delay: 0.18 }}
            >
              <span className="athar-hero-brand-word editorial-gradient-text">أَثَر..</span>
              <span className="athar-hero-title-rest">العطر الذي يبقى</span>
            </motion.h1>

            <motion.p
              className="athar-hero-subtitle"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 0.82, y: 0 }}
              transition={{ duration: 0.85, ease: LUXURY_EASE, delay: 0.32 }}
            >
              {siteConfig.hero.supportingText}
            </motion.p>

            <motion.div
              className="athar-hero-ctas"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: LUXURY_EASE, delay: 0.44 }}
            >
              <Link
                to={`/product/${siteConfig.hero.featuredProductSlug}`}
                id="hero-primary-cta"
                className="btn btn-primary"
              >
                <span>{siteConfig.hero.primaryCta}</span>
                <ArrowLeft size={16} strokeWidth={1.6} />
              </Link>

              <button
                type="button"
                id="hero-secondary-cta"
                className="btn btn-secondary"
                onClick={() => scrollToSection('collection')}
              >
                {siteConfig.hero.secondaryCta}
              </button>
            </motion.div>
          </motion.div>

          {/* BEAT 2 — Scrubbed Olfactory Layers (Top & Heart) */}
          <motion.div
            className="athar-hero-beat athar-hero-scrub-beat"
            style={{ y: beat2Y, opacity: beat2Opacity }}
            data-testid="hero-beat-notes"
          >
            <span className="athar-beat-kicker">الفصل الثاني · انكشاف النوتات</span>
            <h2 className="athar-beat-heading">
              إشراقة البرغموت، تتبعها هيبة <span className="editorial-gradient-text">الزعفران والورد</span>
            </h2>
            <div className="athar-beat-notes-columns">
              <div className="athar-beat-note-item">
                <span className="beat-note-num">٠١ · TOP</span>
                <strong>برغموت كالابريا · فلفل وردي</strong>
                <p>افتتاحية نقية مشرقة تفتح المشهد بهدوء مخملي قبل عمق القلب.</p>
              </div>
              <div className="athar-beat-note-item">
                <span className="beat-note-num">٠٢ · HEART</span>
                <strong>ورد دمشقي · زعفران أحمر</strong>
                <p>بتلات مقطوفة عند الفجر تلتقي بخيوط الزعفران الملكي الدافئ.</p>
              </div>
            </div>
          </motion.div>

          {/* BEAT 3 — Liquid Core & Base Notes Finale */}
          <motion.div
            className="athar-hero-beat athar-hero-scrub-beat"
            style={{
              y: beat3Y,
              opacity: beat3Opacity,
              pointerEvents: beat3PointerEvents,
            }}
            data-testid="hero-beat-core"
          >
            <span className="athar-beat-kicker">الفصل الثالث · جوهر الإكسير</span>
            <h2 className="athar-beat-heading">
              عود كمبودي معتّق.. <span className="editorial-gradient-text">وأثرٌ يأبى الزوال</span>
            </h2>
            <p className="athar-hero-subtitle">
              تركيز نقي بنسبة ٣٢٪ من خلاصة العود المعتّق والعنبر الرمادي وفانيليا مدغشقر، يترك
              توقيعاً ثابتاً حتى ١٤ ساعة.
            </p>
            <div className="athar-hero-ctas">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => scrollToSection('pyramid')}
              >
                <span>تعمّق في الهرم العطري</span>
                <ArrowDown size={15} strokeWidth={1.6} />
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => scrollToSection('discover')}
              >
                اكتشف أثرك الخاص
              </button>
            </div>
          </motion.div>
        </div>

        {/* Vertical Scroll-Scrub Progress Rail */}
        <div className="athar-hero-scrub-rail" aria-hidden="true">
          <span className="scrub-rail-label">٠١</span>
          <div className="scrub-rail-track">
            <motion.div className="scrub-rail-fill" style={{ scaleY: scrubRailScaleY }} />
          </div>
          <span className="scrub-rail-label">٠٣</span>
        </div>

        {/* Subtle Bottom Editorial Signature & Scroll Cue */}
        <motion.div
          className="container athar-hero-footer-bar"
          style={{ opacity: scrollCueOpacity }}
        >
          <span className="athar-hero-edition-note">
            إصدار ٠١ · ليل الدوحة — LAYL AL-DOHA
          </span>

          <button
            type="button"
            className="athar-hero-scroll-cue"
            aria-label="مرّر للأسفل لاكتشاف رحلة العطر"
            onClick={() => scrollToSection('pyramid')}
          >
            <span>مرّر لاكتشاف رحلة العطر</span>
            <ArrowDown size={14} strokeWidth={1.5} />
          </button>
        </motion.div>
      </section>
    </div>
  );
};
