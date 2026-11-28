import Link from 'next/link';
import { site } from '@/content/site';
import { Monogram } from './Monogram';

type Props = {
  tone?: 'dark' | 'light';
  /**
   * 'lockup': monogram + wordmark side by side (footer).
   * 'morph': the full wordmark at the top of the page, which folds into the
   *          monogram alone once `compact` is true (header, after scrolling).
   */
  variant?: 'lockup' | 'morph';
  compact?: boolean;
  onNavigate?: () => void;
};

export function Logo({ tone = 'dark', variant = 'lockup', compact = false, onNavigate }: Props) {
  const light = tone === 'light';
  const subtle = light ? 'text-ivory/70 group-hover:text-bronze' : 'text-muted group-hover:text-bronze-deep';

  if (variant === 'lockup') {
    return (
      <Link
        href="/"
        onClick={onNavigate}
        aria-label={`${site.name}, home`}
        className={`group inline-flex items-center gap-3 leading-none ${light ? 'text-ivory' : 'text-charcoal'}`}
      >
        <Monogram size={34} tone={light ? 'light' : 'dark'} className="shrink-0 transition-transform duration-500 group-hover:-rotate-3" />
        <span className="inline-flex flex-col gap-[5px]">
          <span className="text-[1.0625rem] font-semibold tracking-[-0.03em]">Bobo</span>
          <span className={`text-[0.5625rem] font-semibold uppercase tracking-[0.3em] transition-colors duration-300 ${subtle}`}>
            The Realtor
          </span>
        </span>
      </Link>
    );
  }

  // Morph: wordmark and monogram share one slot and cross-fade.
  const ease = 'duration-[700ms] ease-[cubic-bezier(0.22,0.61,0.36,1)]';
  return (
    <Link
      href="/"
      onClick={onNavigate}
      aria-label={`${site.name}, home`}
      data-compact={compact}
      className={`group relative inline-flex h-11 items-center leading-none ${light ? 'text-ivory' : 'text-charcoal'}`}
    >
      {/* Full wordmark */}
      <span
        aria-hidden="true"
        className={`inline-flex items-baseline gap-2.5 whitespace-nowrap transition-[opacity,transform,filter] ${ease} ${
          compact ? 'pointer-events-none -translate-x-2 opacity-0 blur-[2px]' : 'translate-x-0 opacity-100 blur-0'
        }`}
      >
        <span className="text-[1.375rem] font-semibold tracking-[-0.04em]">Bobo</span>
        <span className={`text-[0.625rem] font-semibold uppercase tracking-[0.28em] transition-colors duration-300 ${subtle}`}>
          The Realtor
        </span>
      </span>

      {/* Monogram */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-1/2 -translate-y-1/2 transition-[opacity,transform] ${ease} ${
          compact ? 'scale-100 opacity-100' : 'pointer-events-none scale-75 opacity-0'
        }`}
      >
        <Monogram size={40} tone={light ? 'light' : 'dark'} className="transition-transform duration-500 group-hover:-rotate-3" />
      </span>
    </Link>
  );
}
