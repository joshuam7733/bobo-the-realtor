import { enquiryTypes } from '@/content/services';

/**
 * Shared enquiry schema + validation, used by the forms (client) and the
 * /api/enquiries route (server), so both always agree.
 */

export const consultationTimes = [
  { value: 'morning', label: 'Morning (9am – 12pm)' },
  { value: 'afternoon', label: 'Afternoon (12pm – 4pm)' },
  { value: 'evening', label: 'Early evening (4pm – 6pm)' },
] as const;

export type EnquiryKind = 'enquiry' | 'consultation';

export type EnquiryPayload = {
  kind: EnquiryKind;
  name: string;
  email: string;
  phone: string;
  enquiryType: string;
  message: string;
  propertySlug?: string;
  preferredDate?: string;
  preferredTime?: string;
  consent: boolean;
  /** Honeypot: real people never fill this in. */
  website?: string;
};

export type FieldErrors = Partial<Record<keyof EnquiryPayload, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s()-]{7,20}$/;

export function todayISO(d = new Date()) {
  const tz = d.getTimezoneOffset() * 60_000;
  return new Date(d.getTime() - tz).toISOString().slice(0, 10);
}

export function validateEnquiry(p: Partial<EnquiryPayload>): FieldErrors {
  const e: FieldErrors = {};
  const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

  const name = str(p.name);
  if (name.length < 2) e.name = 'Please enter your name.';
  else if (name.length > 100) e.name = 'Please shorten your name to 100 characters.';

  const email = str(p.email);
  if (!email) e.email = 'Please enter your email address.';
  else if (!EMAIL.test(email) || email.length > 200) e.email = 'Please enter a valid email address, e.g. name@example.com.';

  const phone = str(p.phone);
  if (p.kind === 'consultation' && !phone) e.phone = 'Please enter a phone or WhatsApp number so we can confirm a time.';
  else if (phone && !PHONE.test(phone)) e.phone = 'Please enter a valid phone number, including the country code, e.g. +256 7XX XXX XXX.';

  const type = str(p.enquiryType);
  if (!enquiryTypes.some((t) => t.value === type)) e.enquiryType = 'Please choose what your enquiry is about.';

  const message = str(p.message);
  if (p.kind === 'enquiry' && message.length < 10) e.message = 'Please add a short message (at least 10 characters).';
  if (message.length > 3000) e.message = 'Please keep your message under 3,000 characters.';

  if (p.kind === 'consultation') {
    const date = str(p.preferredDate);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) e.preferredDate = 'Please choose a preferred date.';
    else {
      const today = todayISO();
      const max = todayISO(new Date(Date.now() + 365 * 86_400_000));
      if (date < today) e.preferredDate = 'Please choose today or a later date.';
      else if (date > max) e.preferredDate = 'Please choose a date within the next 12 months.';
    }
    if (!consultationTimes.some((t) => t.value === p.preferredTime)) e.preferredTime = 'Please choose a preferred time of day.';
  }

  if (p.consent !== true) e.consent = 'Please confirm we may use these details to respond to you.';

  return e;
}

export function sanitise(p: Partial<EnquiryPayload>): EnquiryPayload {
  const s = (v: unknown, max = 3000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
  return {
    kind: p.kind === 'consultation' ? 'consultation' : 'enquiry',
    name: s(p.name, 100),
    email: s(p.email, 200),
    phone: s(p.phone, 30),
    enquiryType: s(p.enquiryType, 40),
    message: s(p.message),
    propertySlug: s(p.propertySlug, 120) || undefined,
    preferredDate: s(p.preferredDate, 10) || undefined,
    preferredTime: s(p.preferredTime, 20) || undefined,
    consent: p.consent === true,
  };
}

/** A plain-text summary used for WhatsApp hand-off and "copy message". */
export function enquiryToText(p: Partial<EnquiryPayload>, propertyTitle?: string) {
  const type = enquiryTypes.find((t) => t.value === p.enquiryType)?.label;
  const time = consultationTimes.find((t) => t.value === p.preferredTime)?.label;
  return [
    p.kind === 'consultation' ? 'Consultation request' : 'Enquiry',
    p.name && `Name: ${p.name}`,
    p.email && `Email: ${p.email}`,
    p.phone && `Phone: ${p.phone}`,
    type && `About: ${type}`,
    propertyTitle && `Property: ${propertyTitle}`,
    p.preferredDate && `Preferred date: ${p.preferredDate}`,
    time && `Preferred time: ${time}`,
    p.message && `\n${p.message}`,
  ]
    .filter(Boolean)
    .join('\n');
}

export type SubmitResult =
  | { status: 'sent' }
  | { status: 'not_configured' }
  | { status: 'invalid'; errors: FieldErrors }
  | { status: 'error' };
