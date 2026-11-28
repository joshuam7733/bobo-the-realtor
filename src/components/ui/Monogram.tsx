/**
 * The "B" monogram: the same mark as src/app/icon.svg (favicon), as a
 * component so it can be used at any size and in any tone across the site.
 * Keep the paths in sync with icon.svg if the mark is refined.
 */
const B_PATH =
  'M22 16h12.2c6.4 0 10.2 3.1 10.2 8.2 0 3.3-1.8 5.6-4.6 6.6 3.6.9 6 3.6 6 7.6 0 5.7-4.3 9.6-11.2 9.6H22V16Zm6 5.2v8.2h5.6c3 0 4.7-1.5 4.7-4.1 0-2.6-1.7-4.1-4.7-4.1H28Zm0 13v8.6h6.2c3.2 0 5-1.6 5-4.3s-1.8-4.3-5-4.3H28Z';

type Tone = 'dark' | 'light' | 'line';

const tones: Record<Tone, { tile: string; letter: string; rule: string; stroke?: string }> = {
  // Theme tokens (not hex) so the mark inverts with dark mode.
  /** Charcoal tile, ivory letter: the primary mark. */
  dark: { tile: 'var(--color-charcoal)', letter: 'var(--color-ivory)', rule: 'var(--color-bronze)' },
  /** Ivory tile, charcoal letter: on photography and dark surfaces. */
  light: { tile: 'var(--color-ivory)', letter: 'var(--color-charcoal)', rule: 'var(--color-bronze)' },
  /** Hairline outline, no fill: for large, quiet decorative use. */
  line: { tile: 'none', letter: 'currentColor', rule: 'currentColor', stroke: 'currentColor' },
};

export function Monogram({
  size = 32,
  tone = 'dark',
  className = '',
  title,
}: {
  size?: number | string;
  tone?: Tone;
  className?: string;
  /** Pass a title only when the mark stands alone (not next to the wordmark). */
  title?: string;
}) {
  const t = tones[tone];
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <rect
        x={t.stroke ? 0.5 : 0}
        y={t.stroke ? 0.5 : 0}
        width={t.stroke ? 63 : 64}
        height={t.stroke ? 63 : 64}
        rx="14"
        fill={t.tile}
        stroke={t.stroke}
        strokeWidth={t.stroke ? 0.6 : undefined}
        className="transition-[fill] duration-500"
      />
      <path d={B_PATH} fill={t.letter} className="transition-[fill] duration-500" />
      <rect x="22" y="51" width="20" height="1.6" fill={t.rule} />
    </svg>
  );
}
