import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Menu, ShieldCheck, X } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { useAuth } from '../../context/AuthContext';
import { BrandLogo } from '../common/BrandLogo';
import { isSafeUrl } from '../../utils/validation';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const { content } = useSiteContent();
  const { user, isAdmin, loading: authLoading } = useAuth();
  const { settings } = content;
  const canSeeAdmin = Boolean(!authLoading && user && isAdmin);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navItems = Array.isArray(settings.primaryNav) ? settings.primaryNav : [];
  const showCta = settings.headerCtaVisible !== false && Boolean(settings.headerCtaLabel?.trim());
  const isConsultationPage = pathname === (settings.headerCtaTo || '/consultation');

  const getDesktopLinkClass = ({ isActive }) =>
    `relative py-1.5 font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ${
      isActive
        ? 'text-primary-navy after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-primary-teal'
        : 'text-text-secondary hover:text-primary-navy'
    }`;

  const getMobileLinkClass = ({ isActive }) =>
    `flex items-center justify-between font-label text-label-lg py-3 border-b border-outline transition-colors ${
      isActive ? 'text-primary-navy font-semibold' : 'text-text-secondary hover:text-primary-navy'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-surface-white border-b border-outline">
      <div className="h-[3px] w-full bg-primary-navy" aria-hidden="true" />
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-primary-teal"
        />
      )}

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 h-[76px]">
        <Link
          to="/"
          className="inline-flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-navy rounded-sm"
          aria-label={`${settings.name} home`}
        >
          <BrandLogo variant="light" size="md" />
        </Link>

        {navItems.length > 0 && (
          <nav
            aria-label="Primary Navigation"
            className={`hidden lg:flex items-center ${canSeeAdmin ? 'gap-6' : 'gap-8'}`}
          >
            {navItems.map((item) => (
              <NavLink
                key={item.id || `${item.label}-${item.to}`}
                to={isSafeUrl(item.to) ? item.to : '/'}
                end={item.to === '/'}
                className={getDesktopLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-3 shrink-0">
          {canSeeAdmin && (
            <Link
              to="/admin"
              className="hidden sm:inline-flex items-center justify-center gap-1.5 rounded-sm border border-primary-teal bg-teal-tint/70 px-3.5 py-2.5 font-label text-label-md text-teal-deep whitespace-nowrap hover:bg-primary-teal hover:text-white transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep"
            >
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Admin Panel</span>
            </Link>
          )}
          {showCta && (
            <Link
              to={settings.headerCtaTo || '/consultation'}
              aria-current={isConsultationPage ? 'page' : undefined}
              className={`hidden sm:inline-flex items-center justify-center rounded-sm px-5 py-2.5 font-label text-label-md whitespace-nowrap transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                isConsultationPage
                  ? 'bg-teal-deep text-on-teal-deep hover:bg-primary-navy focus-visible:outline-teal-deep'
                  : 'bg-primary-navy text-on-primary-navy hover:bg-teal-deep focus-visible:outline-primary-navy'
              }`}
            >
              {settings.headerCtaLabel}
            </Link>
          )}

          {(navItems.length > 0 || showCta) && (
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-sm border border-outline bg-surface-white text-primary-navy hover:bg-background-mist transition-colors"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden border-t border-outline bg-surface-white"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col px-5 sm:px-8 py-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.id || `${item.label}-${item.to}`}
                  to={isSafeUrl(item.to) ? item.to : '/'}
                  end={item.to === '/'}
                  className={getMobileLinkClass}
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-primary-teal" aria-hidden="true" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
              {canSeeAdmin && (
                <Link
                  to="/admin"
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-sm border border-primary-teal bg-teal-tint px-5 py-3 font-label text-label-lg text-teal-deep hover:bg-primary-teal hover:text-white transition-colors"
                >
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Admin Panel</span>
                </Link>
              )}
              {showCta && (
                <Link
                  to={settings.headerCtaTo || '/consultation'}
                  className={`${
                    canSeeAdmin ? 'mt-2.5' : 'mt-4'
                  } inline-flex items-center justify-center rounded-sm bg-primary-navy px-5 py-3 font-label text-label-lg text-on-primary-navy hover:bg-teal-deep transition-colors`}
                >
                  {settings.headerCtaLabel}
                </Link>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
