type Props = {
  eyebrow?: string;
  title: string;
  intro?: string;
  as?: 'h1' | 'h2';
  id?: string;
  size?: 'h1' | 'h2';
  className?: string;
  action?: React.ReactNode;
};

/** Consistent eyebrow + headline + optional intro, with an optional action aligned right on wide screens. */
export function SectionHeading({ eyebrow, title, intro, as: As = 'h2', id, size, className = '', action }: Props) {
  const titleClass = (size ?? As) === 'h1' ? 't-h1' : 't-h2';
  return (
    <div className={`flex flex-col gap-8 md:flex-row md:items-end md:justify-between ${className}`}>
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <As id={id} className={`${titleClass} ${eyebrow ? 'mt-5' : ''}`}>
          {title}
        </As>
        {intro && <p className="t-lead mt-5 max-w-xl">{intro}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
