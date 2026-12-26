import { Layout } from '../components/layout/Layout';
import { SeoHead } from '../components/common/SeoHead';
import { Reveal } from '../components/common/Reveal';
import { ServiceCard } from '../components/services/ServiceCard';
import { ConsultationCta } from '../components/sections/ConsultationCta';
import { CodingStaffingSection } from '../components/sections/CodingStaffingSection';
import { RcmDonut3D } from '../components/visuals/RcmDonut3D';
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

      {/* 1. VISUAL HERO WITH INTERACTIVE 3D SERVICE DONUT */}
      {page.heroVisible !== false && (
        <section
          className="overflow-x-clip border-b border-outline py-12 lg:py-16"
          style={{
            background:
              'radial-gradient(circle at 18% 20%, rgba(2,150,136,0.08), transparent 45%), #FFFFFF',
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

            {serviceItems.length > 0 && <RcmDonut3D services={serviceItems} />}
          </div>
        </section>
      )}

      {/* 2. FEATURED: CERTIFIED MEDICAL CODING STAFFING & CONSULTING */}
      <CodingStaffingSection />

      {/* 3. ELEVATED 3x2 SERVICE GRID */}
      {serviceItems.length > 0 && (
        <section className="bg-background-mist py-14 lg:py-20 border-b border-outline">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
