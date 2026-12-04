export const SITE_NAME = "Vinita Enterprises";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
export const SITE_DESCRIPTION =
  "Vinita Enterprises is a Nagpur, Maharashtra-based manufacturer and wholesale supplier of traditional artificial flower torans and decorative latkans, with 16 years of manufacturing experience.";

// Keep calling and WhatsApp details separate. Replace these values before launch.
export const CALL_PHONE = "REPLACE_WITH_CALLING_NUMBER";
export const WHATSAPP_PHONE = "REPLACE_WITH_WHATSAPP_NUMBER";
export const BUSINESS_EMAIL = "REPLACE_WITH_BUSINESS_EMAIL";

export const BUSINESS_LOCATION = "Nagpur, Maharashtra, India";
export const EXPERIENCE_YEARS = 16;
export const WHOLESALE_MINIMUM = "400–500+ pieces";

export function isConfigured(value: string): boolean {
  return Boolean(value && !value.startsWith("REPLACE_WITH_") && value.trim().length > 0);
}

export function phoneDigits(value: string): string {
  return value.replace(/\D/g, "");
}

export function getCallHref(): string | null {
  const digits = phoneDigits(CALL_PHONE);
  return isConfigured(CALL_PHONE) && digits.length >= 8 ? `tel:${digits}` : null;
}

export function getEmailHref(): string | null {
  return isConfigured(BUSINESS_EMAIL) && BUSINESS_EMAIL.includes("@")
    ? `mailto:${BUSINESS_EMAIL}`
    : null;
}

export function getWhatsAppHref(message: string): string | null {
  const digits = phoneDigits(WHATSAPP_PHONE);
  if (!isConfigured(WHATSAPP_PHONE) || digits.length < 10 || digits.length > 15) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const GENERAL_WHATSAPP_MESSAGE =
  "Hello Vinita Enterprises, I am interested in wholesale artificial flower torans and latkans. Please share your wholesale catalogue and details. My expected order quantity is 400–500+ pieces.";

export function productWhatsAppMessage(productName: string): string {
  return `Hello Vinita Enterprises, I am interested in ${productName}. Please share wholesale details for a bulk order.`;
}