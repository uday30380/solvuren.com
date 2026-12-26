import { Clock, Mail, Map, MapPin, Phone } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { SeoHead } from '../components/common/SeoHead';
import { Reveal } from '../components/common/Reveal';
import { ContactForm } from '../components/forms/ContactForm';
import { ConsultationCta } from '../components/sections/ConsultationCta';
import { useSiteContent } from '../context/SiteContentContext';

export default function Contact() {
  const { content } = useSiteContent();
  const c = content.contact || {};
  const settings = content.settings || {};

  const details = [
    { label: 'Company Email', value: settings.email, Icon: Mail },
    { label: 'Phone Number', value: settings.phone, Icon: Phone },
    {
      label: 'Business Address',
      value: settings.addressDetailed || settings.address,
      Icon: MapPin,
    },
    {
      label: 'Business Hours',
      value: settings.hoursDetailed || settings.hours,
      Icon: Clock,
    },
  ].filter((d) => Boolean(d.value?.trim()));

  const hasLeftColumn =
    (c.channelsVisible !== false && details.length > 0) || c.mapVisible !== false;

  return (
    <Layout>
      <SeoHead
        title="Contact Us"
        path="/contact"
        description={c.heroDescription || 'Contact Solvuren Healthcare Solutions.'}
      />

      {c.heroVisible !== false && (
        <section className="bg-surface-white border-b border-outline py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal immediate className="flex flex-col gap-5 max-w-3xl">
              {c.heroEyebrow && <span className="eyebrow">{c.heroEyebrow}</span>}
              {c.heroHeading && (
                <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-primary-navy text-balance">
                  {c.heroHeading}
                </h1>
              )}
              {c.heroDescription && (
                <p className="font-body text-body-lg text-text-secondary text-pretty">
                  {c.heroDescription}
                </p>
              )}
            </Reveal>
          </div>
        </section>
      )}

      <section className="bg-background-mist py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {hasLeftColumn && (
            <Reveal className="lg:col-span-5 flex flex-col gap-8">
              {c.channelsVisible !== false && details.length > 0 && (
                <div>
                  {c.channelsHeading && (
                    <h2 className="font-headline text-headline-md text-primary-navy mb-5">
                      {c.channelsHeading}
                    </h2>
                  )}
                  <div className="border-t border-outline">
                    {details.map(({ label, value, Icon }) => (
                      <div
                        key={label}
                        className="flex items-start gap-4 border-b border-outline py-5"
                      >
                        <Icon
                          className="h-5 w-5 text-primary-teal shrink-0 mt-0.5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <div className="flex flex-col gap-0.5">
                          <span className="font-label text-label-sm uppercase tracking-[0.08em] text-text-secondary">
                            {label}
                          </span>
                          <span className="font-body text-body-md text-primary-navy break-words">
                            {value}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {c.mapVisible !== false && (
                c.mapEmbedUrl ? (
                  <div className="border border-outline bg-surface-white rounded-sm overflow-hidden aspect-[16/10]">
                    <iframe
                      title={c.mapTitle || 'Office location map'}
                      src={c.mapEmbedUrl}
                      className="h-full w-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                ) : (
                  <div className="border border-outline bg-surface-white rounded-sm p-8 flex flex-col items-center justify-center text-center gap-3 min-h-[200px]">
                    <Map
                      className="h-7 w-7 text-primary-teal"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    {c.mapTitle && (
                      <h3 className="font-title text-title-md font-semibold text-primary-navy">
                        {c.mapTitle}
                      </h3>
                    )}
                    {c.mapDescription && (
                      <p className="font-body text-body-sm text-text-secondary max-w-xs">
                        {c.mapDescription}
                      </p>
                    )}
                  </div>
                )
              )}
            </Reveal>
          )}

          <Reveal
            delay={0.06}
            className={`${
              hasLeftColumn ? 'lg:col-span-7' : 'lg:col-span-8 lg:col-start-3'
            } bg-surface-white border border-outline border-t-[3px] border-t-primary-navy rounded-sm p-6 sm:p-10`}
          >
            {c.formTitle && (
              <h2 className="font-headline text-headline-md text-primary-navy mb-2">
                {c.formTitle}
              </h2>
            )}
            {c.formSubtitle && (
              <p className="font-body text-body-sm text-text-secondary mb-7">{c.formSubtitle}</p>
            )}
            <ContactForm />
          </Reveal>
        </div>
      </section>

      {c.ctaVisible !== false && (
        <ConsultationCta
          variant="dark"
          title={c.ctaTitle}
          description={c.ctaDescription}
          primaryLabel={c.ctaPrimaryLabel}
          primaryTo={c.ctaPrimaryTo || '/consultation'}
        />
      )}
    </Layout>
  );
}
