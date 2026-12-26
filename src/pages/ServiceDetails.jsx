import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { SeoHead } from '../components/common/SeoHead';
import { ServiceHero } from '../components/services/ServiceHero';
import { ServiceCapabilities } from '../components/services/ServiceCapabilities';
import { ServiceWorkflow } from '../components/services/ServiceWorkflow';
import { ServiceFaq } from '../components/services/ServiceFaq';
import { RelatedServices } from '../components/services/RelatedServices';
import { ConsultationCta } from '../components/sections/ConsultationCta';
import { useSiteContent } from '../context/SiteContentContext';
import NotFound from './NotFound';

export default function ServiceDetails({ slug: propSlug }) {
  const params = useParams();
  const slug = propSlug || params.slug;
  const { content } = useSiteContent();
  const allServices = Array.isArray(content.services.items) ? content.services.items : [];
  const service = allServices.find((s) => s.slug === slug);
  const rawDomain = (content.settings?.domain || 'https://solvuren.com').replace(/\/+$/, '');
  const siteName = content.settings?.name || 'Solvuren Healthcare Solutions';

  const jsonLd = useMemo(() => {
    if (!service) return null;
    const serviceUrl = `${rawDomain}${service.path || `/services/${service.slug}`}`;
    const graph = [
      {
        '@type': 'Service',
        name: service.title,
        description: service.seoDescription || service.heroDescription,
        provider: {
          '@type': 'Organization',
          name: siteName,
          url: rawDomain,
        },
        url: serviceUrl,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${rawDomain}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${rawDomain}/services` },
          { '@type': 'ListItem', position: 3, name: service.title, item: serviceUrl },
        ],
      },
    ];

    if (Array.isArray(service.faqs) && service.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: service.faqs
          .filter((f) => f.question && f.answer)
          .map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
      });
    }

    return { '@context': 'https://schema.org', '@graph': graph };
  }, [service, rawDomain, siteName]);

  if (!service) {
    return <NotFound />;
  }

  const relatedSlugs = Array.isArray(service.relatedSlugs) ? service.relatedSlugs : [];
  const related = relatedSlugs
    .map((relSlug) => allServices.find((s) => s.slug === relSlug))
    .filter(Boolean);

  return (
    <Layout>
      <SeoHead
        title={service.title}
        path={service.path || `/services/${service.slug}`}
        description={service.seoDescription || service.heroDescription}
        ogImage={service.image || '/images/hero_healthcare_admin.jpg'}
        jsonLd={jsonLd}
      />
      <ServiceHero service={service} />
      <ServiceCapabilities service={service} />
      {Array.isArray(service.workflow) && service.workflow.length > 0 && (
        <ServiceWorkflow workflow={service.workflow} />
      )}
      {Array.isArray(service.faqs) && service.faqs.length > 0 && (
        <ServiceFaq faqs={service.faqs} />
      )}
      {related.length > 0 && <RelatedServices services={related} />}
      <ConsultationCta
        variant="dark"
        title={`Want Help With ${service.shortTitle || service.title}?`}
        description="Book a free talk with our team. We will review your clinic workflow and explain how we can help."
      />
    </Layout>
  );
}
