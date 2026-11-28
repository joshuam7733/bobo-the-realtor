import type { SVGProps } from 'react';

/** A deliberately small icon set: thin strokes, used sparingly. */
type IconName =
  | 'arrow-right'
  | 'arrow-left'
  | 'arrow-up-right'
  | 'close'
  | 'menu'
  | 'plus'
  | 'expand'
  | 'whatsapp'
  | 'instagram'
  | 'search'
  | 'check'
  | 'sliders'
  | 'sun'
  | 'moon';

const paths: Record<IconName, React.ReactNode> = {
  'arrow-right': <path d="M4 12h15m-5.5-6L19.5 12l-6 6" />,
  'arrow-left': <path d="M20 12H5m5.5 6L4.5 12l6-6" />,
  'arrow-up-right': <path d="M7 17 17 7M8.5 7H17v8.5" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M3.5 8h17M3.5 16h17" />,
  plus: <path d="M12 5v14M5 12h14" />,
  expand: <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  sliders: <path d="M4 7h10m4 0h2M4 17h2m4 0h10M14 4.5v5M8 14.5v5" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </>
  ),
  moon: <path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z" />,
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </>
  ),
  whatsapp: (
    <path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5Zm-3.1 4.6c.2 0 .4 0 .5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.5.9 1.2 1.6 2 2.1.4.3.7.4 1 .5.2.1.4 0 .5-.1l.6-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.4.2.4.3.1.3 0 1-.3 1.4-.4.5-1.2.9-1.9.9-.6 0-2.2-.3-3.9-1.9-1.4-1.3-2.2-2.9-2.4-3.5-.3-.8 0-1.8.5-2.3.2-.3.5-.4.7-.4Z" />
  ),
};

export function Icon({ name, size = 18, ...rest }: { name: IconName; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
