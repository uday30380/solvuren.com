import { Layout } from '../components/layout/Layout';
import { SeoHead } from '../components/common/SeoHead';
import { Reveal } from '../components/common/Reveal';
import { DynamicIcon } from '../components/common/IconMap';
import { ConsultationCta } from '../components/sections/ConsultationCta';
import { SpecialtyOrbit3D } from '../components/visuals/SpecialtyOrbit3D';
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

      {/* 1. VISUAL HERO + INTERACTIVE 3D SPECIALTY RING */}
      {page.heroVisible !== false && (
        <section
          className="overflow-x-clip border-b border-outline py-12 lg:py-16"
          style={{
            background:
              'radial-gradient(circle at 78% 36%, rgba(2,150,136,0.09), transparent 46%), #FFFFFF',
          }}
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col gap-10">
            <Reveal immediate className="flex flex-col gap-3 max-w-2xl">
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

            {items.length > 0 && <SpecialtyOrbit3D specialties={items} />}
          </div>
        </section>
      )}

      {/* 2. CLEAN 3D-ELEVATED SPECIALTY DIRECTORY */}
      {items.length > 0 && (
        <section className="bg-background-mist py-14 lg:py-20 border-b border-outline">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {items.map((specialty, idx) => (
                <article
                  key={specialty.id || specialty.title}
                  className="group flex h-full flex-col gap-3 rounded-md border border-outline bg-surface-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary-teal"
                  style={{ boxShadow: '0 5px 0 #E4ECEF, 0 12px 24px rgba(0,38,74,0.05)' }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-teal-tint text-teal-deep group-hover:bg-primary-navy group-hover:text-teal-bright transition-colors">
                      <DynamicIcon
                        name={specialty.icon}
                        className="h-5 w-5"
                        strokeWidth={1.85}
                      />
                    </span>
                    <span className="font-label text-label-sm tabular-nums text-text-secondary">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h2 className="font-headline text-[17.5px] font-semibold text-primary-navy">
                    {specialty.title}
                  </h2>
                  <p className="font-body text-body-sm text-text-secondary leading-relaxed">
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
          variant="light"
          title={page.ctaTitle}
          description={page.ctaDescription}
          primaryLabel={page.ctaPrimaryLabel}
          primaryTo={page.ctaPrimaryTo || '/consultation'}
        />
      )}
    </Layout>
  );
}
