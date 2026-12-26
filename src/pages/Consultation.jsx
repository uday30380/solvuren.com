import { Layout } from '../components/layout/Layout';
import { SeoHead } from '../components/common/SeoHead';
import { Reveal } from '../components/common/Reveal';
import { DynamicIcon } from '../components/common/IconMap';
import { ConsultationForm } from '../components/forms/ConsultationForm';
import { Mini3DShield } from '../components/visuals/Mini3DWidgets';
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

      <section
        className="overflow-x-clip py-12 lg:py-20"
        style={{
          background:
            'radial-gradient(circle at 12% 20%, rgba(2,150,136,0.08), transparent 44%), transparent',
        }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal immediate className="lg:col-span-5 flex flex-col gap-6">
            {c.eyebrow && <span className="eyebrow">{c.eyebrow}</span>}
            {c.heading && (
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-primary-navy text-balance">
                {c.heading}
              </h1>
            )}
            {c.description && (
              <p className="font-body text-body-md text-text-secondary max-w-[44ch]">
                {c.description}
              </p>
            )}

            <div className="rounded-md bg-primary-navy p-1.5">
              <Mini3DShield
                title="Free & Private"
                subtitle="No Patient Records Needed"
              />
            </div>

            {c.benefitsVisible !== false && benefits.length > 0 && (
              <div className="flex flex-col gap-3">
                {benefits.map((item) => (
                  <div
                    key={item.id || item.title}
                    className="flex items-start gap-3.5 rounded-md border border-outline bg-surface-white px-4 py-3.5"
                    style={{ boxShadow: '0 4px 0 #E4ECEF, 0 8px 18px rgba(0,38,74,0.04)' }}
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-teal-tint text-teal-deep mt-0.5">
                      <DynamicIcon
                        name={item.icon}
                        className="h-4 w-4"
                        strokeWidth={2}
                      />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <h2 className="font-title text-[15px] font-semibold text-primary-navy">
                        {item.title}
                      </h2>
                      <p className="font-body text-[13.5px] text-text-secondary leading-snug">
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
            className="lg:col-span-7 bg-surface-white border border-outline border-t-[4px] border-t-primary-teal p-6 sm:p-10 rounded-md"
            style={{ boxShadow: '0 8px 0 #E4ECEF, 0 24px 48px rgba(0,38,74,0.08)' }}
          >
            {c.formTitle && (
              <h2 className="font-headline text-headline-md text-primary-navy mb-1.5">
                {c.formTitle}
              </h2>
            )}
            {c.formSubtitle && (
              <p className="font-body text-body-sm text-text-secondary mb-6">{c.formSubtitle}</p>
            )}
            <ConsultationForm />
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}
