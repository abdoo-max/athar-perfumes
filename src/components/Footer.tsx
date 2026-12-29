import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2, Mail, MapPin, Send } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import './Footer.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleAnchor = (sectionId: string) => {
    const scroll = () => {
      const target = document.getElementById(sectionId);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(scroll, 140);
    } else {
      scroll();
    }
  };

  const handleNewsletterSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = email.trim();
    if (!EMAIL_PATTERN.test(cleaned)) {
      setError('يرجى إدخال بريد إلكتروني صحيح.');
      setSubscribed(false);
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="athar-footer" aria-label="تذييل موقع دار أَثَر">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand-col">
            <Link to="/" className="footer-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <span className="footer-logo-ar">{siteConfig.brand.nameAr}</span>
              <span className="footer-logo-en">{siteConfig.brand.nameEn}</span>
            </Link>
            <p className="footer-brand-desc">{siteConfig.brand.descriptionAr}</p>
            <div className="footer-contact-meta">
              <span>
                <MapPin size={14} strokeWidth={1.6} />
                {siteConfig.contact.locationAr}
              </span>
              <span>
                <Mail size={14} strokeWidth={1.6} />
                <span dir="ltr">{siteConfig.contact.email}</span>
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="footer-links-col" aria-label="روابط الموقع">
            <h3 className="footer-col-title">استكشف الدار</h3>
            <ul>
              <li>
                <button type="button" onClick={() => handleAnchor('hero')}>
                  الرئيسية
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleAnchor('pyramid')}>
                  الهرم العطري والمكونات
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleAnchor('collection')}>
                  منيو العطور
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleAnchor('discover')}>
                  اكتشف أثرك
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleAnchor('engraving')}>
                  النقش البرونزي الشخصي
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleAnchor('story')}>
                  قصة أَثَر
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleAnchor('faq')}>
                  الأسئلة الشائعة
                </button>
              </li>
            </ul>
          </nav>

          {/* Social & Newsletter Column */}
          <div className="footer-newsletter-col">
            <h3 className="footer-col-title">النشرة الخاصة للإصدارات</h3>
            <p className="footer-newsletter-desc">
              سجّل بريدك لتصلك أخبار الإصدارات المرقّمة المحدودة ومجموعات الاستكشاف فور توفرها.
            </p>

            <form
              className="footer-newsletter-form"
              onSubmit={handleNewsletterSubmit}
              noValidate
              id="athar-newsletter-form"
            >
              <label htmlFor="footer-newsletter-email" className="sr-only">
                البريد الإلكتروني
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="name@example.com"
                className="footer-newsletter-input"
              />
              <button
                type="submit"
                id="footer-newsletter-submit"
                className="btn btn-primary footer-newsletter-btn"
              >
                <Send size={14} strokeWidth={1.6} />
                <span>اشتراك</span>
              </button>
            </form>

            {error && (
              <p className="footer-newsletter-error" role="alert">
                {error}
              </p>
            )}

            {subscribed && (
              <p className="footer-newsletter-success" role="status" data-testid="newsletter-success">
                <CheckCircle2 size={15} strokeWidth={1.7} />
                <span>
                  شكراً لاهتمامك بدار أَثَر — تم التحقق من بريدك في الواجهة الأمامية (ملاحظة: لم
                  يتم ربط خدمة الاشتراك بالخادم الخلفي بعد).
                </span>
              </p>
            )}

            <div className="footer-socials" aria-label="حسابات التواصل الاجتماعي">
              <a
                href={siteConfig.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={siteConfig.contact.snapchat}
                target="_blank"
                rel="noopener noreferrer"
              >
                Snapchat
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={siteConfig.contact.tiktok}
                target="_blank"
                rel="noopener noreferrer"
              >
                TikTok
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <p className="footer-copyright">
            © {new Date().getFullYear()} {siteConfig.brand.fullTitle} — جميع الحقوق محفوظة.
          </p>
          <p className="footer-studio-signature" dir="ltr">
            {siteConfig.brand.studioSignature}
          </p>
        </div>
      </div>
    </footer>
  );
};
