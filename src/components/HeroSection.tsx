import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowLeft } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import './HeroSection.css';

const BRONZE_PARTICLES = [
  { id: 1, left: '12%', top: '24%', size: 3, delay: '0s', duration: '11s' },
  { id: 2, left: '26%', top: '68%', size: 4, delay: '1.8s', duration: '14s' },
  { id: 3, left: '38%', top: '34%', size: 2.5, delay: '3.2s', duration: '12s' },
  { id: 4, left: '49%', top: '76%', size: 3.5, delay: '0.7s', duration: '15s' },
  { id: 5, left: '64%', top: '22%', size: 3, delay: '2.4s', duration: '13s' },
  { id: 6, left: '78%', top: '60%', size: 2.5, delay: '4.1s', duration: '10.5s' },
  { id: 7, left: '88%', top: '32%', size: 3.5, delay: '1.1s', duration: '16s' },
  { id: 8, left: '20%', top: '48%', size: 2, delay: '5s', duration: '13.5s' },
];

export const HeroSection: React.FC = () => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, lightX: 35, lightY: 42 });
  const [canAnimatePointer, setCanAnimatePointer] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    setCanAnimatePointer(!reduced && finePointer);
  }, []);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (!canAnimatePointer || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const relX = (event.clientX - rect.left) / rect.width;
      const relY = (event.clientY - rect.top) / rect.height;

      const rotateY = (relX - 0.5) * 9;
      const rotateX = (0.5 - relY) * 7;

      setTilt({
        rotateX,
        rotateY,
        lightX: Math.round(relX * 100),
        lightY: Math.round(relY * 100),
      });
    },
    [canAnimatePointer]
  );

  const handlePointerLeave = useCallback(() => {
    setTilt({ rotateX: 0, rotateY: 0, lightX: 35, lightY: 42 });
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
      className="athar-hero"
      aria-label="الواجهة الرئيسية لدار أَثَر للعطور"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Full-bleed Studio Backdrop + Subtle Depth Layer */}
      <div className="athar-hero-backdrop" aria-hidden="true">
        <div
          className="athar-hero-dynamic-light"
          style={{
            background: `radial-gradient(620px circle at ${tilt.lightX}% ${tilt.lightY}%, rgba(200, 155, 110, 0.16), rgba(15, 42, 38, 0.18) 42%, transparent 72%)`,
          }}
        />
        <div className="athar-hero-watermark">ATHAR</div>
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

      {/* Main Editorial Hero Composition */}
      <div className="container athar-hero-grid">
        {/* Editorial Arabic Copy Column (RTL Right Side) */}
        <div className="athar-hero-content">
          <p className="athar-hero-eyebrow">{siteConfig.hero.eyebrow}</p>

          <h1 className="athar-hero-title">{siteConfig.hero.headline}</h1>

          <p className="athar-hero-subtitle">{siteConfig.hero.supportingText}</p>

          <div className="athar-hero-ctas">
            <Link
              to={`/product/${siteConfig.hero.featuredProductSlug}`}
              id="hero-primary-cta"
              className="btn btn-primary"
            >
              <span>{siteConfig.hero.primaryCta}</span>
              <ArrowLeft size={17} strokeWidth={1.8} />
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

        {/* Interactive 3D-Tilt Photorealistic Signature Bottle Stage (RTL Left Side) */}
        <div className="athar-hero-visual-col" ref={stageRef}>
          <div
            className="athar-hero-bottle-frame"
            style={{
              transform: `perspective(1200px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
            }}
          >
            <picture>
              <source media="(max-width: 768px)" srcSet={siteConfig.hero.imageMobile} />
              <img
                src={siteConfig.hero.imageDesktop}
                alt={siteConfig.hero.imageAlt}
                className="athar-hero-bottle-img"
                width={1344}
                height={756}
                fetchPriority="high"
              />
            </picture>
            <div
              className="athar-hero-glass-sheen"
              aria-hidden="true"
              style={{
                background: `radial-gradient(420px circle at ${tilt.lightX}% ${tilt.lightY}%, rgba(223, 188, 150, 0.22), transparent 62%)`,
              }}
            />
            <div className="athar-hero-caption">
              <span className="athar-hero-caption-edition">إصدار ٠١</span>
              <span className="athar-hero-caption-name">ليل الدوحة · LAYL AL-DOHA</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <button
        type="button"
        className="athar-hero-scroll-cue"
        aria-label="الانتقال إلى الهرم العطري"
        onClick={() => {
          const el = document.getElementById('pyramid');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      >
        <span className="athar-scroll-text">اكتشف التكوين العطري</span>
        <ArrowDown size={15} strokeWidth={1.6} />
      </button>
    </section>
  );
};
