import { Reveal } from '../common/Reveal';
import { CycleFlow3D } from '../visuals/CycleFlow3D';

export function ServiceWorkflow({ workflow = [] }) {
  return (
    <section className="overflow-x-clip bg-surface-white py-14 lg:py-20 border-b border-outline">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col gap-10">
        <Reveal className="flex flex-col gap-2 max-w-xl">
          <span className="eyebrow">Step-by-Step Process</span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
            How We Do This Work
          </h2>
        </Reveal>
        <CycleFlow3D steps={workflow} />
      </div>
    </section>
  );
}
