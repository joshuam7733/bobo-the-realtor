/**
 * SCHEDULING INTEGRATION POINT
 * ---------------------------------------------------------------
 * Today, consultations are REQUESTS: the visitor proposes a date and
 * time of day, and Bobo confirms personally. Nothing on the site says
 * a booking is confirmed.
 *
 * To add live booking later (e.g. Cal.com or Calendly):
 *  1. Set NEXT_PUBLIC_SCHEDULING_URL to the public booking page URL.
 *  2. The consultation page then offers "Pick a live time slot" alongside
 *     the request form (see app/book-a-consultation/page.tsx).
 *  3. For a deeper integration (availability inside the form, instant
 *     confirmation), implement `getAvailability` / `createBooking` below
 *     against the provider's API and switch the form's confirmation copy
 *     using `scheduling.confirmsInstantly`.
 */
export const scheduling = {
  bookingUrl: process.env.NEXT_PUBLIC_SCHEDULING_URL || null,
  confirmsInstantly: false,
} as const;

export type Slot = { start: string; end: string };

export async function getAvailability(_date: string): Promise<Slot[] | null> {
  return null; // Not connected: no live availability.
}
