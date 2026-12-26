import { ArrowRight } from 'lucide-react';
import { Button } from '../common/Button';

export function ConsultationCta({
  variant = 'dark',
  title = 'Ready to Spend Less Time on Billing Paperwork?',
  description = 'Book a free talk with our team to check your current billing process and find simple ways to get paid faster.',
  primaryLabel = 'Get a Free Consultation',
  primaryTo = '/consultation',
  secondaryLabel,
  secondaryTo,
}) {
  const isLight = variant === 'light';

  return (
    <section
      className={
        isLight
          ? 'bg-surface-white border-t-2 border-primary-teal py-16 lg:py-20'
          : 'bg-primary-navy text-on-primary-navy py-16 lg:py-20'
      }
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="flex flex-col gap-3 max-w-2xl">
          <h2
            className={`font-headline text-headline-lg-mobile lg:text-headline-lg ${
              isLight ? 'text-primary-navy' : 'text-on-primary-navy'
            }`}
          >
            {title}
          </h2>
          <p
            className={`font-body text-body-lg ${
              isLight ? 'text-text-secondary' : 'text-navy-soft'
            }`}
          >
            {description}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <Button
            to={primaryTo}
            variant={isLight ? 'primary' : 'tealOnDark'}
            size="lg"
          >
            <span>{primaryLabel}</span>
            <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
          </Button>
          {secondaryLabel && secondaryTo && (
            <Button
              to={secondaryTo}
              variant={isLight ? 'secondary' : 'outlineOnDark'}
              size="lg"
            >
              {secondaryLabel}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
