import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { SeoHead } from '../components/common/SeoHead';
import { Button } from '../components/common/Button';
import { Reveal } from '../components/common/Reveal';
import { DynamicIcon } from '../components/common/IconMap';
import { ConsultationForm } from '../components/forms/ConsultationForm';
import { ConsultationCta } from '../components/sections/ConsultationCta';
import { useSiteContent } from '../context/SiteContentContext';

export default function Home() {
  const { content } = useSiteContent();
  const { home, services } = content;
  const serviceItems = Array.isArray(services.items) ? services.items : [];

  const hero = home.hero || {};
  const whyChoose = home.whyChoose || {};
  const servicesSection = home.servicesSection || {};
  const specialtiesSection = home.specialtiesSection || {};
  const security = home.security || {};
  const cta = home.cta || {};

  return (
    <Layout>
      <SeoHead
        path="/"
        description={
          hero.description ||
          'Focus on patient care, not on paperwork. Simple medical billing, coding, claim follow-up, and visit notes.'
        }
      />

      {/* 1. CLEAN HERO + INLINE FREE CONSULTATION (Reference Concept) */}
      {hero.visible !== false && (
        <section className="bg-surface-white border-b border-outline">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Clear headline + simple intro + photo */}
            <Reveal immediate className="lg:col-span-6 flex flex-col gap-5">
              {hero.heading && (
                <h1 className="font-display text-[34px] sm:text-[44px] leading-[1.14] tracking-[-0.025em] font-bold text-primary-navy text-balance">
                  {hero.heading}
                </h1>
              )}

              {hero.description && (
                <p className="font-body text-[17px] leading-[1.65] text-text-secondary max-w-[52ch]">
                  {hero.description}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {hero.secondaryCtaLabel && (
                  <Button to={hero.secondaryCtaTo || '/services'} variant="secondary" size="md">
                    <span>{hero.secondaryCtaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                )}
              </div>

              {hero.image && (
                <div className="mt-3 overflow-hidden rounded-sm border border-outline bg-background-mist">
                  <img
                    src={hero.image}
                    alt={hero.imageAlt || 'Solvuren Healthcare Solutions'}
                    className="w-full h-56 sm:h-72 object-cover"
                    width="640"
                    height="288"
                  />
                </div>
              )}
            </Reveal>

            {/* Right: Simple Free Consultation Card */}
            <Reveal
              immediate
              delay={0.06}
              className="lg:col-span-6 bg-background-mist border border-outline border-t-[3px] border-t-primary-teal rounded-sm p-6 sm:p-8"
            >
              <h2 className="font-headline text-headline-md text-primary-navy mb-1">
                Free Consultation
              </h2>
              <p className="font-body text-body-sm text-text-secondary mb-5">
                Tell us about your clinic. Please do not enter patient medical records.
              </p>
              <ConsultationForm compact />
            </Reveal>
          </div>
        </section>
      )}

      {/* 2. WHY CHOOSE SOLVUREN (Clean & Short) */}
      {whyChoose.visible !== false && (
        <section className="bg-background-mist border-b border-outline py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <Reveal className="lg:col-span-7 flex flex-col gap-4">
              {whyChoose.heading && (
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
                  {whyChoose.heading}
                </h2>
              )}
              {whyChoose.description && (
                <p className="font-body text-body-md text-text-secondary leading-relaxed max-w-[60ch]">
                  {whyChoose.description}
                </p>
              )}
              {whyChoose.linkLabel && (
                <div className="pt-2">
                  <Link
                    to={whyChoose.linkTo || '/about'}
                    className="inline-flex items-center gap-2 font-label text-label-md text-teal-deep hover:text-primary-navy transition-colors group"
                  >
                    <span>{whyChoose.linkLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              )}
            </Reveal>

            {Array.isArray(whyChoose.items) && whyChoose.items.length > 0 && (
              <Reveal delay={0.05} className="lg:col-span-5 flex flex-col gap-3.5 lg:pt-2">
                {whyChoose.items.map((item) => (
                  <div
                    key={item.id || item.title}
                    className="flex items-start gap-3 rounded-sm border border-outline bg-surface-white px-5 py-4"
                  >
                    <Check
                      className="h-5 w-5 text-primary-teal shrink-0 mt-0.5"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                    <span className="font-body text-body-md text-primary-navy font-medium">
                      {item.title}
                    </span>
                  </div>
                ))}
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* 3. CORE SERVICES (Clean 6-Card Grid — Easy to Scan) */}
      {servicesSection.visible !== false && serviceItems.length > 0 && (
        <section className="bg-surface-white border-b border-outline py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="flex flex-col gap-2">
                {servicesSection.heading && (
                  <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
                    {servicesSection.heading}
                  </h2>
                )}
                {servicesSection.description && (
                  <p className="font-body text-body-md text-text-secondary">
                    {servicesSection.description}
                  </p>
                )}
              </div>
              {servicesSection.linkLabel && (
                <Link
                  to={servicesSection.linkTo || '/services'}
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-teal-deep hover:text-primary-navy shrink-0 group"
                >
                  <span>{servicesSection.linkLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              )}
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {serviceItems.map((service) => (
                <article
                  key={service.id || service.slug}
                  className="group flex h-full flex-col justify-between gap-5 rounded-sm border border-outline bg-surface-white p-6 hover:border-primary-teal transition-colors duration-state-change"
                >
                  <div className="flex flex-col gap-3">
                    <DynamicIcon
                      name={service.icon}
                      className="h-5 w-5 text-primary-teal"
                      strokeWidth={1.8}
                    />
                    <h3 className="font-headline text-title-lg text-primary-navy">
                      {service.title}
                    </h3>
                    <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                      {service.cardDescription}
                    </p>
                    {Array.isArray(service.bulletHighlights) &&
                      service.bulletHighlights.length > 0 && (
                        <ul className="pt-1 flex flex-col gap-1.5 font-body text-body-sm text-text-primary">
                          {service.bulletHighlights.slice(0, 3).map((b) => (
                            <li key={b} className="flex items-start gap-2">
                              <Check
                                className="h-4 w-4 text-primary-teal shrink-0 mt-0.5"
                                strokeWidth={2.2}
                                aria-hidden="true"
                              />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                  </div>

                  <Link
                    to={service.path || `/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 pt-3 border-t border-outline font-label text-label-md text-primary-navy group-hover:text-teal-deep transition-colors"
                  >
                    <span>Read More</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. SIMPLE MID-PAGE CALL TO ACTION */}
      {cta.visible !== false && (
        <ConsultationCta
          variant="dark"
          title={cta.title}
          description={cta.description}
          primaryLabel={cta.primaryLabel}
          primaryTo={cta.primaryTo || '/consultation'}
          secondaryLabel={cta.secondaryLabel}
          secondaryTo={cta.secondaryTo}
        />
      )}

      {/* 5. WHO WE SERVE (Neat 6-Group Grid) */}
      {specialtiesSection.visible !== false &&
        Array.isArray(specialtiesSection.items) &&
        specialtiesSection.items.length > 0 && (
          <section className="bg-background-mist py-14 lg:py-20">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
                  {specialtiesSection.heading}
                </h2>
                {specialtiesSection.linkLabel && (
                  <Link
                    to={specialtiesSection.linkTo || '/who-we-serve'}
                    className="inline-flex items-center gap-1.5 font-label text-label-md text-teal-deep hover:text-primary-navy shrink-0 group"
                  >
                    <span>{specialtiesSection.linkLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                )}
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {specialtiesSection.items.map((spec) => (
                  <Link
                    key={spec.id || spec.label}
                    to="/who-we-serve"
                    className="flex items-center gap-3 rounded-sm border border-outline bg-surface-white px-5 py-4 hover:border-primary-teal transition-colors"
                  >
                    <Check
                      className="h-4 w-4 text-primary-teal shrink-0"
                      strokeWidth={2.4}
                      aria-hidden="true"
                    />
                    <span className="font-title text-title-md font-medium text-primary-navy">
                      {spec.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

      {/* 6. SHORT PRIVACY & SAFETY LINE */}
      {security.visible !== false && security.description && (
        <section className="bg-surface-white border-t border-outline py-8">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-body text-body-sm text-text-secondary max-w-3xl">
              <strong className="text-primary-navy">{security.heading || 'Safe & Private'}:</strong>{' '}
              {security.description}
            </p>
            <Link
              to="/privacy-policy"
              className="font-label text-label-sm text-teal-deep hover:text-primary-navy shrink-0 underline"
            >
              Privacy Policy
            </Link>
          </div>
        </section>
      )}
    </Layout>
  );
}
