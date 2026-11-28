import { site } from '@/content/site';

/** wa.me link with a pre-filled message, or null when no WhatsApp number is configured. */
export function whatsappLink(message?: string) {
  const digits = site.contact.whatsapp?.replace(/\D/g, '');
  if (!digits) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits}${text}`;
}

export function telLink(phone: string | null) {
  return phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : null;
}

export function mailLink(email: string | null, subject?: string) {
  if (!email) return null;
  return `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
}

export const instagram = site.social.instagram;

/** True when at least one direct channel (phone, WhatsApp, email) is configured. */
export const hasDirectContact = Boolean(site.contact.phone || site.contact.whatsapp || site.contact.email);
