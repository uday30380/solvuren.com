import { ArrowRight } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Button } from '../components/common/Button';
import { Reveal } from '../components/common/Reveal';
import { CodingStaffingSection } from '../components/sections/CodingStaffingSection';
import { ConsultationCta } from '../components/sections/ConsultationCta';
import { CycleFlow3D } from '../components/visuals/CycleFlow3D';
import { useSiteContent } from '../context/SiteContentContext';

const HIRING_STEPS = [
  {
    id: 'hire-1',
    phase: 'Step 01',
    title: 'Share Your Needs',
    description: 'Tell us your specialties, credentials (CPC, CCS), and schedule type.',
  },
  {
    id: 'hire-2',
    phase: 'Step 02',
    title: 'Pre-Screened Shortlist',
    description: 'We identify, screen, and verify candidate qualifications before presenting.',
  },
  {
    id: 'hire-3',
    phase: 'Step 03',
    title: 'Quick Selection',
    description: 'Review matched profiles and interview only the strongest fits.',
  },
  {
    id: 'hire-4',
    phase: 'Step 04',
    title: 'Start Coding Fast',
    description: 'Onboard full-time, part-time, contract, or project-based coders smoothly.',
  },
];

export default function CodingStaffing() {
  const { content } = useSiteContent();
  const staffing = content.home?.staffing || {};

  return (
    <Layout>
      <SeoHead
        title="Certified Medical Coding Staffing & Consulting"
        path="/services/medical-coding-staffing"
        description={
          staffing.description ||
          'Experienced and certified CPC, CCS medical coding professionals for healthcare organizations, hospitals, physician practices, and RCM companies.'
        }
      />

      <section
        className="border-b border-outline py-12 lg:py-16"
        style={{
          background:
            'radial-gradient(circle at 82% 24%, rgba(2,150,136,0.09), transparent 44%), #FFFFFF',
        }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col items-start gap-5">
          <Breadcrumbs
            items={[
              { label: 'Services', to: '/services' },
              { label: 'Medical Coding Staffing & Consulting' },
            ]}
          />
          <Reveal immediate className="flex flex-col items-start gap-4 max-w-3xl">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-primary-navy text-balance">
              {staffing.eyebrow || 'Certified Medical Coding Staffing & Consulting Services'}
            </h1>
            <p className="font-body text-body-lg text-text-secondary text-pretty">
              {staffing.heading ||
                'Simplify Your Revenue Cycle Hiring with Qualified Coding Professionals.'}
            </p>
            <Button to="/consultation" variant="primary" size="lg">
              <span>{staffing.ctaLabel || 'Request Coding Talent'}</span>
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>
      </section>

      <CodingStaffingSection showCta={false} id="staffing-details" />

      <section className="overflow-x-clip bg-background-mist border-b border-outline py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col gap-10">
          <Reveal className="flex flex-col gap-2 max-w-xl">
            <span className="eyebrow">How Hiring Works</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
              Simple 4-Step Staffing Process
            </h2>
          </Reveal>
          <CycleFlow3D steps={HIRING_STEPS} />
        </div>
      </section>

      <ConsultationCta
        variant="light"
        title="Need Certified Coders for Your Team?"
        description="Tell us your specialty mix and timeline — we will present pre-screened CPC and CCS coding professionals."
        primaryLabel="Request Coding Talent"
        primaryTo="/consultation"
      />
    </Layout>
  );
}
