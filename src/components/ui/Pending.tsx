/**
 * Marks content or configuration that has not been supplied yet.
 * Renders ONLY in development, so production never shows placeholder
 * notes, and never shows a button that cannot work.
 */
export function Pending({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  if (process.env.NODE_ENV === 'production') return null;
  return (
    <p className={`pending-note ${className}`} data-pending="true">
      <strong className="font-semibold">Pending (visible in development only): </strong>
      {children}
    </p>
  );
}

/** Small tag shown on sample listings in every environment, so samples are never mistaken for real homes. */
export function SampleTag({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-[6px] bg-ivory/92 px-2 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-charcoal ${className}`}
    >
      Sample listing
    </span>
  );
}
