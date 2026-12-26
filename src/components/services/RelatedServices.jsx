import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../common/Reveal';

export function RelatedServices({ services = [] }) {
  if (!services.length) return null;

  return (
    <section className="bg-surface-white py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mb-8">
          <h2 className="font-headline text-headline-md text-primary-navy">
            Related Services
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-outline">
          {services.map((rel) => (
            <Link
              key={rel.id}
              to={rel.path}
              className="group flex h-full flex-col justify-between gap-5 border-r border-b border-outline bg-surface-white p-7 hover:bg-background-mist transition-colors duration-state-change"
            >
              <div>
                <h3 className="font-title text-title-lg font-semibold text-primary-navy group-hover:text-teal-deep transition-colors mb-2">
                  {rel.shortTitle}
                </h3>
                <p className="font-body text-body-sm text-text-secondary">
                  {rel.relatedCardDescription}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-label text-label-md text-teal-deep">
                <span>View Service</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
