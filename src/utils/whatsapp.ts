import { formatPriceQAR, siteConfig } from '../config/siteConfig';
import type { HydratedCartItem } from '../context/StoreContext';

export type PaymentMethodId = 'cod' | 'payment_link';

export interface CheckoutFormData {
  customerName: string;
  qatarMobile: string;
  deliveryArea: string;
  addressNote: string;
  paymentMethod: PaymentMethodId;
}

/**
 * Normalize Arabic-Indic digits (٠-٩) to Western ASCII digits (0-9)
 * and strip spaces, hyphens, or leading +974 / 974 country code.
 */
export function normalizeQatarMobile(raw: string): string {
  const ascii = raw
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/[\s\-()+]/g, '');

  if (ascii.startsWith('00974')) return ascii.slice(5);
  if (ascii.startsWith('974') && ascii.length > 8) return ascii.slice(3);
  return ascii;
}

export function isValidQatarMobile(raw: string): boolean {
  const digits = normalizeQatarMobile(raw);
  return /^\d{8}$/.test(digits);
}

export function buildWhatsAppOrderMessage(
  form: CheckoutFormData,
  items: HydratedCartItem[],
  totalQAR: number
): string {
  const cleanPhone = normalizeQatarMobile(form.qatarMobile);
  const paymentLabel =
    form.paymentMethod === 'payment_link'
      ? 'رابط دفع إلكتروني'
      : 'الدفع عند الاستلام';

  const lines: string[] = [
    'السلام عليكم، أرغب بتأكيد طلب جديد من دار أَثَر | ATHAR:',
    '',
    '— بيانات العميل —',
    `الاسم: ${form.customerName.trim()}`,
    `رقم الجوال (قطر): +974 ${cleanPhone}`,
    `منطقة التوصيل: ${form.deliveryArea}`,
  ];

  if (form.addressNote.trim()) {
    lines.push(`تفاصيل إضافية للعنوان: ${form.addressNote.trim()}`);
  }

  lines.push('', '— تفاصيل الطلب —');

  items.forEach((item, idx) => {
    lines.push(
      `${idx + 1}. ${item.product.nameAr} (${item.product.nameEn})`,
      `   • الحجم: ${item.sizeMl} مل`,
      `   • الكمية: ${item.quantity}`,
      `   • السعر: ${formatPriceQAR(item.lineTotalQAR)}`
    );

    if (item.engraving?.text) {
      const targetAr =
        item.engraving.target === 'bottle'
          ? 'نقش على القارورة'
          : 'نقش على بطاقة الإهداء';
      lines.push(`   • التخصيص: ${targetAr} — «${item.engraving.text}»`);
    }
  });

  lines.push(
    '',
    `طريقة الدفع: ${paymentLabel}`,
    `الإجمالي النهائي: ${formatPriceQAR(totalQAR)}`
  );

  if (form.paymentMethod === 'payment_link') {
    lines.push('', 'يرجى إرسال رابط الدفع للعميل بعد تأكيد الطلب.');
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.WHATSAPP_NUMBER}?text=${encoded}`;
}
