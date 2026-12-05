export const SITE_NAME = "Vinita Enterprises";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://vinita-enterprises-rho.vercel.app";
export const SITE_DESCRIPTION =
  "Vinita Enterprises is a Nagpur, Maharashtra-based manufacturer and wholesale supplier of traditional artificial flower torans and decorative latkans, with 16 years of manufacturing experience.";

// Replace these two values before publishing. Calling and WhatsApp numbers are separate.
export const CALL_PHONE = "918010697151";
export const WHATSAPP_PHONE = "918010697151";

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

// Opens a normal WhatsApp chat with no pre-filled message.
export function getWhatsAppHref(): string | null {
  const digits = phoneDigits(WHATSAPP_PHONE);
  if (!isConfigured(WHATSAPP_PHONE) || digits.length < 10 || digits.length > 15) return null;
  return `https://wa.me/${digits}`;
}

// Owner name supplied by the business.
export const OWNER_NAME = "Ajay Salampuriya";
// Upload your own logo as public/images/brand/vinita-logo.png to activate it.
export const BUSINESS_LOGO = "/images/brand/vinita-logo.png";
