import type { Crumb } from '@/lib/seo';
import { Breadcrumbs } from './Breadcrumbs';

/** Header block for inner pages: breadcrumbs, eyebrow, H1 and an optional lead aligned right. */
export function PageIntro({
  crumbs,
  eyebrow,
  title,
  lead,
  children,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="pt-[calc(var(--header-h)+2.5rem)] md:pt-[calc(var(--header-h)+4rem)]">
      <div className="container-page">
        <Breadcrumbs items={crumbs} />
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="t-h1 mt-5 max-w-[16ch]">{title}</h1>
          </div>
          {lead && <p className="t-lead lg:col-span-4">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
