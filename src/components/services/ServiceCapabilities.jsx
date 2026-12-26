import { Check } from 'lucide-react';
import { Reveal } from '../common/Reveal';

export function ServiceCapabilities({ service }) {
  return (
    <section className="bg-background-mist py-14 lg:py-20 border-b border-outline">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <Reveal className="lg:col-span-5 flex flex-col gap-5">
          <span className="eyebrow">What Is Included</span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
            {service.detailHeading}
          </h2>
          <p className="font-body text-body-md text-text-secondary text-pretty leading-relaxed">
            {service.detailBody}
          </p>
          <div
            className="rounded-md border border-outline bg-surface-white p-5"
            style={{ boxShadow: '0 5px 0 #E4ECEF, 0 12px 24px rgba(0,38,74,0.05)' }}
          >
            <h3 className="font-label text-[11px] uppercase tracking-[0.1em] text-teal-deep mb-3.5">
              How This Helps Your Clinic
            </h3>
            <ul className="flex flex-col gap-2.5 font-body text-body-sm text-text-primary">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5">
                  <Check
                    className="h-4 w-4 text-primary-teal shrink-0 mt-0.5"
                    strokeWidth={2.4}
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {service.features.map((feature, idx) => (
            <article
              key={feature.id || feature.title}
              className="rounded-md border border-outline bg-surface-white p-5 flex flex-col gap-2.5 transition-transform duration-200 hover:-translate-y-1"
              style={{ boxShadow: '0 5px 0 #E4ECEF, 0 10px 22px rgba(0,38,74,0.05)' }}
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm bg-primary-navy font-label text-[11px] font-bold tabular-nums text-white">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="font-title text-[16px] font-semibold text-primary-navy">
                {feature.title}
              </h3>
              <p className="font-body text-body-sm text-text-secondary leading-snug">
                {feature.description}
              </p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
