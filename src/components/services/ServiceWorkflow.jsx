import { Reveal } from '../common/Reveal';

export function ServiceWorkflow({ workflow = [] }) {
  return (
    <section className="bg-surface-white py-16 lg:py-20 border-b border-outline">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-3 max-w-2xl mb-12">
          <span className="eyebrow">Step-by-Step Process</span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
            How We Do This Work
          </h2>
        </Reveal>

        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-4 left-0 right-0 h-[1px] bg-outline"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {workflow.map((step, idx) => (
              <Reveal
                key={step.phase}
                delay={idx * 0.05}
                className="relative flex flex-col gap-3 pl-8 md:pl-0 border-l md:border-l-0 border-outline"
              >
                <div className="md:mb-3 flex items-center gap-3">
                  <span className="relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-primary-navy font-label text-label-sm tabular-nums text-on-primary-navy">
                    0{idx + 1}
                  </span>
                  <span className="font-label text-label-sm uppercase tracking-[0.08em] text-teal-deep md:bg-surface-white md:pr-3">
                    {step.phase}
                  </span>
                </div>
                <h3 className="font-title text-title-lg font-semibold text-primary-navy">
                  {step.title}
                </h3>
                <p className="font-body text-body-md text-text-secondary max-w-sm">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
