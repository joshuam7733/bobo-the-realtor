'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { enquiryTypes } from '@/content/services';
import { site } from '@/content/site';
import { instagram, whatsappLink } from '@/lib/contact';
import {
  consultationTimes,
  enquiryToText,
  todayISO,
  validateEnquiry,
  type EnquiryKind,
  type EnquiryPayload,
  type FieldErrors,
  type SubmitResult,
} from '@/lib/enquiry';
import { Icon } from '@/components/ui/Icon';

type Props = {
  kind: EnquiryKind;
  /** Property context for enquiries from a listing page. */
  property?: { slug: string; title: string };
  defaultType?: string;
  /** Read ?type= and ?property= from the URL (consultation page). */
  readUrlParams?: boolean;
  /** Narrow layout for sidebars. */
  compact?: boolean;
  /** Lets pages map a property slug from the URL to a readable title. */
  propertyTitles?: Record<string, string>;
};

type Status = 'idle' | 'submitting' | 'sent' | 'not_configured' | 'error';

const STATIC_EXPORT = process.env.NEXT_PUBLIC_STATIC_EXPORT === '1';
const STATIC_ENDPOINT = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT || null;

const fieldOrder: (keyof EnquiryPayload)[] = [
  'name',
  'email',
  'phone',
  'enquiryType',
  'preferredDate',
  'preferredTime',
  'message',
  'consent',
];

export function EnquiryForm(props: Props) {
  if (props.readUrlParams) return <EnquiryFormWithParams {...props} />;
  return <EnquiryFormInner {...props} />;
}

function EnquiryFormWithParams(props: Props) {
  const params = useSearchParams();
  const slug = params.get('property') ?? undefined;
  const title = slug ? props.propertyTitles?.[slug] : undefined;
  const type = params.get('type') ?? props.defaultType;
  return (
    <EnquiryFormInner
      {...props}
      key={`${slug}-${type}`}
      defaultType={type ?? undefined}
      property={slug && title ? { slug, title } : props.property}
    />
  );
}

function EnquiryFormInner({ kind, property, defaultType, compact }: Props) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const isConsult = kind === 'consultation';

  const initialType =
    defaultType && enquiryTypes.some((t) => t.value === defaultType)
      ? defaultType
      : property
        ? 'viewing'
        : '';

  const [values, setValues] = useState<EnquiryPayload>({
    kind,
    name: '',
    email: '',
    phone: '',
    enquiryType: initialType,
    message: property && !isConsult ? `I'd like to know more about ${property.title}.` : '',
    propertySlug: property?.slug,
    preferredDate: '',
    preferredTime: '',
    consent: false,
    website: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);
  const [minDate, setMinDate] = useState<string>();

  useEffect(() => setMinDate(todayISO()), []);

  useEffect(() => {
    if (status !== 'idle' && status !== 'submitting') statusRef.current?.focus();
  }, [status]);

  // Functional updates: browser autofill can change several fields in one tick.
  const set = <K extends keyof EnquiryPayload>(key: K, value: EnquiryPayload[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  // Once the visitor has tried to submit, keep errors live as they correct fields.
  useEffect(() => {
    if (submitted) setErrors(validateEnquiry(values));
  }, [values, submitted]);

  const fieldId = (k: string) => `${uid}-${k}`;
  const describedBy = (k: keyof EnquiryPayload, hint?: boolean) =>
    [errors[k] ? `${fieldId(k)}-error` : null, hint && !errors[k] ? `${fieldId(k)}-hint` : null].filter(Boolean).join(' ') ||
    undefined;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    const errs = validateEnquiry(values);
    setErrors(errs);
    const first = fieldOrder.find((k) => errs[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(fieldId(first))}`)?.focus();
      return;
    }

    // Static hosting (GitHub Pages) has no API route: post straight to a form service
    // (e.g. Formspree) if NEXT_PUBLIC_ENQUIRY_ENDPOINT is set, otherwise say plainly it is not connected.
    if (STATIC_EXPORT && !STATIC_ENDPOINT) {
      setStatus('not_configured');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch(STATIC_EXPORT ? STATIC_ENDPOINT! : '/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      });
      if (STATIC_EXPORT) {
        setStatus(res.ok ? 'sent' : 'error');
        return;
      }
      const data = (await res.json().catch(() => ({ status: 'error' }))) as SubmitResult;
      if (data.status === 'invalid') {
        setErrors(data.errors);
        setStatus('idle');
      } else {
        setStatus(data.status);
      }
    } catch {
      setStatus('error');
    }
  }

  const summary = enquiryToText(values, property?.title);
  const wa = whatsappLink(summary);

  /* ---------------- Result states ---------------- */
  if (status === 'sent') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="outline-none">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] bg-charcoal text-ivory">
          <Icon name="check" size={22} />
        </span>
        <h3 className="t-h3 mt-6">{isConsult ? 'Your request has been received.' : 'Thank you. Your enquiry has been sent.'}</h3>
        <p className="t-body mt-3 max-w-md">
          {isConsult
            ? `This is a consultation request, not yet a confirmed appointment. ${site.shortName} will be in touch by phone, WhatsApp or email to confirm a time.`
            : `${site.shortName} will reply to ${values.email} as soon as possible.`}
        </p>
        <Link href="/properties" className="link-arrow mt-8">
          Continue browsing properties <Icon name="arrow-right" size={15} />
        </Link>
      </div>
    );
  }

  if (status === 'not_configured' || status === 'error') {
    const notConfigured = status === 'not_configured';
    return (
      <div ref={statusRef} tabIndex={-1} role="alert" className="outline-none">
        <h3 className="t-h3">{notConfigured ? 'Your message has not been sent.' : 'Something went wrong. Your message was not sent.'}</h3>
        <p className="t-body mt-3 max-w-md">
          {notConfigured
            ? 'Online enquiries are not connected yet. Your details are still here: please use one of the options below to reach us directly.'
            : 'Please try again in a moment, or use one of the options below to reach us directly.'}
        </p>
        <div className={`mt-7 flex flex-col gap-3 ${compact ? '' : 'sm:flex-row sm:flex-wrap'}`}>
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn">
              <Icon name="whatsapp" size={18} /> Send via WhatsApp
            </a>
          )}
          <a href={instagram.url} target="_blank" rel="noopener noreferrer" className={wa ? 'btn btn-outline' : 'btn'}>
            <Icon name="instagram" size={17} /> Message on Instagram
          </a>
          <button
            type="button"
            className="btn btn-outline"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(summary);
                setCopied(true);
              } catch {
                setCopied(false);
              }
            }}
          >
            {copied ? 'Copied' : 'Copy my message'}
          </button>
        </div>
        <button type="button" onClick={() => setStatus('idle')} className="link-underline mt-7 text-[0.875rem] font-semibold">
          {notConfigured ? 'Back to the form' : 'Try again'}
        </button>
      </div>
    );
  }

  /* ---------------- Form ---------------- */
  const errorCount = Object.keys(errors).length;
  const grid = compact ? 'grid gap-5' : 'grid gap-5 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-6';

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby={`${uid}-required`}>
      <p id={`${uid}-required`} className="t-meta mb-6">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      {submitted && errorCount > 0 && (
        <div role="alert" className="mb-6 rounded-[var(--radius-sm)] border border-danger/30 bg-danger/5 px-4 py-3 text-[0.875rem] text-danger">
          Please check the {errorCount === 1 ? 'highlighted field' : `${errorCount} highlighted fields`}.
        </div>
      )}

      {property && (
        <p className="mb-6 rounded-[var(--radius-sm)] bg-ivory px-4 py-3 text-[0.875rem]">
          <span className="text-muted">Regarding: </span>
          <span className="font-semibold">{property.title}</span>
        </p>
      )}

      <div className={grid}>
        <Field id={fieldId('name')} label="Full name" required error={errors.name}>
          <input
            id={fieldId('name')}
            className="field-input"
            value={values.name}
            onChange={(e) => set('name', e.target.value)}
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={describedBy('name')}
            aria-required="true"
          />
        </Field>

        <Field id={fieldId('email')} label="Email" required error={errors.email}>
          <input
            id={fieldId('email')}
            type="email"
            inputMode="email"
            className="field-input"
            value={values.email}
            onChange={(e) => set('email', e.target.value)}
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={describedBy('email')}
            aria-required="true"
          />
        </Field>

        <Field
          id={fieldId('phone')}
          label="Telephone / WhatsApp"
          required={isConsult}
          error={errors.phone}
          hint="Include your country code, e.g. +256."
        >
          <input
            id={fieldId('phone')}
            type="tel"
            inputMode="tel"
            className="field-input"
            value={values.phone}
            onChange={(e) => set('phone', e.target.value)}
            autoComplete="tel"
            placeholder="+256"
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy('phone', true)}
            aria-required={isConsult}
          />
        </Field>

        <Field id={fieldId('enquiryType')} label="Type of enquiry" required error={errors.enquiryType}>
          <select
            id={fieldId('enquiryType')}
            className="field-input"
            value={values.enquiryType}
            onChange={(e) => set('enquiryType', e.target.value)}
            aria-invalid={!!errors.enquiryType}
            aria-describedby={describedBy('enquiryType')}
            aria-required="true"
          >
            <option value="" disabled>
              Choose one
            </option>
            {enquiryTypes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </Field>

        {isConsult && (
          <>
            <Field id={fieldId('preferredDate')} label="Preferred date" required error={errors.preferredDate}>
              <input
                id={fieldId('preferredDate')}
                type="date"
                className="field-input"
                min={minDate}
                value={values.preferredDate}
                onChange={(e) => set('preferredDate', e.target.value)}
                aria-invalid={!!errors.preferredDate}
                aria-describedby={describedBy('preferredDate')}
                aria-required="true"
              />
            </Field>
            <Field id={fieldId('preferredTime')} label="Preferred time" required error={errors.preferredTime}>
              <select
                id={fieldId('preferredTime')}
                className="field-input"
                value={values.preferredTime}
                onChange={(e) => set('preferredTime', e.target.value)}
                aria-invalid={!!errors.preferredTime}
                aria-describedby={describedBy('preferredTime')}
                aria-required="true"
              >
                <option value="" disabled>
                  Choose a time of day
                </option>
                {consultationTimes.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </Field>
          </>
        )}

        <Field
          id={fieldId('message')}
          label={isConsult ? 'Additional information' : 'Message'}
          required={!isConsult}
          error={errors.message}
          className={compact ? '' : 'sm:col-span-2'}
        >
          <textarea
            id={fieldId('message')}
            className="field-input"
            rows={compact ? 4 : 5}
            value={values.message}
            onChange={(e) => set('message', e.target.value)}
            placeholder={isConsult ? 'Neighbourhoods, budget, timing, or anything that helps us prepare.' : undefined}
            aria-invalid={!!errors.message}
            aria-describedby={describedBy('message')}
            aria-required={!isConsult}
          />
        </Field>

        {/* Honeypot: hidden from people and assistive tech. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={fieldId('website')}>Leave this field empty</label>
          <input
            id={fieldId('website')}
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => set('website', e.target.value)}
          />
        </div>

        <div className={compact ? '' : 'sm:col-span-2'}>
          <div className="flex items-start gap-3">
            <input
              id={fieldId('consent')}
              type="checkbox"
              checked={values.consent}
              onChange={(e) => set('consent', e.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-charcoal"
              aria-invalid={!!errors.consent}
              aria-describedby={describedBy('consent')}
              aria-required="true"
            />
            <label htmlFor={fieldId('consent')} className="cursor-pointer text-[0.875rem] leading-relaxed text-muted">
              I agree that {site.name} may use these details to respond to my {isConsult ? 'request' : 'enquiry'}, as described in
              the{' '}
              <Link href="/privacy-policy" className="link-underline text-charcoal">
                privacy policy
              </Link>
              . <span aria-hidden="true">*</span>
            </label>
          </div>
          {errors.consent && (
            <p id={`${fieldId('consent')}-error`} className="field-error ml-8">
              {errors.consent}
            </p>
          )}
        </div>
      </div>

      <div className={`mt-8 flex flex-col gap-4 ${compact ? '' : 'sm:flex-row sm:items-center sm:justify-between'}`}>
        <button type="submit" className={`btn ${compact ? 'btn-block' : ''}`} disabled={status === 'submitting'} aria-disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Sending…' : isConsult ? 'Request consultation' : 'Send enquiry'}
          {status !== 'submitting' && <Icon name="arrow-right" size={16} />}
        </button>
        {isConsult && (
          <p className="t-meta max-w-xs">Requests are confirmed personally. Nothing is booked until you hear back.</p>
        )}
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  error,
  hint,
  className = '',
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-bronze-deep">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="field-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}
