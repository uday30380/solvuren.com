import { Check } from 'lucide-react';
import { Reveal } from '../common/Reveal';

export function ServiceCapabilities({ service }) {
  return (
    <section className="bg-background-mist py-16 lg:py-20 border-b border-outline">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <Reveal className="lg:col-span-5 flex flex-col gap-5">
          <span className="eyebrow">What Is Included</span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
            {service.detailHeading}
          </h2>
          <p className="font-body text-body-md text-text-secondary text-pretty leading-relaxed">
            {service.detailBody}
          </p>
          <div className="pt-4 border-t border-outline">
            <h3 className="font-label text-label-sm uppercase tracking-[0.1em] text-primary-navy mb-4">
              How This Helps Your Clinic
            </h3>
            <ul className="flex flex-col gap-3 font-body text-body-md text-text-primary">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <Check
                    className="h-[18px] w-[18px] text-primary-teal shrink-0 mt-1"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="lg:col-span-7">
          <div className="border-t border-outline">
            {service.features.map((feature, idx) => (
              <div
                key={feature.title}
                className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 border-b border-outline py-6"
              >
                <span className="sm:col-span-1 font-label text-label-sm tabular-nums text-teal-deep pt-1">
                  0{idx + 1}
                </span>
                <h3 className="sm:col-span-4 font-title text-title-md font-semibold text-primary-navy">
                  {feature.title}
                </h3>
                <p className="sm:col-span-7 font-body text-body-md text-text-secondary">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
