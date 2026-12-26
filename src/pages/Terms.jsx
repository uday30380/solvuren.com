import { Link } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { SeoHead } from '../components/common/SeoHead';
import { Reveal } from '../components/common/Reveal';
import { useSiteContent } from '../context/SiteContentContext';

export default function Terms() {
  const { content } = useSiteContent();
  const doc = content.legal.terms || {};
  const settings = content.settings || {};
  const sections = Array.isArray(doc.sections) ? doc.sections : [];

  return (
    <Layout mainClassName="bg-background-mist">
      <SeoHead
        title={doc.heading || 'Terms & Conditions'}
        path="/terms"
        description="Terms & Conditions for Solvuren Healthcare Solutions."
      />

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal
            immediate
            className="border border-outline border-t-[4px] border-t-primary-teal bg-surface-white rounded-md p-8 sm:p-12 flex flex-col gap-10"
            style={{ boxShadow: '0 8px 0 #E4ECEF, 0 24px 48px rgba(0,38,74,0.06)' }}
          >
            <header className="border-b border-outline pb-6 flex flex-col gap-3">
              {doc.eyebrow && <span className="eyebrow">{doc.eyebrow}</span>}
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-primary-navy">
                {doc.heading || 'Terms & Conditions'}
              </h1>
              <p className="font-body text-body-sm text-text-secondary">
                Last Updated: {doc.effectiveDate || settings.effectiveDate} • Legal Entity:{' '}
                {doc.legalEntity || doc.entityName || settings.legalEntity}
              </p>
            </header>

            {sections.map((sec, idx) => (
              <section
                key={sec.id || sec.heading || idx}
                className={`flex flex-col gap-3 ${idx > 0 ? 'border-t border-outline pt-8' : ''}`}
              >
                {sec.heading && (
                  <h2 className="font-headline text-headline-md text-primary-navy">
                    {sec.heading}
                  </h2>
                )}
                {sec.body && (
                  <p className="font-body text-body-md text-text-secondary text-pretty leading-relaxed whitespace-pre-line">
                    {sec.body}
                  </p>
                )}
                {sec.note && (
                  <p className="font-body text-body-sm text-text-secondary border-l-2 border-primary-teal pl-4">
                    {sec.note}
                  </p>
                )}
              </section>
            ))}

            <section className="flex flex-col gap-3 border-t border-outline pt-8">
              <h2 className="font-headline text-headline-md text-primary-navy">
                Contact Regarding These Terms
              </h2>
              <p className="font-body text-body-md text-text-secondary leading-relaxed">
                Questions may be directed to {settings.privacyEmail} or {settings.address}. Please
                also review our{' '}
                <Link
                  to="/privacy-policy"
                  className="text-teal-deep underline hover:text-primary-navy"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </section>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}
