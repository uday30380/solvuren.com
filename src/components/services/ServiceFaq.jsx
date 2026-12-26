import { AccordionGroup } from '../common/Accordion';
import { Reveal } from '../common/Reveal';

export function ServiceFaq({ faqs = [] }) {
  if (!faqs.length) return null;

  return (
    <section className="bg-background-mist py-16 lg:py-20 border-b border-outline">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <Reveal className="lg:col-span-4 flex flex-col gap-3">
          <span className="eyebrow">Common Questions</span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
            Frequently Asked Questions
          </h2>
          <p className="font-body text-body-sm text-text-secondary">
            Simple, clear answers about getting started, software access, and daily work.
          </p>
        </Reveal>
        <Reveal delay={0.05} className="lg:col-span-8">
          <AccordionGroup items={faqs} defaultOpenIndex={0} />
        </Reveal>
      </div>
    </section>
  );
}
