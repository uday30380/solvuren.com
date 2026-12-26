import { Layout } from '../components/layout/Layout';
import { SeoHead } from '../components/common/SeoHead';
import { Reveal } from '../components/common/Reveal';
import { ServiceCard } from '../components/services/ServiceCard';
import { ConsultationCta } from '../components/sections/ConsultationCta';
import { useSiteContent } from '../context/SiteContentContext';

export default function Services() {
  const { content } = useSiteContent();
  const page = content.services.page || {};
  const serviceItems = Array.isArray(content.services.items) ? content.services.items : [];

  return (
    <Layout>
      <SeoHead
        title="Services"
        path="/services"
        description={page.heroDescription || 'Explore Solvuren Healthcare Solutions service lines.'}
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

      {serviceItems.length > 0 && (
        <section className="bg-background-mist py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-outline">
              {serviceItems.map((service, idx) => (
                <ServiceCard
                  key={service.id || service.slug}
                  service={service}
                  index={idx}
                  variant="services"
                />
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
