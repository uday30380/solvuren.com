import { Layout } from '../components/layout/Layout';
import { SeoHead } from '../components/common/SeoHead';
import { Reveal } from '../components/common/Reveal';
import { DynamicIcon } from '../components/common/IconMap';
import { ConsultationForm } from '../components/forms/ConsultationForm';
import { useSiteContent } from '../context/SiteContentContext';

export default function Consultation() {
  const { content } = useSiteContent();
  const c = content.consultation || {};
  const benefits = Array.isArray(c.benefits) ? c.benefits : [];

  return (
    <Layout mainClassName="bg-background-mist">
      <SeoHead
        title="Free Consultation"
        path="/consultation"
        description={
          c.description ||
          'Request a free revenue cycle and medical billing consultation with Solvuren Healthcare Solutions.'
        }
      />

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal immediate className="lg:col-span-5 flex flex-col gap-6">
            {c.eyebrow && <span className="eyebrow">{c.eyebrow}</span>}
            {c.heading && (
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-primary-navy text-balance">
                {c.heading}
              </h1>
            )}
            {c.description && (
              <p className="font-body text-body-lg text-text-secondary text-pretty">
                {c.description}
              </p>
            )}

            {c.benefitsVisible !== false && benefits.length > 0 && (
              <div className="border-t border-outline mt-2">
                {benefits.map((item) => (
                  <div
                    key={item.id || item.title}
                    className="flex items-start gap-4 border-b border-outline py-5"
                  >
                    <DynamicIcon
                      name={item.icon}
                      className="h-5 w-5 text-primary-teal shrink-0 mt-0.5"
                      strokeWidth={1.75}
                    />
                    <div className="flex flex-col gap-1">
                      <h2 className="font-title text-title-md font-semibold text-primary-navy">
                        {item.title}
                      </h2>
                      <p className="font-body text-body-sm text-text-secondary">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Reveal>

          <Reveal
            immediate
            delay={0.06}
            className="lg:col-span-7 bg-surface-white border border-outline border-t-[3px] border-t-primary-navy p-6 sm:p-10 rounded-sm"
          >
            {c.formTitle && (
              <h2 className="font-headline text-headline-md text-primary-navy mb-2">
                {c.formTitle}
              </h2>
            )}
            {c.formSubtitle && (
              <p className="font-body text-body-sm text-text-secondary mb-7">{c.formSubtitle}</p>
            )}
            <ConsultationForm />
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}
