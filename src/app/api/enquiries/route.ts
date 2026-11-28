import { NextResponse } from 'next/server';
import { getProperty } from '@/content/properties';
import { sanitise, validateEnquiry, type EnquiryPayload } from '@/lib/enquiry';

/**
 * POST /api/enquiries
 * ---------------------------------------------------------------
 * Receives property enquiries, contact messages and consultation
 * requests, validates them, and forwards them to a delivery service.
 *
 * CONFIGURATION (environment variables):
 *   ENQUIRY_WEBHOOK_URL     Required to deliver. Any endpoint that accepts a
 *                           JSON POST: Formspree, Make, Zapier, n8n, a CRM
 *                           webhook, or your own email function.
 *   ENQUIRY_WEBHOOK_SECRET  Optional. Sent as the `X-Webhook-Secret` header.
 *
 * Without ENQUIRY_WEBHOOK_URL, the route answers 503 `not_configured` and the
 * forms tell the visitor plainly that nothing was sent, offering other ways
 * to get in touch. It never pretends a message was delivered.
 */

export const runtime = 'nodejs';

export async function POST(request: Request) {
  let body: Partial<EnquiryPayload>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ status: 'error' }, { status: 400 });
  }

  // Honeypot: silently accept and drop obvious bots.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return NextResponse.json({ status: 'sent' });
  }

  const data = sanitise(body);
  const errors = validateEnquiry(data);
  if (Object.keys(errors).length) {
    return NextResponse.json({ status: 'invalid', errors }, { status: 422 });
  }

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhook) {
    return NextResponse.json({ status: 'not_configured' }, { status: 503 });
  }

  const property = data.propertySlug ? getProperty(data.propertySlug) : undefined;
  const payload = {
    ...data,
    property: property ? { slug: property.slug, title: `${property.title}, ${property.area}`, isSample: property.isSample } : null,
    receivedAt: new Date().toISOString(),
    source: request.headers.get('referer') ?? null,
  };

  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...(process.env.ENQUIRY_WEBHOOK_SECRET ? { 'X-Webhook-Secret': process.env.ENQUIRY_WEBHOOK_SECRET } : {}),
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return NextResponse.json({ status: 'sent' });
  } catch (err) {
    console.error('[enquiries] delivery failed', err);
    return NextResponse.json({ status: 'error' }, { status: 502 });
  }
}
