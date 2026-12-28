import { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  Map,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { SeoHead } from '../components/common/SeoHead';
import { Reveal } from '../components/common/Reveal';
import { ContactForm } from '../components/forms/ContactForm';
import { ConsultationCta } from '../components/sections/ConsultationCta';
import { Mini3DShield } from '../components/visuals/Mini3DWidgets';
import { useSiteContent } from '../context/SiteContentContext';
import { COMPANY_INFO } from '../data/company';
import { isSafeMapEmbedUrl } from '../utils/validation';

function renderDetailValue(type, value, mapsSearchUrl) {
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
  if (!isPlaceholder && type === 'address' && mapsSearchUrl) {
    return (
      <a
        href={mapsSearchUrl}
        target="_blank"
        rel="noopener noreferrer"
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
  const [copied, setCopied] = useState(false);

  const addressText = (settings.addressDetailed || settings.address || COMPANY_INFO.address).trim();
  const hasRealAddress = Boolean(addressText && !addressText.includes('['));
  const encodedAddress = encodeURIComponent(addressText);
  const mapsSearchUrl = hasRealAddress
    ? `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`
    : '';
  const directionsUrl = hasRealAddress
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`
    : '';

  const embedCandidate = isSafeMapEmbedUrl(c.mapEmbedUrl)
    ? c.mapEmbedUrl
    : hasRealAddress
    ? `https://maps.google.com/maps?q=${encodedAddress}&t=&z=15&ie=UTF8&iwloc=&output=embed`
    : '';

  const details = [
    { type: 'email', label: 'HR & General Email', value: settings.email, Icon: Mail },
    { type: 'email', label: 'Direct Contact Email', value: settings.secondaryEmail, Icon: Mail },
    { type: 'phone', label: 'Phone Number', value: settings.phone, Icon: Phone },
    {
      type: 'address',
      label: 'Office Address',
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

  const hasLeftColumn = c.channelsVisible !== false && details.length > 0;

  const handleCopyAddress = async () => {
    if (!hasRealAddress) return;
    try {
      await navigator.clipboard.writeText(addressText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API may be blocked in restricted contexts.
    }
  };

  return (
    <Layout>
      <SeoHead
        title="Contact Us"
        path="/contact"
        description={
          c.heroDescription ||
          'Contact Solvuren Healthcare Solutions at 2613 Violet Way, Columbus, IN 47201 or call +1 (812) 223-7047.'
        }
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

      {/* 1. CONTACT DETAILS + MESSAGE FORM */}
      <section className="bg-background-mist py-14 lg:py-20 border-b border-outline">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {hasLeftColumn && (
            <Reveal className="lg:col-span-5 flex flex-col gap-5">
              <div className="flex flex-col gap-3">
                {c.channelsHeading && (
                  <h2 className="font-headline text-headline-md text-primary-navy mb-1">
                    {c.channelsHeading}
                  </h2>
                )}
                {details.map(({ type, label, value, Icon }) => (
                  <div
                    key={label}
                    className="flex items-start gap-3.5 rounded-md border border-outline bg-surface-white px-5 py-4 transition-all duration-200 hover:border-primary-teal shadow-[0_8px_20px_rgba(0,38,74,0.04)]"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-teal-tint text-teal-deep mt-0.5">
                      <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="font-label text-[11px] uppercase tracking-[0.08em] text-text-secondary">
                        {label}
                      </span>
                      {renderDetailValue(type, value, mapsSearchUrl)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-md bg-primary-navy p-1.5 mt-1">
                <Mini3DShield
                  title="Private Support"
                  subtitle="No Patient Records Needed"
                />
              </div>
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

      {/* 2. PROFESSIONAL FULL-WIDTH OFFICE LOCATION & GOOGLE MAPS BAND */}
      {c.mapVisible !== false && (
        <section
          className="overflow-x-clip bg-surface-white py-14 lg:py-20 border-b border-outline"
          style={{
            background:
              'radial-gradient(circle at 14% 24%, rgba(2,150,136,0.07), transparent 44%), #FFFFFF',
          }}
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col gap-8">
            <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="eyebrow">Visit Our Office</span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
                  {c.mapTitle || 'Columbus, Indiana Office'}
                </h2>
              </div>
              {hasRealAddress && (
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start sm:self-end inline-flex items-center gap-2 rounded-sm bg-primary-navy px-5 py-2.5 font-label text-label-md text-white hover:bg-teal-deep transition-colors"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>Get Directions</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                </a>
              )}
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left Executive Location Info Card */}
              <Reveal className="lg:col-span-4 rounded-md border border-primary-navy bg-gradient-to-br from-primary-navy to-[#0B3E6D] text-white p-7 sm:p-8 flex flex-col justify-between gap-8 shadow-[0_20px_42px_rgba(0,38,74,0.16)]">
                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-primary-teal/25 border border-teal-bright/30 text-teal-bright">
                      <MapPin className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center rounded-full border border-teal-bright/35 bg-white/10 px-3 py-1 font-label text-[11px] font-semibold uppercase tracking-[0.08em] text-teal-bright">
                      United States
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="font-label text-[11px] uppercase tracking-[0.12em] text-navy-soft/90">
                      Address
                    </span>
                    <address className="not-italic font-display text-[22px] leading-snug font-bold text-white">
                      {hasRealAddress ? (
                        addressText.split(',').length >= 2 ? (
                          <>
                            <span className="block">{addressText.split(',')[0].trim()}</span>
                            <span className="block text-teal-bright">
                              {addressText.split(',').slice(1).join(',').trim()}
                            </span>
                          </>
                        ) : (
                          addressText
                        )
                      ) : (
                        'Office Location'
                      )}
                    </address>
                  </div>

                  <div className="flex flex-col gap-2.5 pt-4 border-t border-white/15 font-body text-body-sm text-navy-soft">
                    {settings.phone && !settings.phone.includes('[') && (
                      <a
                        href={`tel:${settings.phone.replace(/[^+\d]/g, '')}`}
                        className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                      >
                        <Phone className="h-4 w-4 text-teal-bright shrink-0" aria-hidden="true" />
                        <span>{settings.phone}</span>
                      </a>
                    )}
                    {settings.email && !settings.email.includes('[') && (
                      <a
                        href={`mailto:${settings.email.trim()}`}
                        className="inline-flex items-center gap-2.5 hover:text-white transition-colors break-all"
                      >
                        <Mail className="h-4 w-4 text-teal-bright shrink-0" aria-hidden="true" />
                        <span>{settings.email}</span>
                      </a>
                    )}
                    {settings.secondaryEmail && !settings.secondaryEmail.includes('[') && (
                      <a
                        href={`mailto:${settings.secondaryEmail.trim()}`}
                        className="inline-flex items-center gap-2.5 hover:text-white transition-colors break-all"
                      >
                        <Mail className="h-4 w-4 text-teal-bright shrink-0" aria-hidden="true" />
                        <span>{settings.secondaryEmail}</span>
                      </a>
                    )}
                  </div>
                </div>

                {hasRealAddress && (
                  <div className="flex flex-col gap-2.5">
                    <a
                      href={mapsSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-sm bg-primary-teal px-4 py-2.5 font-label text-label-md text-white hover:bg-teal-deep transition-colors"
                    >
                      <Map className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/25 bg-white/10 px-4 py-2.5 font-label text-label-md text-white hover:bg-white/20 transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-teal-bright" aria-hidden="true" />
                          <span>Address Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Address</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </Reveal>

              {/* Right Interactive Google Map */}
              <Reveal delay={0.06} className="lg:col-span-8">
                {embedCandidate ? (
                  <div className="h-full min-h-[340px] sm:min-h-[420px] w-full overflow-hidden rounded-md border border-outline bg-background-mist shadow-[0_18px_40px_rgba(0,38,74,0.08)] flex flex-col">
                    <div className="flex items-center justify-between gap-3 border-b border-outline bg-background-mist px-4 py-2.5">
                      <span className="inline-flex items-center gap-2 font-label text-[12px] font-semibold text-primary-navy">
                        <span className="h-2 w-2 rounded-full bg-primary-teal" aria-hidden="true" />
                        Interactive Google Map
                      </span>
                      <span className="font-body text-[12px] text-text-secondary truncate">
                        {addressText}
                      </span>
                    </div>
                    <iframe
                      title={c.mapTitle || 'Solvuren Healthcare Solutions office map'}
                      src={embedCandidate}
                      className="w-full flex-1 min-h-[300px] sm:min-h-[380px] border-0"
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                ) : (
                  <div className="h-full min-h-[300px] border border-outline bg-background-mist rounded-md p-8 flex flex-col items-center justify-center text-center gap-3">
                    <Map className="h-8 w-8 text-primary-teal" strokeWidth={1.6} aria-hidden="true" />
                    <h3 className="font-title text-title-md font-semibold text-primary-navy">
                      {c.mapTitle || 'Office Map'}
                    </h3>
                    <p className="font-body text-body-sm text-text-secondary max-w-sm">
                      {c.mapDescription || 'Add your office address in Admin -> Site Settings.'}
                    </p>
                  </div>
                )}
              </Reveal>
            </div>
          </div>
        </section>
      )}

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
