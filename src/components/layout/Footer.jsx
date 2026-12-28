import { Link } from 'react-router-dom';
import { useSiteContent } from '../../context/SiteContentContext';
import { BrandLogo } from '../common/BrandLogo';
import { isSafeUrl } from '../../utils/validation';

export function Footer() {
  const year = new Date().getFullYear();
  const { content } = useSiteContent();
  const { settings, services, home } = content;
  const showStaffingLink = home?.staffing?.visible !== false;

  const companyLinks = Array.isArray(settings.footerCompanyLinks)
    ? settings.footerCompanyLinks
    : [];
  const legalLinks = Array.isArray(settings.footerLegalLinks)
    ? settings.footerLegalLinks
    : [];
  const serviceLinks =
    settings.footerServicesVisible !== false && Array.isArray(services.items)
      ? services.items
      : [];

  return (
    <footer className="bg-navy-deep text-on-primary-navy border-t-[3px] border-primary-teal">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 flex flex-col gap-4 pr-0 lg:pr-8">
            <Link to="/" className="inline-flex items-center self-start" aria-label={settings.name}>
              <BrandLogo variant="dark" size="md" />
            </Link>
            {settings.summary && (
              <p className="font-body text-body-sm text-navy-soft leading-relaxed max-w-xs">
                {settings.summary}
              </p>
            )}
            <div className="flex flex-col gap-1.5 font-body text-body-sm text-navy-soft/90 pt-1">
              {settings.email &&
                (settings.email.includes('[') ? (
                  <span>{settings.email}</span>
                ) : (
                  <a
                    href={`mailto:${settings.email.trim()}`}
                    className="hover:text-on-primary-navy transition-colors"
                  >
                    {settings.email}
                  </a>
                ))}
              {settings.secondaryEmail &&
                (settings.secondaryEmail.includes('[') ? (
                  <span>{settings.secondaryEmail}</span>
                ) : (
                  <a
                    href={`mailto:${settings.secondaryEmail.trim()}`}
                    className="hover:text-on-primary-navy transition-colors"
                  >
                    {settings.secondaryEmail}
                  </a>
                ))}
              {settings.phone &&
                (settings.phone.includes('[') ? (
                  <span>{settings.phone}</span>
                ) : (
                  <a
                    href={`tel:${settings.phone.replace(/[^+\d]/g, '')}`}
                    className="hover:text-on-primary-navy transition-colors"
                  >
                    {settings.phone}
                  </a>
                ))}
              {settings.address &&
                (settings.address.includes('[') ? (
                  <span>{settings.address}</span>
                ) : (
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      settings.address.trim()
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-on-primary-navy transition-colors"
                  >
                    {settings.address}
                  </a>
                ))}
            </div>
          </div>

          {companyLinks.length > 0 && (
            <div className="lg:col-span-2 flex flex-col gap-4">
              <h3 className="font-label text-label-sm uppercase tracking-[0.12em] text-teal-bright border-b border-white/10 pb-2.5">
                {settings.footerCompanyHeading || 'Company'}
              </h3>
              <ul className="flex flex-col gap-2.5 font-body text-body-sm text-navy-soft">
                {companyLinks.map((item) => (
                  <li key={item.id || `${item.label}-${item.to}`}>
                    <Link
                      to={isSafeUrl(item.to) ? item.to : '/'}
                      className="hover:text-on-primary-navy transition-colors duration-state-change"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {serviceLinks.length > 0 && (
            <div className="lg:col-span-3 flex flex-col gap-4">
              <h3 className="font-label text-label-sm uppercase tracking-[0.12em] text-teal-bright border-b border-white/10 pb-2.5">
                {settings.footerServicesHeading || 'Services'}
              </h3>
              <ul className="flex flex-col gap-2.5 font-body text-body-sm text-navy-soft">
                {showStaffingLink && (
                  <li>
                    <Link
                      to="/services/medical-coding-staffing"
                      className="hover:text-on-primary-navy transition-colors duration-state-change"
                    >
                      Coding Staffing &amp; Consulting
                    </Link>
                  </li>
                )}
                {serviceLinks.map((service) => (
                  <li key={service.id || service.slug}>
                    <Link
                      to={service.path || `/services/${service.slug}`}
                      className="hover:text-on-primary-navy transition-colors duration-state-change"
                    >
                      {service.shortTitle || service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(settings.hours || legalLinks.length > 0) && (
            <div className="lg:col-span-3 flex flex-col gap-4">
              <h3 className="font-label text-label-sm uppercase tracking-[0.12em] text-teal-bright border-b border-white/10 pb-2.5">
                {settings.footerHoursHeading || 'Hours & Legal'}
              </h3>
              {settings.hours && (
                <div className="flex flex-col gap-1 font-body text-body-sm text-navy-soft">
                  <span className="text-on-primary-navy font-medium">Business Hours</span>
                  <span>{settings.hours}</span>
                </div>
              )}
              {legalLinks.length > 0 && (
                <ul className="flex flex-col gap-2.5 font-body text-body-sm text-navy-soft pt-2">
                  {legalLinks.map((item) => (
                    <li key={item.id || `${item.label}-${item.to}`}>
                      <Link
                        to={item.to}
                        className="hover:text-on-primary-navy transition-colors duration-state-change"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-body text-body-sm text-navy-soft/85">
          <span>
            © {year} {settings.name}. {settings.footerCopyrightText || 'All rights reserved.'}
          </span>
          {legalLinks.length > 0 && (
            <div className="flex flex-wrap items-center gap-6">
              {legalLinks.map((item) => (
                <Link
                  key={`bot-${item.id || item.to}`}
                  to={isSafeUrl(item.to) ? item.to : '/'}
                  className="hover:text-on-primary-navy transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
