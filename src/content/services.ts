/**
 * BROKERAGE SERVICES
 * ---------------------------------------------------------------
 * Descriptions are deliberately plain and make no claims about
 * results, volumes or credentials. Bobo should review and confirm
 * each one: set `verified: true` once the wording is approved.
 * (Unverified services still display; the flag is for your own tracking
 * and shows a dashed note in development only.)
 */

export type Service = {
  slug: string;
  number: string;
  title: string;
  /** One line for cards and the homepage. */
  short: string;
  /** Fuller explanation for the Services page. */
  body: string[];
  /** What working together involves, in plain steps. */
  includes: string[];
  /** Which enquiry type to pre-select when someone books from this service. */
  enquiryType: string;
  verified: boolean;
};

export const services: Service[] = [
  {
    slug: 'property-acquisition',
    number: '01',
    title: 'Property acquisition',
    short: 'Guidance for buyers looking for a home in Kampala, from first brief to keys.',
    body: [
      'For buyers, the search starts with a conversation: how you live, where you want to be and what matters most. From there, suitable homes are shortlisted, viewings are arranged and you are supported through the steps to completion.',
    ],
    includes: ['An initial consultation about your brief', 'A shortlist of suitable homes', 'Accompanied viewings', 'Support through offer and completion'],
    enquiryType: 'buying',
    verified: false,
  },
  {
    slug: 'property-sales',
    number: '02',
    title: 'Property sales',
    short: 'Considered presentation and marketing for owners selling a residential property.',
    body: [
      'For owners, a sale begins with understanding the property and the right way to present it. Listings are presented with care, enquiries are qualified, and viewings are handled discreetly.',
    ],
    includes: ['A conversation about your property and goals', 'Presentation and listing', 'Qualified enquiries and viewings', 'Support through to completion'],
    enquiryType: 'selling',
    verified: false,
  },
  {
    slug: 'property-sourcing',
    number: '03',
    title: 'Property sourcing',
    short: 'A focused search for a specific kind of home when the right one is not on the market.',
    body: [
      'When you have a precise brief (a neighbourhood, a plot, a particular kind of house), a sourcing search looks beyond what is currently listed to find homes that fit.',
    ],
    includes: ['A detailed brief', 'A targeted search', 'Discreet introductions where appropriate', 'Viewings on your schedule'],
    enquiryType: 'sourcing',
    verified: false,
  },
  {
    slug: 'investment-property-enquiries',
    number: '04',
    title: 'Investment property enquiries',
    short: 'Conversations with investors considering residential property in Kampala.',
    body: [
      'For investors, including those based outside Uganda, an enquiry starts with your objectives and timeline. Suitable residential opportunities can then be discussed and viewed.',
      'Investment enquiries are a starting point for conversation and are not financial advice.',
    ],
    includes: ['A conversation about your objectives', 'Suitable residential opportunities', 'Viewings, in person or arranged remotely'],
    enquiryType: 'investment',
    verified: false,
  },
];

/** Enquiry types offered in the consultation and contact forms. */
export const enquiryTypes = [
  { value: 'buying', label: 'Buying a property' },
  { value: 'selling', label: 'Selling a property' },
  { value: 'sourcing', label: 'Property sourcing' },
  { value: 'investment', label: 'Investment enquiry' },
  { value: 'viewing', label: 'Arrange a viewing' },
  { value: 'other', label: 'Something else' },
] as const;

export type EnquiryType = (typeof enquiryTypes)[number]['value'];
