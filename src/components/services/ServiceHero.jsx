import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../common/Breadcrumbs';
import { Button } from '../common/Button';
import { Reveal } from '../common/Reveal';
import { Mini3DBars } from '../visuals/Mini3DWidgets';

export function ServiceHero({ service }) {
  return (
    <section
      className="overflow-x-clip border-b border-outline py-12 lg:py-16"
      style={{
        background:
          'radial-gradient(circle at 80% 30%, rgba(2,150,136,0.08), transparent 46%), #FFFFFF',
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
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
          <p className="font-body text-body-lg text-text-secondary max-w-[46ch] text-pretty">
            {service.heroDescription}
          </p>
          <div className="pt-1">
            <Button to="/consultation" variant="primary" size="lg">
              <span>Get a Free Consultation</span>
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>

        <Reveal immediate delay={0.08} className="lg:col-span-6">
          <div className="relative pb-6 sm:pb-0">
            <div
              className="relative overflow-hidden rounded-md border border-outline bg-background-mist"
              style={{ boxShadow: '0 8px 0 #E4ECEF, 0 24px 48px rgba(0,38,74,0.12)' }}
            >
              <img
                src={service.image}
                alt={service.imageAlt}
                className="w-full h-64 sm:h-[340px] object-cover"
                width="640"
                height="360"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-8 -left-6 z-10 scale-90 origin-bottom-left">
              <Mini3DBars bars={[46, 68, 86, 100]} caption="Steady Quality" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
