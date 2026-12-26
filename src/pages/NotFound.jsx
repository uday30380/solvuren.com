import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { SeoHead } from '../components/common/SeoHead';
import { Button } from '../components/common/Button';

export default function NotFound() {
  return (
    <Layout mainClassName="bg-background-mist flex items-center">
      <SeoHead
        title="Page Not Found"
        path="/404"
        noIndex
        description="The page you requested could not be found on Solvuren Healthcare Solutions."
      />
      <section className="mx-auto max-w-2xl px-5 sm:px-8 py-24 text-center flex flex-col items-center gap-6">
        <div
          className="rounded-md border border-outline bg-surface-white px-8 py-5 mb-1"
          style={{ boxShadow: '0 8px 0 #E4ECEF, 0 20px 40px rgba(0,38,74,0.08)' }}
        >
          <span className="font-display text-[56px] sm:text-[64px] leading-none font-bold tabular-nums text-primary-navy">
            404
          </span>
        </div>
        <span className="eyebrow">Page Not Found</span>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-primary-navy">
          We couldn&apos;t find that page
        </h1>
        <p className="font-body text-body-lg text-text-secondary max-w-md">
          The page you requested may have moved or no longer exists. Return to the homepage or
          explore our core revenue cycle services.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Button to="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Button>
          <Button to="/services" variant="secondary" size="md">
            <span>View Services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </section>
    </Layout>
  );
}
