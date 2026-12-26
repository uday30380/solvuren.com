import { Layout } from '../components/layout/Layout';
import { SeoHead } from '../components/common/SeoHead';
import { Reveal } from '../components/common/Reveal';
import { DynamicIcon } from '../components/common/IconMap';
import { ConsultationCta } from '../components/sections/ConsultationCta';
import { useSiteContent } from '../context/SiteContentContext';

export default function WhoWeServe() {
  const { content } = useSiteContent();
  const page = content.whoWeServe.page || {};
  const items = Array.isArray(content.whoWeServe.items) ? content.whoWeServe.items : [];

  return (
    <Layout>
      <SeoHead
        title="Who We Serve"
        path="/who-we-serve"
        description={page.heroDescription || 'Medical specialties served by Solvuren Healthcare Solutions.'}
      />

      {page.heroVisible !== false && (
        <section className="bg-surface-white border-b border-outline py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal immediate className="flex flex-col gap-5 max-w-3xl">
              {page.heroEyebrow && <span className="eyebrow">{page.heroEyebrow}</span>}
              {page.heroHeading && (
                <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-primary-navy text-balance">
                  {page.heroHeading}
                </h1>
              )}
              {page.heroDescription && (
                <p className="font-body text-body-lg text-text-secondary text-pretty">
                  {page.heroDescription}
                </p>
              )}
            </Reveal>
          </div>
        </section>
      )}

      {items.length > 0 && (
        <section className="bg-background-mist py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-outline">
              {items.map((specialty, idx) => (
                <article
                  key={specialty.id || specialty.title}
                  className="flex h-full flex-col gap-4 border-r border-b border-outline bg-surface-white p-7 sm:p-8 hover:bg-[#FCFDFE] transition-colors duration-state-change"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-label text-label-sm tabular-nums text-text-secondary">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <DynamicIcon
                      name={specialty.icon}
                      className="h-5 w-5 text-primary-teal shrink-0"
                      strokeWidth={1.75}
                    />
                  </div>
                  <h2 className="font-headline text-title-lg text-primary-navy">
                    {specialty.title}
                  </h2>
                  <p className="font-body text-body-md text-text-secondary leading-relaxed">
                    {specialty.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {page.ctaVisible !== false && (
        <ConsultationCta
          variant="dark"
          title={page.ctaTitle}
          description={page.ctaDescription}
          primaryLabel={page.ctaPrimaryLabel}
          primaryTo={page.ctaPrimaryTo || '/consultation'}
        />
      )}
    </Layout>
  );
}
