import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../common/Reveal';
import { DynamicIcon } from '../common/IconMap';

export function RelatedServices({ services = [] }) {
  if (!services.length) return null;

  return (
    <section className="bg-surface-white py-14 lg:py-16 border-t border-outline">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mb-8">
          <h2 className="font-headline text-headline-md text-primary-navy">
            Related Services
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {services.map((rel) => (
            <Link
              key={rel.id || rel.slug}
              to={rel.path || `/services/${rel.slug}`}
              className="group flex h-full flex-col justify-between gap-4 rounded-md border border-outline bg-surface-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary-teal"
              style={{ boxShadow: '0 5px 0 #E4ECEF, 0 12px 24px rgba(0,38,74,0.05)' }}
            >
              <div className="flex flex-col gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-teal-tint text-teal-deep group-hover:bg-primary-navy group-hover:text-teal-bright transition-colors">
                  <DynamicIcon name={rel.icon} className="h-5 w-5" strokeWidth={1.85} />
                </span>
                <h3 className="font-title text-title-lg font-semibold text-primary-navy group-hover:text-teal-deep transition-colors">
                  {rel.shortTitle || rel.title}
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
