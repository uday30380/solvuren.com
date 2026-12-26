import { ArrowRight } from 'lucide-react';
import { Button } from '../common/Button';
import { Reveal } from '../common/Reveal';
import { DynamicIcon } from '../common/IconMap';
import { useSiteContent } from '../../context/SiteContentContext';

/**
 * Shared deep-navy Certified Medical Coding Staffing & Consulting band.
 * Powered live by Admin -> Home Page -> "Certified Medical Coding Staffing & Consulting".
 */
export function CodingStaffingSection({ showCta = true, id = 'coding-staffing' }) {
  const { content } = useSiteContent();
  const staffing = content.home?.staffing || {};
  const staffingItems = Array.isArray(staffing.items) ? staffing.items : [];
  const staffingSpecialties = Array.isArray(staffing.specialties)
    ? staffing.specialties.filter(Boolean)
    : [];

  if (staffing.visible === false) return null;

  return (
    <section
      id={id}
      className="relative overflow-x-clip bg-primary-navy text-on-primary-navy border-b border-white/10 py-14 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          background:
            'radial-gradient(circle at 86% 18%, rgba(22,189,168,0.34), transparent 44%), radial-gradient(circle at 10% 88%, rgba(2,150,136,0.22), transparent 46%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 flex flex-col gap-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-3xl">
            {staffing.eyebrow && (
              <span className="font-label text-[11.5px] font-semibold uppercase tracking-[0.14em] text-teal-bright">
                {staffing.eyebrow}
              </span>
            )}
            {staffing.heading && (
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-white text-balance">
                {staffing.heading}
              </h2>
            )}
            {staffing.description && (
              <p className="font-body text-body-md sm:text-body-lg text-navy-soft leading-relaxed">
                {staffing.description}
              </p>
            )}
          </div>

          {showCta && staffing.ctaLabel && (
            <Button
              to={staffing.ctaTo || '/consultation'}
              variant="tealOnDark"
              size="lg"
              className="self-start lg:self-end shrink-0"
            >
              <span>{staffing.ctaLabel}</span>
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </Button>
          )}
        </Reveal>

        {staffingItems.length > 0 && (
          <div className="flex flex-col gap-4">
            <span className="font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-bright/90">
              Key Benefits
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {staffingItems.map((item, idx) => (
                <Reveal
                  key={item.id || item.title}
                  delay={idx * 0.04}
                  className="rounded-md border border-white/15 bg-white/10 backdrop-blur-md p-6 flex flex-col gap-3 transition-all duration-200 hover:-translate-y-1 hover:border-teal-bright/60"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-primary-teal/25 border border-teal-bright/30 text-teal-bright">
                      <DynamicIcon
                        name={item.icon || 'BadgeCheck'}
                        className="h-5 w-5"
                        strokeWidth={2}
                      />
                    </span>
                    <span className="font-label text-[11px] tabular-nums text-navy-soft/80">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-headline text-[17.5px] font-semibold text-white">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="font-body text-body-sm text-navy-soft leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {staffingSpecialties.length > 0 && (
          <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-white/10">
            <span className="font-label text-[11px] uppercase tracking-[0.1em] text-navy-soft mr-1">
              Coding Specialties:
            </span>
            {staffingSpecialties.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full border border-teal-bright/35 bg-white/10 px-3.5 py-1 font-label text-[12px] font-semibold text-white"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
