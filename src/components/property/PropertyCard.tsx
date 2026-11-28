import Link from 'next/link';
import { propertyTypes, type Property } from '@/content/properties';
import { formatPrice } from '@/lib/pricing';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';
import { SampleTag } from '@/components/ui/Pending';

type Props = {
  property: Property;
  /** 'portrait' for grids, 'landscape' for wide editorial slots. */
  ratio?: 'portrait' | 'landscape' | 'tall';
  sizes?: string;
  headingLevel?: 'h2' | 'h3';
  className?: string;
  /** Show a visible "View property" cue under the details. */
  showCta?: boolean;
};

const ratios = {
  portrait: 'aspect-[4/5]',
  landscape: 'aspect-[4/5] md:aspect-[16/11]',
  tall: 'aspect-[4/5] md:aspect-[3/4]',
};

export function PropertyMeta({ property, className = '' }: { property: Property; className?: string }) {
  const parts = [
    propertyTypes[property.type].label,
    property.bedrooms != null ? `${property.bedrooms} bed` : null,
    property.bathrooms != null ? `${property.bathrooms} bath` : null,
  ].filter(Boolean);
  return (
    <p className={`t-meta ${className}`}>
      {parts.map((p, i) => (
        <span key={i}>
          {i > 0 && <span aria-hidden="true" className="mx-2 text-stone">·</span>}
          {p}
        </span>
      ))}
    </p>
  );
}

export function PropertyCard({
  property,
  ratio = 'portrait',
  sizes = '(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 92vw',
  headingLevel: H = 'h3',
  className = '',
  showCta = false,
}: Props) {
  const href = `/properties/${property.slug}`;
  const cover = property.gallery[0];

  return (
    <article className={`group relative ${className}`}>
      <div className={`media media-zoom ${ratios[ratio]}`}>
        <Photo photo={cover} sizes={sizes} />
        {property.isSample && <SampleTag className="absolute left-4 top-4" />}
        <span
          aria-hidden="true"
          className="absolute bottom-4 right-4 inline-flex h-11 w-11 translate-y-2 items-center justify-center rounded-[10px] bg-ivory text-charcoal opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <Icon name="arrow-up-right" size={18} />
        </span>
      </div>

      <div className="mt-5">
        <div className="flex items-baseline justify-between gap-4">
          <p className="truncate text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-bronze-deep">
            {property.area}, {property.city}
          </p>
          <p className="shrink-0 text-[0.8125rem] font-medium">{formatPrice(property.price)}</p>
        </div>
        <H className="t-h3 mt-2">
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {property.title}
            <span className="sr-only"> in {property.area}: view property</span>
          </Link>
        </H>
        <PropertyMeta property={property} className="mt-1.5" />
      </div>
      {showCta && (
        <span aria-hidden="true" className="link-arrow mt-4 group-hover:[background-size:100%_1px]">
          View property
          <Icon name="arrow-right" size={15} />
        </span>
      )}
    </article>
  );
}
