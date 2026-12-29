import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { formatPriceQAR, siteConfig } from '../config/siteConfig';
import { useStore } from '../context/StoreContext';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  isValidQatarMobile,
  type CheckoutFormData,
  type PaymentMethodId,
} from '../utils/whatsapp';
import './CheckoutPage.css';

interface FormErrors {
  customerName?: string;
  qatarMobile?: string;
  deliveryArea?: string;
}

export const CheckoutPage: React.FC = () => {
  const { hydratedCart, subtotalQAR, updateQuantity, removeFromCart, showToast } =
    useStore();

  const [form, setForm] = useState<CheckoutFormData>({
    customerName: '',
    qatarMobile: '',
    deliveryArea: siteConfig.delivery.areasQatar[0],
    addressNote: '',
    paymentMethod: 'cod',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [generatedMessage, setGeneratedMessage] = useState<string | null>(null);
  const [whatsappLink, setWhatsappLink] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.title = `إتمام الطلب عبر واتساب — ${siteConfig.brand.fullTitle}`;
    return () => {
      document.title = 'أَثَر | ATHAR — دار العطور النيش الفاخرة في قطر';
    };
  }, []);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (form.customerName.trim().length < 2) {
      nextErrors.customerName = 'يرجى إدخال الاسم الكامل بشكل صحيح.';
    }
    if (!isValidQatarMobile(form.qatarMobile)) {
      nextErrors.qatarMobile = 'يرجى إدخال رقم جوال قطري مكوّن من 8 أرقام.';
    }
    if (!form.deliveryArea.trim()) {
      nextErrors.deliveryArea = 'يرجى اختيار منطقة التوصيل داخل قطر.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (hydratedCart.length === 0) {
      showToast('سلتك فارغة — أضف عطراً واحداً على الأقل لإتمام الطلب.', 'bronze');
      return;
    }

    if (!validate()) {
      showToast('يرجى التحقق من الحقول المطلوبة قبل إرسال الطلب.', 'bronze');
      return;
    }

    const message = buildWhatsAppOrderMessage(form, hydratedCart, subtotalQAR);
    const url = buildWhatsAppUrl(message);

    setGeneratedMessage(message);
    setWhatsappLink(url);
    showToast('تم تجهيز رسالة الطلب بنجاح — جارٍ فتح محادثة واتساب.', 'emerald');

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    if (!generatedMessage) return;
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      showToast('تم نسخ نص الطلب.', 'emerald');
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      showToast('تعذّر النسخ التلقائي؛ يمكنك نسخ النص يدوياً من المعاينة.', 'bronze');
    }
  };

  if (hydratedCart.length === 0) {
    return (
      <main className="checkout-page checkout-empty container">
        <span className="section-eyebrow">إتمام الطلب</span>
        <h1 className="section-title">حقيبة المقتنيات فارغة حالياً</h1>
        <p className="section-subtitle">
          أضف عطرك المفضل من منيو دار أَثَر للانتقال إلى تأكيد الطلب عبر واتساب.
        </p>
        <Link to="/" className="btn btn-primary">
          <ArrowRight size={16} strokeWidth={1.6} />
          <span>استكشف المنيو</span>
        </Link>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="container">
        <nav className="checkout-breadcrumb" aria-label="مسار التصفح">
          <Link to="/" className="detail-back-link">
            <ArrowRight size={16} strokeWidth={1.6} />
            <span>العودة إلى المتجر</span>
          </Link>
          <span aria-hidden="true">/</span>
          <span>إتمام الطلب عبر واتساب</span>
        </nav>

        <header className="checkout-header">
          <span className="section-eyebrow">خدمة العملاء الخاصة · قطر</span>
          <h1 className="section-title">تأكيد الطلب عبر واتساب</h1>
          <p className="section-subtitle">
            أكمل بيانات التوصيل داخل دولة قطر، وسنجهّز رسالة طلب منظمة بالكامل لإرسالها مباشرة
            إلى خدمة عملاء دار أَثَر عبر واتساب.
          </p>
        </header>

        <div className="checkout-grid">
          {/* Customer Details Form */}
          <form
            className="checkout-form"
            onSubmit={handleSubmit}
            noValidate
            id="athar-checkout-form"
          >
            <h2 className="checkout-section-heading">بيانات العميل والتوصيل</h2>

            <div className="checkout-field">
              <label htmlFor="checkout-name">الاسم الكامل *</label>
              <input
                id="checkout-name"
                type="text"
                required
                value={form.customerName}
                onChange={(e) => {
                  setForm((f) => ({ ...f, customerName: e.target.value }));
                  if (errors.customerName) setErrors((er) => ({ ...er, customerName: undefined }));
                }}
                placeholder="مثال: عبدالله الكواري"
                aria-invalid={Boolean(errors.customerName)}
              />
              {errors.customerName && (
                <span className="checkout-error" role="alert">
                  {errors.customerName}
                </span>
              )}
            </div>

            <div className="checkout-field">
              <label htmlFor="checkout-phone">رقم الجوال القطري (8 أرقام) *</label>
              <div className="checkout-phone-wrap">
                <span className="checkout-phone-prefix" dir="ltr">
                  +974
                </span>
                <input
                  id="checkout-phone"
                  type="tel"
                  inputMode="numeric"
                  dir="ltr"
                  required
                  value={form.qatarMobile}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, qatarMobile: e.target.value }));
                    if (errors.qatarMobile) setErrors((er) => ({ ...er, qatarMobile: undefined }));
                  }}
                  placeholder="5512 3456"
                  aria-invalid={Boolean(errors.qatarMobile)}
                />
              </div>
              {errors.qatarMobile && (
                <span className="checkout-error" role="alert">
                  {errors.qatarMobile}
                </span>
              )}
            </div>

            <div className="checkout-field">
              <label htmlFor="checkout-area">منطقة التوصيل داخل قطر *</label>
              <select
                id="checkout-area"
                value={form.deliveryArea}
                onChange={(e) => {
                  setForm((f) => ({ ...f, deliveryArea: e.target.value }));
                  if (errors.deliveryArea) setErrors((er) => ({ ...er, deliveryArea: undefined }));
                }}
              >
                {siteConfig.delivery.areasQatar.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
              {errors.deliveryArea && (
                <span className="checkout-error" role="alert">
                  {errors.deliveryArea}
                </span>
              )}
            </div>

            <div className="checkout-field">
              <label htmlFor="checkout-address-note">ملاحظة إضافية للعنوان (اختياري)</label>
              <input
                id="checkout-address-note"
                type="text"
                value={form.addressNote}
                onChange={(e) => setForm((f) => ({ ...f, addressNote: e.target.value }))}
                placeholder="رقم المنطقة / الشارع / المبنى أو وقت التوصيل المفضّل"
              />
            </div>

            {/* Payment Method */}
            <fieldset className="checkout-payment-fieldset">
              <legend className="checkout-section-heading">طريقة الدفع المفضلة</legend>
              <div className="checkout-payment-options">
                {siteConfig.paymentMethods.map((method) => {
                  const isSelected = form.paymentMethod === method.id;
                  return (
                    <label
                      key={method.id}
                      className={`checkout-payment-option ${isSelected ? 'is-selected' : ''}`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.id}
                        checked={isSelected}
                        onChange={() =>
                          setForm((f) => ({
                            ...f,
                            paymentMethod: method.id as PaymentMethodId,
                          }))
                        }
                      />
                      <div>
                        <strong>{method.labelAr}</strong>
                        <p>{method.descriptionAr}</p>
                      </div>
                    </label>
                  );
                })}
              </div>

              {form.paymentMethod === 'payment_link' && (
                <p className="checkout-payment-note">
                  <ShieldCheck size={15} strokeWidth={1.6} />
                  <span>
                    ملاحظة: لا يتم تحصيل أي مبلغ من الموقع مباشرة؛ سيقوم فريق أَثَر بإرسال رابط
                    الدفع الآمن لك عبر واتساب بعد تأكيد الطلب.
                  </span>
                </p>
              )}
            </fieldset>

            <button
              type="submit"
              id="checkout-whatsapp-submit"
              className="btn btn-primary checkout-submit-btn"
            >
              <MessageCircle size={18} strokeWidth={1.7} />
              <span>إتمام الطلب عبر واتساب</span>
            </button>

            <p className="checkout-config-note">
              رقم واتساب المتجر قابل للتعديل من <code>siteConfig.ts</code> (القيمة المؤقتة الحالية:{' '}
              <span dir="ltr">{siteConfig.WHATSAPP_NUMBER}</span>).
            </p>

            {/* Generated WhatsApp Order Preview */}
            {generatedMessage && whatsappLink && (
              <div className="checkout-message-preview" data-testid="whatsapp-message-preview">
                <div className="preview-head">
                  <strong>معاينة رسالة واتساب الجاهزة</strong>
                  <div className="preview-head-actions">
                    <button
                      type="button"
                      className="preview-copy-btn"
                      onClick={handleCopyMessage}
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copied ? 'تم النسخ' : 'نسخ النص'}</span>
                    </button>
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="preview-open-link"
                    >
                      فتح واتساب مجدداً
                    </a>
                  </div>
                </div>
                <pre>{generatedMessage}</pre>
              </div>
            )}
          </form>

          {/* Order Summary Sidebar */}
          <aside className="checkout-summary" aria-labelledby="checkout-summary-heading">
            <h2 id="checkout-summary-heading" className="checkout-section-heading">
              ملخص الطلب ({hydratedCart.reduce((sum, i) => sum + i.quantity, 0)})
            </h2>

            <div className="checkout-summary-items">
              {hydratedCart.map((item) => (
                <div key={item.key} className="checkout-summary-item">
                  <img
                    src={item.product.images.mobile}
                    alt={item.product.nameAr}
                    className="summary-item-img"
                    width={64}
                    height={82}
                  />
                  <div className="summary-item-info">
                    <div className="summary-item-top">
                      <div>
                        <strong>{item.product.nameAr}</strong>
                        <span className="summary-item-sub">
                          {item.sizeMl} مل · {formatPriceQAR(item.unitPriceQAR)}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="cart-remove-btn"
                        aria-label={`إزالة ${item.product.nameAr}`}
                        onClick={() => removeFromCart(item.key)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    {item.engraving?.text && (
                      <p className="summary-item-engraving">
                        <Sparkles size={12} />
                        <span>
                          {item.engraving.target === 'bottle'
                            ? 'نقش على القارورة:'
                            : 'نقش على بطاقة الإهداء:'}{' '}
                          «{item.engraving.text}»
                        </span>
                      </p>
                    )}

                    <div className="summary-item-bottom">
                      <div className="cart-qty-control">
                        <button
                          type="button"
                          className="cart-qty-btn"
                          aria-label="تقليل الكمية"
                          onClick={() => updateQuantity(item.key, -1)}
                        >
                          <Minus size={12} />
                        </button>
                        <span className="cart-qty-value">{item.quantity}</span>
                        <button
                          type="button"
                          className="cart-qty-btn"
                          aria-label="زيادة الكمية"
                          onClick={() => updateQuantity(item.key, 1)}
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <strong className="summary-line-price">
                        {formatPriceQAR(item.lineTotalQAR)}
                      </strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="checkout-totals">
              <div className="checkout-total-row">
                <span>المجموع الفرعي</span>
                <span>{formatPriceQAR(subtotalQAR)}</span>
              </div>
              <div className="checkout-total-row">
                <span>التوصيل داخل قطر</span>
                <span>يُؤكد عبر واتساب</span>
              </div>
              <div className="checkout-total-row is-grand">
                <span>الإجمالي النهائي</span>
                <strong>{formatPriceQAR(subtotalQAR)}</strong>
              </div>
            </div>

            <p className="checkout-summary-policy">{siteConfig.delivery.summaryNote}</p>
          </aside>
        </div>
      </div>
    </main>
  );
};
