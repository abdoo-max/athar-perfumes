import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { Heart, Menu, ShoppingBag, X } from 'lucide-react';
import { siteConfig, type NavItem } from '../config/siteConfig';
import { useStore } from '../context/StoreContext';
import './Navbar.css';

interface NavbarProps {
  onOpenWishlistFilter?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenWishlistFilter }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartCount, wishlistIds, showToast } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const nextScrolled = latest > 60;
    setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
  });

  useEffect(() => {
    setScrolled(window.scrollY > 60);
  }, [location.pathname]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    event.preventDefault();
    setMobileMenuOpen(false);

    if (!item.availableInPhase1) {
      showToast(item.upcomingPhaseNote ?? 'هذا القسم قيد الإعداد للمرحلة القادمة.', 'emerald');
      return;
    }

    const sectionId = item.href.replace('/#', '');
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => scrollToSection(sectionId), 120);
    } else {
      scrollToSection(sectionId);
    }
  };

  const handleWishlistClick = () => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/?wishlist=1');
      window.setTimeout(() => scrollToSection('collection'), 140);
      return;
    }
    if (onOpenWishlistFilter) {
      onOpenWishlistFilter();
    }
    scrollToSection('collection');
  };

  const handleCartClick = () => {
    if (cartCount === 0) {
      showToast('سلتك فارغة حالياً — أضف عطرك المفضل من المنيو. (سلة التسوق والدفع عبر واتساب في المرحلة الثانية)', 'bronze');
    } else {
      showToast(`لديك ${cartCount} عطر في السلة — ستتفعّل شاشة السلة وإتمام الطلب عبر واتساب في المرحلة الثانية.`, 'bronze');
    }
  };

  const primaryLinks = siteConfig.navigation.slice(0, 3);
  const secondaryLinks = siteConfig.navigation.slice(3);

  return (
    <header
      className={`athar-nav ${scrolled ? 'is-scrolled' : ''} ${mobileMenuOpen ? 'is-menu-open' : ''}`}
      data-scrolled={scrolled ? 'true' : 'false'}
    >
      <div className="container athar-nav-inner">
        {/* Desktop Right Group (RTL Start) */}
        <nav className="athar-nav-group athar-nav-desktop-start" aria-label="التنقل الرئيسي">
          {primaryLinks.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="athar-nav-link"
              onClick={(e) => handleNavClick(e, item)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Toggle (RTL Start) */}
        <button
          type="button"
          className="athar-nav-icon-btn athar-mobile-toggle"
          aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
          aria-expanded={mobileMenuOpen}
          aria-controls="athar-mobile-drawer"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? <X size={21} strokeWidth={1.6} /> : <Menu size={21} strokeWidth={1.6} />}
        </button>

        {/* Centered Brand Logo */}
        <Link
          to="/"
          className="athar-brand-mark"
          aria-label="أَثَر | ATHAR — العودة للرئيسية"
          onClick={() => {
            if (location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          <span className="athar-brand-ar">{siteConfig.brand.nameAr}</span>
          <span className="athar-brand-en" aria-hidden="true">
            {siteConfig.brand.nameEn}
          </span>
        </Link>

        {/* Desktop Left Group (RTL End) + Actions */}
        <div className="athar-nav-group athar-nav-end">
          <nav className="athar-nav-desktop-secondary" aria-label="روابط إضافية">
            {secondaryLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="athar-nav-link athar-nav-link-muted"
                onClick={(e) => handleNavClick(e, item)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="athar-nav-actions">
            <button
              type="button"
              className="athar-nav-icon-btn athar-wishlist-nav-btn"
              aria-label={`المفضلة (${wishlistIds.length})`}
              onClick={handleWishlistClick}
              title="المفضلة"
            >
              <Heart
                size={19}
                strokeWidth={1.6}
                fill={wishlistIds.length > 0 ? 'var(--color-bronze)' : 'none'}
                color={wishlistIds.length > 0 ? 'var(--color-bronze)' : 'currentColor'}
              />
              {wishlistIds.length > 0 && (
                <span className="athar-icon-badge athar-icon-badge-subtle">{wishlistIds.length}</span>
              )}
            </button>

            <button
              type="button"
              id="navbar-cart-button"
              className="athar-nav-icon-btn athar-cart-btn"
              aria-label={`سلة التسوق (${cartCount} منتج)`}
              onClick={handleCartClick}
            >
              <ShoppingBag size={20} strokeWidth={1.6} />
              <span className={`athar-icon-badge ${cartCount > 0 ? 'has-items' : ''}`}>
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <div
        id="athar-mobile-drawer"
        className={`athar-mobile-menu ${mobileMenuOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileMenuOpen}
      >
        <nav className="container athar-mobile-menu-inner" aria-label="قائمة الجوال">
          {siteConfig.navigation.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`athar-mobile-link ${!item.availableInPhase1 ? 'is-upcoming' : ''}`}
              onClick={(e) => handleNavClick(e, item)}
              tabIndex={mobileMenuOpen ? 0 : -1}
            >
              <span>{item.label}</span>
              {!item.availableInPhase1 && <span className="athar-mobile-phase-hint">قريباً</span>}
            </a>
          ))}
          <button
            type="button"
            className="athar-mobile-link athar-mobile-wishlist-row"
            onClick={handleWishlistClick}
            tabIndex={mobileMenuOpen ? 0 : -1}
          >
            <span>المفضلة ({wishlistIds.length})</span>
            <Heart size={16} strokeWidth={1.6} />
          </button>
        </nav>
      </div>
    </header>
  );
};
