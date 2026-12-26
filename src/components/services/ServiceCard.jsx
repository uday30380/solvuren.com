import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { DynamicIcon } from '../common/IconMap';

/**
 * Architectural open-ledger service cell designed to sit inside a hairline grid.
 * Avoids nested boxy card soup while maintaining clear scanability and strong hierarchy.
 */
export function ServiceCard({ service, index = 0, variant = 'home' }) {
  const isDetailed = variant === 'services';
  const numLabel = String(index + 1).padStart(2, '0');

  return (
    <article className="group relative flex h-full flex-col justify-between gap-7 bg-surface-white p-7 sm:p-8 border-r border-b border-outline transition-colors duration-state-change hover:bg-[#FCFDFE]">
      {/* Subtle top teal bar draws smoothly across on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-primary-teal origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
      />

      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between gap-4">
          <span className="font-label text-label-sm tabular-nums text-text-secondary">
            {numLabel}
          </span>
          <DynamicIcon
            name={service.icon}
            className="h-5 w-5 text-primary-teal shrink-0"
            strokeWidth={1.75}
          />
        </div>

        <header className="flex flex-col gap-1.5">
          {isDetailed ? (
            <h2 className="font-headline text-title-lg text-primary-navy group-hover:text-teal-deep transition-colors">
              {service.title}
            </h2>
          ) : (
            <h3 className="font-headline text-title-lg text-primary-navy group-hover:text-teal-deep transition-colors">
              {service.title}
            </h3>
          )}
          <p className="font-label text-label-sm uppercase tracking-[0.08em] text-text-secondary">
            {isDetailed ? service.servicesPageSubtitle : service.cardSubtitle}
          </p>
        </header>

        {isDetailed ? (
          <ul className="flex flex-col gap-2.5 font-body text-body-sm text-text-secondary pt-1">
            {service.bulletHighlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check
                  className="h-4 w-4 text-primary-teal shrink-0 mt-0.5"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="font-body text-body-md text-text-secondary leading-relaxed">
            {service.cardDescription}
          </p>
        )}
      </div>

      <footer className="pt-2">
        <Link
          to={service.path}
          className="inline-flex items-center gap-2 font-label text-label-md text-primary-navy group-hover:text-teal-deep transition-colors duration-state-change"
        >
          <span>Learn More</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-state-change group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </footer>
    </article>
  );
}
