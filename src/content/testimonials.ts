/**
 * CLIENT TESTIMONIALS
 * ---------------------------------------------------------------
 * Empty on purpose. Only add genuine feedback that the client has agreed
 * to share. The testimonials section on the homepage appears automatically
 * once this list has at least one entry, and stays hidden while it is empty.
 */

export type Testimonial = {
  quote: string;
  /** As the client agreed to be credited, e.g. "Sarah N." or "Homebuyer, Kololo". */
  attribution: string;
  context?: string;
};

export const testimonials: Testimonial[] = [];
