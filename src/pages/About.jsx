import { ArrowRight } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { SeoHead } from '../components/common/SeoHead';
import { Button } from '../components/common/Button';
import { Reveal } from '../components/common/Reveal';
import { BenefitStack3D } from '../components/visuals/BenefitStack3D';
import { CycleFlow3D } from '../components/visuals/CycleFlow3D';
import { Mini3DBars, Mini3DShield } from '../components/visuals/Mini3DWidgets';
import { useSiteContent } from '../context/SiteContentContext';

export default function About() {
  const { content } = useSiteContent();
  const { about } = content;
  const hero = about.hero || {};
  const overview = about.overview || {};
  const approach = about.approach || {};
  const workflow = about.workflow || {};
  const compliance = about.compliance || {};

  return (
    <Layout>
      <SeoHead
        title="About Us"
        path="/about"
        description={hero.description || 'Learn about Solvuren Healthcare Solutions.'}
      />

      {/* 1. CLEAN HERO WITH OFFICE PHOTO & 3D BAR ACCENT */}
      {hero.visible !== false && (
        <section
          className="overflow-x-clip border-b border-outline py-14 lg:py-20"
          style={{
            background:
              'radial-gradient(circle at 80% 30%, rgba(2,150,136,0.08), transparent 46%), #FFFFFF',
          }}
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal immediate className="lg:col-span-6 flex flex-col gap-5">
              {hero.eyebrow && <span className="eyebrow">{hero.eyebrow}</span>}
              {hero.heading && (
                <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-primary-navy text-balance">
                  {hero.heading}
                </h1>
              )}
              {hero.description && (
                <p className="font-body text-body-lg text-text-secondary max-w-[46ch] text-pretty">
                  {hero.description}
                </p>
              )}
            </Reveal>

            {hero.image && (
              <Reveal immediate delay={0.08} className="lg:col-span-6">
                <div className="relative pb-6 sm:pb-0">
                  <div
                    className="relative overflow-hidden rounded-md border border-outline bg-background-mist"
                    style={{
                      boxShadow: '0 8px 0 #E4ECEF, 0 24px 48px rgba(0,38,74,0.12)',
                    }}
                  >
                    <img
                      src={hero.image}
                      alt={hero.imageAlt || hero.heading || 'Solvuren corporate office'}
                      className="w-full h-64 sm:h-[340px] object-cover"
                      width="640"
                      height="360"
                    />
                  </div>
                  <div className="mt-5 sm:mt-0 sm:absolute sm:-bottom-8 sm:-left-6 z-10 flex justify-center sm:block">
                    <div className="scale-90 origin-bottom-left">
                      <Mini3DBars bars={[42, 64, 84, 100]} caption="Clean Claim Focus" />
                    </div>
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* 2. WHO WE ARE + MISSION & VISION 3D CARDS */}
      {overview.visible !== false && (
        <section className="bg-background-mist py-14 lg:py-20 border-b border-outline">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6 flex flex-col gap-4">
              {overview.eyebrow && <span className="eyebrow">{overview.eyebrow}</span>}
              {overview.heading && (
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
                  {overview.heading}
                </h2>
              )}
              {overview.body && (
                <p className="font-body text-body-md text-text-secondary max-w-[52ch] leading-relaxed">
                  {overview.body}
                </p>
              )}
              {overview.note && (
                <p className="font-body text-body-sm text-text-secondary border-l-2 border-primary-teal pl-4">
                  {overview.note}
                </p>
              )}
            </Reveal>

            {(overview.missionText || overview.visionText) && (
              <Reveal delay={0.06} className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {overview.missionText && (
                  <div
                    className="rounded-md border border-outline border-t-[3px] border-t-primary-teal bg-surface-white p-6 flex flex-col gap-2"
                    style={{ boxShadow: '0 6px 0 #E4ECEF, 0 16px 32px rgba(0,38,74,0.06)' }}
                  >
                    <span className="font-label text-label-sm uppercase tracking-[0.1em] text-teal-deep">
                      {overview.missionTitle || 'Our Mission'}
                    </span>
                    <p className="font-body text-body-md text-primary-navy font-medium leading-relaxed">
                      {overview.missionText}
                    </p>
                  </div>
                )}
                {overview.visionText && (
                  <div
                    className="rounded-md border border-outline border-t-[3px] border-t-primary-navy bg-surface-white p-6 flex flex-col gap-2"
                    style={{ boxShadow: '0 6px 0 #E4ECEF, 0 16px 32px rgba(0,38,74,0.06)' }}
                  >
                    <span className="font-label text-label-sm uppercase tracking-[0.1em] text-primary-navy">
                      {overview.visionTitle || 'Our Vision'}
                    </span>
                    <p className="font-body text-body-md text-primary-navy font-medium leading-relaxed">
                      {overview.visionText}
                    </p>
                  </div>
                )}
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* 3. WHY CLINICS WORK WITH US — 3D STACK */}
      {approach.visible !== false &&
        Array.isArray(approach.items) &&
        approach.items.length > 0 && (
          <section className="overflow-x-clip bg-surface-white py-14 lg:py-20 border-b border-outline">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <Reveal className="lg:col-span-6">
                <BenefitStack3D items={approach.items} />
              </Reveal>

              <div className="lg:col-span-6 flex flex-col gap-6">
                <Reveal className="flex flex-col gap-2">
                  {approach.eyebrow && <span className="eyebrow">{approach.eyebrow}</span>}
                  {approach.heading && (
                    <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
                      {approach.heading}
                    </h2>
                  )}
                </Reveal>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {approach.items.map((item, idx) => (
                    <article
                      key={item.id || item.title}
                      className="rounded-md border border-outline bg-background-mist/50 p-5 flex flex-col gap-2.5"
                      style={{ boxShadow: '0 4px 0 #E4ECEF, 0 10px 22px rgba(0,38,74,0.05)' }}
                    >
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm bg-primary-navy font-label text-[11px] font-bold tabular-nums text-white">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-headline text-[16px] font-semibold text-primary-navy">
                        {item.title}
                      </h3>
                      <p className="font-body text-body-sm text-text-secondary leading-snug">
                        {item.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

      {/* 4. HOW WE WORK — 3D STEPPED PIPELINE */}
      {workflow.visible !== false &&
        Array.isArray(workflow.items) &&
        workflow.items.length > 0 && (
          <section className="overflow-x-clip bg-background-mist py-14 lg:py-20 border-b border-outline">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col gap-10">
              <Reveal className="flex flex-col gap-2 max-w-xl">
                {workflow.eyebrow && <span className="eyebrow">{workflow.eyebrow}</span>}
                {workflow.heading && (
                  <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
                    {workflow.heading}
                  </h2>
                )}
              </Reveal>
              <CycleFlow3D steps={workflow.items} />
            </div>
          </section>
        )}

      {/* 5. PRIVACY & QUALITY — DEEP NAVY 3D SHIELD */}
      {compliance.visible !== false && (
        <section className="relative overflow-x-clip bg-primary-navy text-on-primary-navy py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-4">
              <Mini3DShield
                title={compliance.heading || 'Privacy & Quality First'}
                subtitle="Clear Daily Rules"
              />
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-8 flex flex-col gap-5 items-start">
              {compliance.description && (
                <p className="font-body text-body-lg text-navy-soft max-w-2xl leading-relaxed">
                  {compliance.description}
                </p>
              )}
              {compliance.note && (
                <p className="font-body text-body-sm text-navy-soft/85">{compliance.note}</p>
              )}
              {compliance.ctaLabel && (
                <Button
                  to={compliance.ctaTo || '/consultation'}
                  variant="tealOnDark"
                  size="lg"
                >
                  <span>{compliance.ctaLabel}</span>
                  <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                </Button>
              )}
            </Reveal>
          </div>
        </section>
      )}
    </Layout>
  );
}
