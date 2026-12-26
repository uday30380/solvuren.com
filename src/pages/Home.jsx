import { Link } from 'react-router-dom';
import { ArrowRight, Check, Lock } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { SeoHead } from '../components/common/SeoHead';
import { BrandLogo } from '../components/common/BrandLogo';
import { Button } from '../components/common/Button';
import { Reveal } from '../components/common/Reveal';
import { DynamicIcon } from '../components/common/IconMap';
import { ConsultationCta } from '../components/sections/ConsultationCta';
import { HeroLogoShowcase3D } from '../components/visuals/HeroLogoShowcase3D';
import { BenefitStack3D } from '../components/visuals/BenefitStack3D';
import { RcmDonut3D } from '../components/visuals/RcmDonut3D';
import { Mini3DShield } from '../components/visuals/Mini3DWidgets';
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
  const highlights = Array.isArray(hero.highlights) ? hero.highlights.filter(Boolean) : [];

  return (
    <Layout>
      <SeoHead
        path="/"
        description={
          hero.description ||
          'Solvuren Healthcare Solutions handles medical billing, coding, claim follow-up, and visit notes so doctors focus on patients.'
        }
      />

      {/* 1. LOGO + COMPANY INTRO + 3D ORBITAL HERO (NO INLINE FORM) */}
      {hero.visible !== false && (
        <section
          className="relative overflow-x-clip border-b border-outline"
          style={{
            background:
              'radial-gradient(circle at 82% 28%, rgba(2,150,136,0.10), transparent 44%), radial-gradient(circle at 12% 85%, rgba(0,38,74,0.06), transparent 42%), #FFFFFF',
          }}
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left: Official Logo + Brief About Company + Dual Actions */}
            <Reveal immediate className="lg:col-span-6 flex flex-col items-start gap-5">
              <div className="rounded-md border border-outline/80 bg-white/90 px-4 py-2.5 shadow-[0_6px_18px_rgba(0,38,74,0.06)]">
                <BrandLogo variant="light" size="lg" />
              </div>

              {hero.heading && (
                <h1 className="font-display text-[34px] sm:text-[46px] leading-[1.1] tracking-[-0.025em] font-bold text-primary-navy text-balance">
                  {hero.heading}
                </h1>
              )}

              {hero.description && (
                <p className="font-body text-[17px] leading-[1.6] text-text-secondary max-w-[48ch]">
                  {hero.description}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {hero.primaryCtaLabel && (
                  <Button to={hero.primaryCtaTo || '/consultation'} variant="primary" size="lg">
                    <span>{hero.primaryCtaLabel}</span>
                    <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                  </Button>
                )}
                {hero.secondaryCtaLabel && (
                  <Button to={hero.secondaryCtaTo || '/services'} variant="secondary" size="lg">
                    <span>{hero.secondaryCtaLabel}</span>
                  </Button>
                )}
              </div>

              {highlights.length > 0 && (
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 border-t border-outline/80 w-full max-w-md">
                  {highlights.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 font-label text-label-sm text-primary-navy"
                    >
                      <Check
                        className="h-4 w-4 text-primary-teal shrink-0"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              )}
            </Reveal>

            {/* Right: Interactive 3D Solvuren Emblem Orbital Showcase */}
            <Reveal immediate delay={0.08} className="lg:col-span-6">
              <HeroLogoShowcase3D />
            </Reveal>
          </div>
        </section>
      )}

      {/* 2. WHY CHOOSE SOLVUREN — SCROLL-TRIGGERED 3D LAYER STACK */}
      {whyChoose.visible !== false && (
        <section className="overflow-x-clip bg-background-mist border-b border-outline py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal className="lg:col-span-6 order-2 lg:order-1">
              <BenefitStack3D items={whyChoose.items} />
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-5">
              {whyChoose.heading && (
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
                  {whyChoose.heading}
                </h2>
              )}

              {whyChoose.description && (
                <p className="font-body text-body-md text-text-secondary max-w-[54ch]">
                  {whyChoose.description}
                </p>
              )}

              {Array.isArray(whyChoose.items) && whyChoose.items.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
                  {whyChoose.items.map((item, idx) => (
                    <div
                      key={item.id || item.title}
                      className="rounded-md border border-outline bg-surface-white p-4 transition-transform duration-200 hover:-translate-y-1"
                      style={{ boxShadow: '0 4px 0 #E4ECEF, 0 10px 22px rgba(0,38,74,0.05)' }}
                    >
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-sm bg-teal-tint font-label text-[11px] font-bold text-teal-deep mb-2.5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <p className="font-title text-[14.5px] font-semibold leading-snug text-primary-navy">
                        {item.title}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {whyChoose.linkLabel && (
                <div className="pt-1">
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
          </div>
        </section>
      )}

      {/* 3. CORE SERVICES — INTERACTIVE 3D PIE / DONUT + MINIMAL 3x2 GRID */}
      {servicesSection.visible !== false && serviceItems.length > 0 && (
        <section className="overflow-x-clip bg-surface-white border-b border-outline py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col gap-12">
            <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="flex flex-col gap-1.5">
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

            {/* Interactive 3D Extruded Donut Chart */}
            <RcmDonut3D services={serviceItems} />

            {/* Clean Minimal 3x2 Service Links (Zero text clutter) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
              {serviceItems.map((service, idx) => (
                <Link
                  key={service.id || service.slug}
                  to={service.path || `/services/${service.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-md border border-outline bg-surface-white px-5 py-4 transition-all duration-200 hover:-translate-y-1 hover:border-primary-teal"
                  style={{ boxShadow: '0 4px 0 #EDF1F3, 0 8px 18px rgba(0,38,74,0.04)' }}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-navy-tint text-primary-navy group-hover:bg-primary-navy group-hover:text-teal-bright transition-colors">
                      <DynamicIcon name={service.icon} className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-label text-[10.5px] uppercase tracking-[0.09em] text-teal-deep">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-headline text-[16px] font-semibold text-primary-navy truncate group-hover:text-teal-deep transition-colors">
                        {service.shortTitle || service.title}
                      </h3>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-text-secondary shrink-0 transition-transform group-hover:translate-x-1 group-hover:text-primary-teal"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. WHO WE SERVE — COMPACT ELEVATED SPECIALTY TILES */}
      {specialtiesSection.visible !== false &&
        Array.isArray(specialtiesSection.items) &&
        specialtiesSection.items.length > 0 && (
          <section className="bg-background-mist border-b border-outline py-14 lg:py-20">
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
                    className="group flex items-center gap-3.5 rounded-md border border-outline bg-surface-white px-5 py-4 transition-all duration-200 hover:-translate-y-1 hover:border-primary-teal"
                    style={{ boxShadow: '0 4px 0 #E4ECEF, 0 10px 20px rgba(0,38,74,0.05)' }}
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-teal-tint text-teal-deep group-hover:bg-primary-teal group-hover:text-white transition-colors">
                      <DynamicIcon
                        name={spec.icon || 'Stethoscope'}
                        className="h-4 w-4"
                        strokeWidth={2}
                      />
                    </span>
                    <span className="font-title text-[15px] font-semibold text-primary-navy group-hover:text-teal-deep transition-colors">
                      {spec.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

      {/* 5. PRIVACY & SAFETY — DEEP NAVY 3D SHIELD BAND */}
      {security.visible !== false && (
        <section className="relative overflow-x-clip bg-primary-navy text-on-primary-navy py-14 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              background:
                'radial-gradient(circle at 18% 50%, rgba(22,189,168,0.32), transparent 46%)',
            }}
          />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-4">
              <Mini3DShield
                title={security.heading || 'Private & Safe'}
                subtitle="Controlled Daily Access"
              />
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-8 flex flex-col gap-6">
              {security.description && (
                <p className="font-body text-body-lg text-navy-soft max-w-2xl">
                  {security.description}
                </p>
              )}

              {Array.isArray(security.items) && security.items.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {security.items.map((item) => (
                    <div
                      key={item.id || item.title}
                      className="rounded-md border border-white/15 bg-white/10 backdrop-blur-sm p-5 flex flex-col gap-2"
                    >
                      <DynamicIcon
                        name={item.icon || 'Lock'}
                        className="h-5 w-5 text-teal-bright"
                        strokeWidth={2}
                      />
                      <h3 className="font-title text-[15px] font-semibold text-white">
                        {item.title}
                      </h3>
                      {item.description && (
                        <p className="font-body text-[13px] text-navy-soft leading-snug">
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 text-[13px] text-navy-soft/90">
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-teal-bright" aria-hidden="true" />
                  Do not submit patient medical records via website forms.
                </span>
                <Link
                  to="/privacy-policy"
                  className="font-label text-teal-bright underline hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* 6. CLEAN FINAL CTA BAND */}
      {cta.visible !== false && (
        <ConsultationCta
          variant="light"
          title={cta.title}
          description={cta.description}
          primaryLabel={cta.primaryLabel}
          primaryTo={cta.primaryTo || '/consultation'}
          secondaryLabel={cta.secondaryLabel}
          secondaryTo={cta.secondaryTo}
        />
      )}
    </Layout>
  );
}
