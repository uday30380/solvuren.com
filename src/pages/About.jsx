import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { SeoHead } from '../components/common/SeoHead';
import { Button } from '../components/common/Button';
import { Reveal } from '../components/common/Reveal';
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

      {hero.visible !== false && (
        <section className="bg-surface-white border-b border-outline py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal immediate className="lg:col-span-6 flex flex-col gap-5">
              {hero.eyebrow && <span className="eyebrow">{hero.eyebrow}</span>}
              {hero.heading && (
                <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-primary-navy text-balance">
                  {hero.heading}
                </h1>
              )}
              {hero.description && (
                <p className="font-body text-body-lg text-text-secondary max-w-prose text-pretty">
                  {hero.description}
                </p>
              )}
            </Reveal>

            {hero.image && (
              <Reveal immediate delay={0.08} className="lg:col-span-6">
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute -bottom-3 -right-3 w-2/3 h-2/3 border-r-2 border-b-2 border-primary-teal pointer-events-none"
                  />
                  <div className="relative overflow-hidden rounded-sm border border-outline bg-background-mist">
                    <img
                      src={hero.image}
                      alt={hero.imageAlt || hero.heading || 'Solvuren corporate office'}
                      className="w-full h-64 sm:h-[340px] object-cover"
                      width="640"
                      height="360"
                    />
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </section>
      )}

      {overview.visible !== false && (
        <section className="bg-background-mist py-16 lg:py-24 border-b border-outline">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <Reveal className="lg:col-span-6 flex flex-col gap-5">
              {overview.eyebrow && <span className="eyebrow">{overview.eyebrow}</span>}
              {overview.heading && (
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
                  {overview.heading}
                </h2>
              )}
              {overview.body && (
                <p className="font-body text-body-md text-text-secondary text-pretty leading-relaxed">
                  {overview.body}
                </p>
              )}
              {overview.note && (
                <p className="font-body text-body-sm text-text-secondary text-pretty border-l-2 border-primary-teal pl-4">
                  {overview.note}
                </p>
              )}
            </Reveal>

            {(overview.missionText || overview.visionText) && (
              <Reveal delay={0.05} className="lg:col-span-6 border-t border-outline">
                {overview.missionText && (
                  <div className="border-b border-outline py-7 flex flex-col gap-2">
                    <span className="font-label text-label-sm uppercase tracking-[0.1em] text-teal-deep">
                      {overview.missionTitle || 'Our Mission'}
                    </span>
                    <p className="font-body text-body-lg text-primary-navy leading-relaxed">
                      {overview.missionText}
                    </p>
                  </div>
                )}
                {overview.visionText && (
                  <div className="border-b border-outline py-7 flex flex-col gap-2">
                    <span className="font-label text-label-sm uppercase tracking-[0.1em] text-teal-deep">
                      {overview.visionTitle || 'Our Vision'}
                    </span>
                    <p className="font-body text-body-lg text-primary-navy leading-relaxed">
                      {overview.visionText}
                    </p>
                  </div>
                )}
              </Reveal>
            )}
          </div>
        </section>
      )}

      {approach.visible !== false &&
        Array.isArray(approach.items) &&
        approach.items.length > 0 && (
          <section className="bg-surface-white py-16 lg:py-24 border-b border-outline">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <Reveal className="flex flex-col gap-3 max-w-2xl mb-12">
                {approach.eyebrow && <span className="eyebrow">{approach.eyebrow}</span>}
                {approach.heading && (
                  <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
                    {approach.heading}
                  </h2>
                )}
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-outline">
                {approach.items.map((item, idx) => (
                  <article
                    key={item.id || item.title}
                    className="flex flex-col gap-4 border-r border-b border-outline bg-surface-white p-8"
                  >
                    <span className="font-label text-label-sm tabular-nums text-teal-deep">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-headline text-title-lg text-primary-navy">{item.title}</h3>
                    <p className="font-body text-body-md text-text-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

      {(workflow.visible !== false || compliance.visible !== false) && (
        <section className="bg-background-mist py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {workflow.visible !== false && (
              <Reveal
                className={`${
                  compliance.visible !== false ? 'lg:col-span-7' : 'lg:col-span-12'
                } flex flex-col gap-6`}
              >
                {workflow.eyebrow && <span className="eyebrow">{workflow.eyebrow}</span>}
                {workflow.heading && (
                  <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
                    {workflow.heading}
                  </h2>
                )}
                {Array.isArray(workflow.items) && workflow.items.length > 0 && (
                  <div className="border-t border-outline">
                    {workflow.items.map((item, idx) => (
                      <div
                        key={item.id || item.title}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5 border-b border-outline py-6"
                      >
                        <span className="sm:col-span-1 font-label text-label-sm tabular-nums text-teal-deep pt-1">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h3 className="sm:col-span-5 font-title text-title-md font-semibold text-primary-navy">
                          {item.title}
                        </h3>
                        <p className="sm:col-span-6 font-body text-body-sm text-text-secondary">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </Reveal>
            )}

            {compliance.visible !== false && (
              <Reveal
                delay={0.06}
                className={`${
                  workflow.visible !== false ? 'lg:col-span-5' : 'lg:col-span-8'
                } bg-primary-navy p-8 sm:p-10 text-on-primary-navy rounded-sm flex flex-col justify-between gap-8 border-t-[3px] border-primary-teal`}
              >
                <div className="flex flex-col gap-4">
                  <ShieldCheck
                    className="h-7 w-7 text-teal-bright"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  {compliance.heading && (
                    <h2 className="font-headline text-headline-md text-on-primary-navy">
                      {compliance.heading}
                    </h2>
                  )}
                  {compliance.description && (
                    <p className="font-body text-body-md text-navy-soft leading-relaxed text-pretty">
                      {compliance.description}
                    </p>
                  )}
                  {compliance.note && (
                    <p className="font-body text-body-sm text-navy-soft/85">{compliance.note}</p>
                  )}
                </div>
                {compliance.ctaLabel && (
                  <Button
                    to={compliance.ctaTo || '/consultation'}
                    variant="tealOnDark"
                    size="lg"
                    className="self-start"
                  >
                    <span>{compliance.ctaLabel}</span>
                    <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                  </Button>
                )}
              </Reveal>
            )}
          </div>
        </section>
      )}
    </Layout>
  );
}
