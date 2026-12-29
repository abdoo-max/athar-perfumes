import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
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

export const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);
  const [motion, setMotion] = useState({
    shiftX: 0,
    shiftY: 0,
    rotateX: 0,
    rotateY: 0,
    lightX: 30,
    lightY: 48,
  });
  const [canAnimatePointer, setCanAnimatePointer] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    setCanAnimatePointer(!reduced && finePointer);
  }, []);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (!canAnimatePointer || !heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const relX = (event.clientX - rect.left) / rect.width;
      const relY = (event.clientY - rect.top) / rect.height;

      setMotion({
        shiftX: (0.5 - relX) * 18,
        shiftY: (0.5 - relY) * 12,
        rotateY: (relX - 0.5) * 3.5,
        rotateX: (0.5 - relY) * 2.5,
        lightX: Math.round(relX * 100),
        lightY: Math.round(relY * 100),
      });
    },
    [canAnimatePointer]
  );

  const handlePointerLeave = useCallback(() => {
    setMotion({
      shiftX: 0,
      shiftY: 0,
      rotateX: 0,
      rotateY: 0,
      lightX: 30,
      lightY: 48,
    });
  }, []);

  const handleExploreCollection = () => {
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="athar-hero"
      aria-label="الواجهة الرئيسية لدار أَثَر للعطور"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Layer 1: Giant Editorial Depth Watermark Behind the Bottle */}
      <div className="athar-hero-watermark-layer" aria-hidden="true">
        <span className="athar-hero-watermark-ar">أَثَر</span>
        <span className="athar-hero-watermark-en">ATHAR</span>
      </div>

      {/* Layer 2: Full-Bleed Seamlessly Melted Photorealistic Bottle Canvas (Zero Box / Zero Border) */}
      <div className="athar-hero-media-stage" aria-hidden="true">
        <div
          className="athar-hero-media-motion"
          style={{
            transform: `perspective(1400px) translate3d(${motion.shiftX}px, ${motion.shiftY}px, 0) rotateX(${motion.rotateX}deg) rotateY(${motion.rotateY}deg) scale(1.05)`,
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

        {/* Seamless Atmospheric Melting Veils into #0A111A */}
        <div className="athar-hero-veil-horizontal" />
        <div className="athar-hero-veil-vertical" />

        {/* Dynamic Bronze Light Tracking Pointer */}
        <div
          className="athar-hero-dynamic-light"
          style={{
            background: `radial-gradient(640px circle at ${motion.lightX}% ${motion.lightY}%, rgba(200, 155, 110, 0.16), rgba(15, 42, 38, 0.12) 44%, transparent 72%)`,
          }}
        />

        {/* Delicate Floating Bronze Motes */}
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
      </div>

      {/* Layer 3: Editorial Overlapping Typography (Right-Aligned in RTL with Wide Breathing Space) */}
      <div className="container athar-hero-editorial-layer">
        <div className="athar-hero-copy">
          <p className="athar-hero-eyebrow">{siteConfig.hero.eyebrow}</p>

          <h1 className="athar-hero-title">
            <span className="athar-hero-brand-word editorial-gradient-text">أَثَر..</span>
            <span className="athar-hero-title-rest">العطر الذي يبقى</span>
          </h1>

          <p className="athar-hero-subtitle">{siteConfig.hero.supportingText}</p>

          <div className="athar-hero-ctas">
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
              onClick={handleExploreCollection}
            >
              {siteConfig.hero.secondaryCta}
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Editorial Signature & Scroll Cue */}
      <div className="container athar-hero-footer-bar">
        <span className="athar-hero-edition-note">
          إصدار ٠١ · ليل الدوحة — LAYL AL-DOHA
        </span>

        <button
          type="button"
          className="athar-hero-scroll-cue"
          aria-label="الانتقال إلى الهرم العطري"
          onClick={() => {
            const el = document.getElementById('pyramid');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
        >
          <span>اكتشف التكوين العطري</span>
          <ArrowDown size={14} strokeWidth={1.5} />
        </button>
      </div>
    </section>
  );
};
