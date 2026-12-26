import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../common/Breadcrumbs';
import { Button } from '../common/Button';
import { Reveal } from '../common/Reveal';

export function ServiceHero({ service }) {
  return (
    <section className="bg-surface-white border-b border-outline py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <Reveal immediate className="lg:col-span-6 flex flex-col items-start gap-5">
          <Breadcrumbs
            items={[
              { label: 'Services', to: '/services' },
              { label: service.title },
            ]}
          />
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-primary-navy text-balance">
            {service.title}
          </h1>
          <p className="font-body text-body-lg text-text-secondary max-w-prose text-pretty">
            {service.heroDescription}
          </p>
          <div className="pt-2">
            <Button to="/consultation" variant="primary" size="lg">
              <span>Get a Free Consultation</span>
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>

        <Reveal immediate delay={0.08} className="lg:col-span-6">
          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-3 -right-3 w-2/3 h-2/3 border-r-2 border-b-2 border-primary-teal pointer-events-none"
            />
            <div className="relative overflow-hidden rounded-sm border border-outline bg-background-mist">
              <img
                src={service.image}
                alt={service.imageAlt}
                className="w-full h-64 sm:h-[340px] object-cover"
                width="640"
                height="360"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
