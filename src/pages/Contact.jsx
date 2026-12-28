import { Clock, Mail, Map, MapPin, Phone } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { SeoHead } from '../components/common/SeoHead';
import { Reveal } from '../components/common/Reveal';
import { ContactForm } from '../components/forms/ContactForm';
import { ConsultationCta } from '../components/sections/ConsultationCta';
import { Mini3DShield } from '../components/visuals/Mini3DWidgets';
import { useSiteContent } from '../context/SiteContentContext';
import { isSafeMapEmbedUrl } from '../utils/validation';

function renderDetailValue(type, value) {
  if (!value) return null;
  const isPlaceholder = value.includes('[');
  if (!isPlaceholder && type === 'email') {
    return (
      <a
        href={`mailto:${value.trim()}`}
        className="font-body text-body-md text-primary-navy hover:text-teal-deep transition-colors break-words"
      >
        {value}
      </a>
    );
  }
  if (!isPlaceholder && type === 'phone') {
    const cleanPhone = value.replace(/[^+\d]/g, '');
    return (
      <a
        href={`tel:${cleanPhone}`}
        className="font-body text-body-md text-primary-navy hover:text-teal-deep transition-colors break-words"
      >
        {value}
      </a>
    );
  }
  return (
    <span className="font-body text-body-md text-primary-navy break-words">
      {value}
    </span>
  );
}

export default function Contact() {
  const { content } = useSiteContent();
  const c = content.contact || {};
  const settings = content.settings || {};

  const details = [
    { type: 'email', label: 'HR & General Email', value: settings.email, Icon: Mail },
    { type: 'email', label: 'Direct Contact Email', value: settings.secondaryEmail, Icon: Mail },
    { type: 'phone', label: 'Phone Number', value: settings.phone, Icon: Phone },
    {
      type: 'address',
      label: 'Business Address',
      value: settings.addressDetailed || settings.address,
      Icon: MapPin,
    },
    {
      type: 'hours',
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
        <section
          className="border-b border-outline py-12 lg:py-16"
          style={{
            background:
              'radial-gradient(circle at 80% 30%, rgba(2,150,136,0.08), transparent 46%), #FFFFFF',
          }}
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal immediate className="flex flex-col gap-3 max-w-2xl">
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

      <section className="bg-background-mist py-14 lg:py-20 border-b border-outline">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {hasLeftColumn && (
            <Reveal className="lg:col-span-5 flex flex-col gap-5">
              {c.channelsVisible !== false && details.length > 0 && (
                <div className="flex flex-col gap-3">
                  {c.channelsHeading && (
                    <h2 className="font-headline text-headline-md text-primary-navy mb-1">
                      {c.channelsHeading}
                    </h2>
                  )}
                  {details.map(({ type, label, value, Icon }) => (
                    <div
                      key={label}
                      className="flex items-start gap-3.5 rounded-md border border-outline bg-surface-white px-5 py-4"
                      style={{ boxShadow: '0 4px 0 #E4ECEF, 0 8px 18px rgba(0,38,74,0.04)' }}
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-teal-tint text-teal-deep mt-0.5">
                        <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      </span>
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span className="font-label text-[11px] uppercase tracking-[0.08em] text-text-secondary">
                          {label}
                        </span>
                        {renderDetailValue(type, value)}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {c.mapVisible !== false ? (
                isSafeMapEmbedUrl(c.mapEmbedUrl) ? (
                  <div
                    className="border border-outline bg-surface-white rounded-md overflow-hidden aspect-[16/10]"
                    style={{ boxShadow: '0 6px 0 #E4ECEF, 0 16px 32px rgba(0,38,74,0.06)' }}
                  >
                    <iframe
                      title={c.mapTitle || 'Office location map'}
                      src={c.mapEmbedUrl}
                      className="h-full w-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                ) : (
                  <div className="border border-outline bg-surface-white rounded-md p-7 flex flex-col items-center justify-center text-center gap-2.5 min-h-[180px]">
                    <Map className="h-7 w-7 text-primary-teal" strokeWidth={1.6} aria-hidden="true" />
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
              ) : (
                <div className="rounded-md bg-primary-navy p-1.5 mt-1">
                  <Mini3DShield
                    title="Private Support"
                    subtitle="No Patient Records Needed"
                  />
                </div>
              )}
            </Reveal>
          )}

          <Reveal
            delay={0.06}
            className={`${
              hasLeftColumn ? 'lg:col-span-7' : 'lg:col-span-8 lg:col-start-3'
            } bg-surface-white border border-outline border-t-[4px] border-t-primary-teal rounded-md p-6 sm:p-10 shadow-[0_18px_42px_rgba(0,38,74,0.06)]`}
          >
            {c.formTitle && (
              <h2 className="font-headline text-headline-md text-primary-navy mb-1.5">
                {c.formTitle}
              </h2>
            )}
            {c.formSubtitle && (
              <p className="font-body text-body-sm text-text-secondary mb-6">{c.formSubtitle}</p>
            )}
            <ContactForm />
          </Reveal>
        </div>
      </section>

      {c.ctaVisible !== false && (
        <ConsultationCta
          variant="light"
          title={c.ctaTitle}
          description={c.ctaDescription}
          primaryLabel={c.ctaPrimaryLabel}
          primaryTo={c.ctaPrimaryTo || '/consultation'}
        />
      )}
    </Layout>
  );
}
