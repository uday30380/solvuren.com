import { Link } from 'react-router-dom';
import { ArrowRight, Check, Lock, Minus } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { SeoHead } from '../components/common/SeoHead';
import { Button } from '../components/common/Button';
import { Reveal } from '../components/common/Reveal';
import { DynamicIcon } from '../components/common/IconMap';
import { ConsultationCta } from '../components/sections/ConsultationCta';
import { HeroLogoShowcase3D } from '../components/visuals/HeroLogoShowcase3D';
import { BenefitStack3D } from '../components/visuals/BenefitStack3D';
import { RcmDonut3D } from '../components/visuals/RcmDonut3D';
import { CycleFlow3D } from '../components/visuals/CycleFlow3D';
import { Mini3DShield } from '../components/visuals/Mini3DWidgets';
import { useSiteContent } from '../context/SiteContentContext';

const BEFORE_POINTS = [
  'Hours lost chasing unpaid claims',
  'Frequent coding mistakes and rejections',
  'Late evenings catching up on visit notes',
];

const AFTER_POINTS = [
  'Daily follow-up on every pending bill',
  'Clean claims checked before sending',
  'Doctors focus fully on patient care',
];

export default function Home() {
  const { content } = useSiteContent();
  const { home, services } = content;
  const serviceItems = Array.isArray(services.items) ? services.items : [];

  const hero = home.hero || {};
  const whyChoose = home.whyChoose || {};
  const staffing = home.staffing || {};
  const staffingItems = Array.isArray(staffing.items) ? staffing.items : [];
  const staffingSpecialties = Array.isArray(staffing.specialties) ? staffing.specialties.filter(Boolean) : [];
  const servicesSection = home.servicesSection || {};
  const process = home.process || {};
  const processSteps = Array.isArray(process.steps) ? process.steps : [];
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

      {/* 1. CLEAN LOGO + COMPANY INTRO + 3D ORBITAL HERO (NO INLINE FORM) */}
      {hero.visible !== false && (
        <section
          className="relative overflow-x-clip border-b border-outline"
          style={{
            background:
              'radial-gradient(circle at 82% 28%, rgba(2,150,136,0.10), transparent 44%), radial-gradient(circle at 12% 85%, rgba(0,38,74,0.06), transparent 42%), #FFFFFF',
          }}
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left: Clean Headline + Brief About Company + Dual Actions */}
            <Reveal immediate className="lg:col-span-6 flex flex-col items-start gap-5">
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
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 border-t border-outline/80 w-full max-w-md">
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

      {/* 2. WHY CHOOSE SOLVUREN — SHUFFLING 3D CARD DECK */}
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
                      className="rounded-md border border-outline bg-surface-white p-4 transition-transform duration-200 hover:-translate-y-1 shadow-[0_10px_24px_rgba(0,38,74,0.05)]"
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

      {/* 3. CERTIFIED MEDICAL CODING STAFFING & CONSULTING SERVICES */}
      {staffing.visible !== false && (
        <section className="relative overflow-x-clip bg-primary-navy text-on-primary-navy border-b border-white/10 py-14 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              background:
                'radial-gradient(circle at 86% 18%, rgba(22,189,168,0.34), transparent 44%), radial-gradient(circle at 10% 88%, rgba(2,150,136,0.22), transparent 46%)',
            }}
          />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 flex flex-col gap-10">
            <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="flex flex-col gap-3 max-w-3xl">
                {staffing.eyebrow && (
                  <span className="font-label text-[11.5px] font-semibold uppercase tracking-[0.14em] text-teal-bright">
                    {staffing.eyebrow}
                  </span>
                )}
                {staffing.heading && (
                  <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-white text-balance">
                    {staffing.heading}
                  </h2>
                )}
                {staffing.description && (
                  <p className="font-body text-body-md sm:text-body-lg text-navy-soft leading-relaxed">
                    {staffing.description}
                  </p>
                )}
              </div>

              {staffing.ctaLabel && (
                <Button
                  to={staffing.ctaTo || '/consultation'}
                  variant="tealOnDark"
                  size="lg"
                  className="self-start lg:self-end shrink-0"
                >
                  <span>{staffing.ctaLabel}</span>
                  <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                </Button>
              )}
            </Reveal>

            {staffingItems.length > 0 && (
              <div className="flex flex-col gap-4">
                <span className="font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-bright/90">
                  Key Benefits
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {staffingItems.map((item, idx) => (
                    <Reveal
                      key={item.id || item.title}
                      delay={idx * 0.04}
                      className="rounded-md border border-white/15 bg-white/10 backdrop-blur-md p-6 flex flex-col gap-3 transition-all duration-200 hover:-translate-y-1 hover:border-teal-bright/60"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-primary-teal/25 border border-teal-bright/30 text-teal-bright">
                          <DynamicIcon name={item.icon || 'BadgeCheck'} className="h-5 w-5" strokeWidth={2} />
                        </span>
                        <span className="font-label text-[11px] tabular-nums text-navy-soft/80">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="font-headline text-[17.5px] font-semibold text-white">
                        {item.title}
                      </h3>
                      {item.description && (
                        <p className="font-body text-body-sm text-navy-soft leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </Reveal>
                  ))}
                </div>
              </div>
            )}

            {staffingSpecialties.length > 0 && (
              <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-white/10">
                <span className="font-label text-[11px] uppercase tracking-[0.1em] text-navy-soft mr-1">
                  Coding Specialties:
                </span>
                {staffingSpecialties.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full border border-teal-bright/35 bg-white/10 px-3.5 py-1 font-label text-[12px] font-semibold text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 4. CORE SERVICES — INTERACTIVE 3D PIE / DONUT (NO DUPLICATE LINK GRID) */}
      {servicesSection.visible !== false && serviceItems.length > 0 && (
        <section className="overflow-x-clip bg-surface-white border-b border-outline py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col gap-10">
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

            <RcmDonut3D services={serviceItems} />
          </div>
        </section>
      )}

      {/* 4. SIMPLE 4-STEP 3D PROCESS PIPELINE */}
      {process.visible !== false && processSteps.length > 0 && (
        <section className="overflow-x-clip bg-background-mist border-b border-outline py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col gap-10">
            <Reveal className="flex flex-col gap-2 max-w-xl">
              {process.eyebrow && <span className="eyebrow">{process.eyebrow}</span>}
              {process.heading && (
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
                  {process.heading}
                </h2>
              )}
            </Reveal>
            <CycleFlow3D steps={processSteps} />
          </div>
        </section>
      )}

      {/* 5. BEFORE vs. WITH SOLVUREN COMPARISON */}
      <section className="bg-surface-white border-b border-outline py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col gap-8">
          <Reveal className="flex flex-col gap-1.5 max-w-xl">
            <span className="eyebrow">A Simpler Day</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
              Less stress for your clinic team.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal className="rounded-md border border-outline bg-background-mist/70 p-6 sm:p-8 flex flex-col gap-4">
              <span className="font-label text-[11px] uppercase tracking-[0.12em] text-text-secondary">
                Without Dedicated Billing Support
              </span>
              <ul className="flex flex-col gap-3">
                {BEFORE_POINTS.map((line) => (
                  <li key={line} className="flex items-start gap-3 font-body text-body-md text-text-secondary">
                    <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-outline/70 text-text-secondary">
                      <Minus className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal
              delay={0.06}
              className="rounded-md border border-primary-navy bg-gradient-to-br from-primary-navy to-[#0B3E6D] text-white p-6 sm:p-8 flex flex-col gap-4 shadow-[0_18px_38px_rgba(0,38,74,0.16)]"
            >
              <span className="font-label text-[11px] uppercase tracking-[0.12em] text-teal-bright">
                With Solvuren Healthcare Solutions
              </span>
              <ul className="flex flex-col gap-3">
                {AFTER_POINTS.map((line) => (
                  <li key={line} className="flex items-start gap-3 font-body text-body-md text-white/95">
                    <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-teal text-white">
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. WHO WE SERVE — COMPACT ELEVATED SPECIALTY TILES */}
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
                    className="group flex items-center gap-3.5 rounded-md border border-outline bg-surface-white px-5 py-4 transition-all duration-200 hover:-translate-y-1 hover:border-primary-teal shadow-[0_10px_22px_rgba(0,38,74,0.04)]"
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

      {/* 7. PRIVACY & SAFETY — DEEP NAVY 3D SHIELD BAND */}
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

      {/* 8. CLEAN FINAL CTA BAND */}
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
