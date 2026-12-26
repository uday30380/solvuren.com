import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { DynamicIcon } from '../common/IconMap';

/**
 * Elevated 3D-rimmed service card used across the Services directory.
 */
export function ServiceCard({ service, index = 0, variant = 'home' }) {
  const isDetailed = variant === 'services';
  const numLabel = String(index + 1).padStart(2, '0');
  const highlights = Array.isArray(service.bulletHighlights)
    ? service.bulletHighlights.slice(0, 3)
    : [];

  return (
    <article
      className="group relative flex h-full flex-col justify-between gap-6 rounded-md border border-outline bg-surface-white p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1.5 hover:border-primary-teal"
      style={{ boxShadow: '0 6px 0 #E4ECEF, 0 16px 32px rgba(0,38,74,0.06)' }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] rounded-t-md bg-gradient-to-r from-primary-navy to-primary-teal opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-teal-tint text-teal-deep group-hover:bg-primary-navy group-hover:text-teal-bright transition-colors">
            <DynamicIcon name={service.icon} className="h-5 w-5" strokeWidth={1.85} />
          </span>
          <span className="font-label text-label-sm tabular-nums text-text-secondary">
            {numLabel}
          </span>
        </div>

        <header className="flex flex-col gap-1">
          {isDetailed ? (
            <h2 className="font-headline text-title-lg text-primary-navy group-hover:text-teal-deep transition-colors">
              {service.title}
            </h2>
          ) : (
            <h3 className="font-headline text-title-lg text-primary-navy group-hover:text-teal-deep transition-colors">
              {service.title}
            </h3>
          )}
          <p className="font-label text-[11px] uppercase tracking-[0.09em] text-teal-deep">
            {isDetailed ? service.servicesPageSubtitle : service.cardSubtitle}
          </p>
        </header>

        {isDetailed && highlights.length > 0 ? (
          <ul className="flex flex-col gap-2 font-body text-body-sm text-text-secondary">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check
                  className="h-4 w-4 text-primary-teal shrink-0 mt-0.5"
                  strokeWidth={2.3}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="font-body text-body-sm text-text-secondary leading-relaxed">
            {service.cardDescription}
          </p>
        )}
      </div>

      <footer className="pt-3 border-t border-outline/80">
        <Link
          to={service.path || `/services/${service.slug}`}
          className="inline-flex items-center gap-2 font-label text-label-md text-primary-navy group-hover:text-teal-deep transition-colors"
        >
          <span>Learn More</span>
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </footer>
    </article>
  );
}
