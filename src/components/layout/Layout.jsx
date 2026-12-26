import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { Header } from '../navigation/Header';
import { Footer } from './Footer';
import { useSiteContent } from '../../context/SiteContentContext';

export function Layout({ children, mainClassName = '' }) {
  const { content } = useSiteContent();
  const rawPhone = content?.settings?.phone?.trim() || '';
  const hasRealPhone = Boolean(rawPhone && !rawPhone.includes('['));
  const cleanPhone = rawPhone.replace(/[^+\d]/g, '');

  return (
    <div className="min-h-screen flex flex-col bg-surface-white text-text-primary pb-[64px] sm:pb-0">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded focus:bg-primary-navy focus:px-4 focus:py-2 focus:text-on-primary-navy"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className={`flex-1 ${mainClassName}`}>
        {children}
      </main>
      <Footer />

      {/* Mobile sticky action bar for easy one-handed access */}
      <nav
        aria-label="Quick actions"
        className="sm:hidden fixed bottom-0 left-0 right-0 z-40 flex items-center gap-2.5 border-t border-outline bg-white/95 backdrop-blur-md px-4 py-2.5 shadow-[0_-8px_24px_rgba(0,38,74,0.08)]"
      >
        {hasRealPhone ? (
          <a
            href={`tel:${cleanPhone}`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-sm border border-outline bg-background-mist py-2.5 font-label text-[13px] font-semibold text-primary-navy"
          >
            <Phone className="h-4 w-4 text-primary-teal" aria-hidden="true" />
            <span>Call Us</span>
          </a>
        ) : (
          <Link
            to="/services"
            className="flex-1 inline-flex items-center justify-center rounded-sm border border-outline bg-background-mist py-2.5 font-label text-[13px] font-semibold text-primary-navy"
          >
            Our Services
          </Link>
        )}
        <Link
          to="/consultation"
          className="flex-[1.35] inline-flex items-center justify-center gap-1.5 rounded-sm bg-primary-navy py-2.5 font-label text-[13px] font-semibold text-white"
        >
          <span>Free Consultation</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
