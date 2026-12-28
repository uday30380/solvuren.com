import { COMPANY_INFO } from './company';
import {
  FOOTER_COMPANY_LINKS,
  FOOTER_LEGAL_LINKS,
  PRIMARY_NAV,
} from './navigation';
import { SERVICES } from './services';
import {
  CONSULTATION_SPECIALTY_OPTIONS,
  CONTACT_SUBJECT_OPTIONS,
  MONTHLY_REVENUE_OPTIONS,
  SPECIALTIES,
} from './specialties';

export const DEFAULT_SITE_CONTENT = {
  settings: {
    brandShort: COMPANY_INFO.brandShort,
    brandSubtitle: COMPANY_INFO.brandSubtitle,
    name: COMPANY_INFO.name,
    domain: COMPANY_INFO.domain,
    legalEntity: COMPANY_INFO.legalEntity,
    email: COMPANY_INFO.email,
    secondaryEmail: COMPANY_INFO.secondaryEmail,
    privacyEmail: COMPANY_INFO.privacyEmail,
    phone: COMPANY_INFO.phone,
    address: COMPANY_INFO.address,
    addressDetailed: COMPANY_INFO.addressDetailed,
    hours: COMPANY_INFO.hours,
    hoursDetailed: COMPANY_INFO.hoursDetailed,
    effectiveDate: COMPANY_INFO.effectiveDate,
    summary: 'Simple, accurate medical billing and clinic support so doctors can focus on patients.',
    logoLightUrl: COMPANY_INFO.logoLightUrl,
    logoDarkUrl: COMPANY_INFO.logoDarkUrl,
    markLightUrl: COMPANY_INFO.markLightUrl,
    headerCtaVisible: true,
    headerCtaLabel: 'Free Consultation',
    headerCtaTo: '/consultation',
    primaryNav: PRIMARY_NAV.map((item, idx) => ({ id: `nav-${idx + 1}`, ...item })),
    footerCompanyLinks: FOOTER_COMPANY_LINKS.map((item, idx) => ({
      id: `fcomp-${idx + 1}`,
      ...item,
    })),
    footerLegalLinks: FOOTER_LEGAL_LINKS.map((item, idx) => ({
      id: `fleg-${idx + 1}`,
      ...item,
    })),
    footerCompanyHeading: 'Company',
    footerServicesHeading: 'Services',
    footerHoursHeading: 'Hours & Legal',
    footerServicesVisible: true,
    footerCopyrightText: 'All rights reserved.',
  },

  home: {
    hero: {
      visible: true,
      eyebrow: 'Solvuren Healthcare Solutions',
      heading: 'The Right Coding Talent. Without the Hiring Hassle',
      description:
        'We handle your medical billing, coding, claim follow-ups, and visit notes. Fewer rejected bills, faster payments, and less stress for your doctors.',
      primaryCtaLabel: 'Free Consultation',
      primaryCtaTo: '/consultation',
      secondaryCtaLabel: 'Our Services',
      secondaryCtaTo: '/services',
      image: '/images/hero_healthcare_admin.jpg',
      imageAlt: 'Healthcare billing specialists working inside a clean modern office',
      imageCaption: '',
      highlights: ['Clean Bills', 'Faster Payments', 'Your Software'],
    },
    standards: {
      visible: false,
      items: [
        {
          id: 'std-1',
          icon: 'FileCheck2',
          title: 'Clean Claims',
          description: 'Checked before sending to reduce rejections.',
        },
        {
          id: 'std-2',
          icon: 'Lock',
          title: 'Safe & Private',
          description: 'Controlled access keeps data protected.',
        },
        {
          id: 'std-3',
          icon: 'ArrowLeftRight',
          title: 'Your Software',
          description: 'Works inside your current EHR system.',
        },
        {
          id: 'std-4',
          icon: 'Headphones',
          title: 'Real Experts',
          description: 'Direct talk with trained billing staff.',
        },
      ],
    },
    whyChoose: {
      visible: true,
      eyebrow: '',
      heading: 'Why Choose Solvuren?',
      description:
        'Direct billing specialists inside your clinic software — clear pricing, zero hidden fees, and careful claim follow-ups.',
      linkLabel: 'Read More',
      linkTo: '/about',
      items: [
        {
          id: 'why-1',
          title: 'Steady cash flow with clean, error-free bills.',
          description: '',
        },
        {
          id: 'why-2',
          title: 'Fewer claim rejections through careful coding.',
          description: '',
        },
        {
          id: 'why-3',
          title: 'Updated with HIPAA, Medicare, and insurer rules.',
          description: '',
        },
      ],
    },
    staffing: {
      visible: true,
      eyebrow: 'Certified Medical Coding Staffing & Consulting Services',
      heading: 'Simplify Your Revenue Cycle Hiring with Qualified Coding Professionals.',
      description:
        'We provide experienced and certified medical coding professionals to healthcare organizations, hospitals, physician practices, and revenue cycle management companies. Our staffing solutions help you find the right coding talent for your specific business needs without the time and effort involved in traditional recruitment.',
      ctaLabel: 'Request Coding Talent',
      ctaTo: '/consultation',
      specialties: ['ED', 'SDS', 'OBS', 'E/M', 'HCC', 'Radiology', 'Surgical'],
      items: [
        {
          id: 'stf-1',
          icon: 'Award',
          title: 'Certified Professionals',
          description:
            'Access qualified CPC, CCS, and other credentialed medical coding professionals.',
        },
        {
          id: 'stf-2',
          icon: 'UserSearch',
          title: 'Hassle-Free Recruitment',
          description:
            'We identify, screen, and present suitable candidates for your open positions.',
        },
        {
          id: 'stf-3',
          icon: 'BadgeCheck',
          title: 'Pre-Screened Candidates',
          description:
            'Save time with candidates whose qualifications and credentials have been verified.',
        },
        {
          id: 'stf-4',
          icon: 'SlidersHorizontal',
          title: 'Flexible Staffing Solutions',
          description:
            'Find professionals for full-time, part-time, contract, or project-based requirements.',
        },
        {
          id: 'stf-5',
          icon: 'Zap',
          title: 'Faster Hiring',
          description:
            'Reduce recruitment delays and keep your revenue cycle operations running smoothly.',
        },
        {
          id: 'stf-6',
          icon: 'Target',
          title: 'Right Talent, Right Fit',
          description:
            'Get coding professionals with experience in specialties such as ED, SDS, OBS, E/M, HCC, radiology, and surgical coding.',
        },
      ],
    },
    servicesSection: {
      visible: true,
      eyebrow: '',
      heading: 'Core Services',
      description: 'Simple, complete support for your clinic billing and paperwork.',
      linkLabel: 'View All Services',
      linkTo: '/services',
    },
    process: {
      visible: true,
      eyebrow: 'How It Works',
      heading: 'Simple 4-Step Setup',
      steps: [
        { id: 'proc-1', label: 'Step 1', title: 'Free Review', description: 'We check your billing flow.' },
        { id: 'proc-2', label: 'Step 2', title: 'Easy Setup', description: 'We join your EHR software.' },
        { id: 'proc-3', label: 'Step 3', title: 'Daily Work', description: 'Bills sent & tracked daily.' },
        { id: 'proc-4', label: 'Step 4', title: 'Clear Reports', description: 'Simple monthly updates.' },
      ],
    },
    specialtiesSection: {
      visible: true,
      eyebrow: '',
      heading: 'Who We Serve',
      linkLabel: 'See All Specialties',
      linkTo: '/who-we-serve',
      items: [
        { id: 'hspec-1', label: 'Primary Care Physicians', icon: 'Stethoscope' },
        { id: 'hspec-2', label: 'Specialists (Cardiology, Skin, Ortho)', icon: 'HeartPulse' },
        { id: 'hspec-3', label: 'Surgeons & Hospitals', icon: 'Hospital' },
        { id: 'hspec-4', label: 'Pediatricians & OB/GYN Clinics', icon: 'Baby' },
        { id: 'hspec-5', label: 'Chiropractors, PT & Mental Health', icon: 'Brain' },
        { id: 'hspec-6', label: 'Urgent Care & Telehealth Centers', icon: 'Video' },
      ],
    },
    security: {
      visible: true,
      eyebrow: '',
      heading: 'Safe, Private & Simple',
      description:
        'We protect clinic data with limited staff access and HIPAA-aligned work steps. Please do not send patient medical records through website forms.',
      items: [
        { id: 'sec-1', icon: 'Lock', title: 'Role-Based Access', description: 'Only assigned staff handle your work.' },
        { id: 'sec-2', icon: 'ShieldCheck', title: 'HIPAA-Aligned Process', description: 'Clear privacy rules every single day.' },
        { id: 'sec-3', icon: 'FileText', title: 'Latest Billing Rules', description: 'Updated ICD-10, CPT & payer guidelines.' },
      ],
    },
    cta: {
      visible: true,
      title: 'Ready to improve your clinic payments?',
      description: 'Book a free, no-pressure consultation with our team today.',
      primaryLabel: 'Get Started Today',
      primaryTo: '/consultation',
      secondaryLabel: 'Contact Us',
      secondaryTo: '/contact',
    },
  },

  about: {
    hero: {
      visible: true,
      eyebrow: 'About Us',
      heading: 'Simple billing support so doctors focus on care.',
      description:
        'Solvuren Healthcare Solutions handles medical billing, coding, claim follow-up, and visit notes with accuracy and care.',
      image: '/images/about_corporate_office.jpg',
      imageAlt: 'Solvuren Healthcare Solutions office',
    },
    overview: {
      visible: true,
      eyebrow: 'Who We Are',
      heading: 'Real experts. Clear work. Zero hidden fees.',
      body: 'Managing claims, rejections, and insurance calls takes hours away from patient care. Our team works inside your existing clinic software to send clean bills, track pending payments, and give simple updates.',
      note: '',
      missionTitle: 'Our Mission',
      missionText: 'Help clinics get paid on time with accurate coding and honest support.',
      visionTitle: 'Our Vision',
      visionText: 'Let doctors spend their time with patients while paperwork runs smoothly.',
    },
    approach: {
      visible: true,
      eyebrow: '',
      heading: 'Why Clinics Work With Us',
      items: [
        { id: 'app-1', title: 'Direct Support', description: 'Talk straight to trained billing staff — no automated menus.' },
        { id: 'app-2', title: 'Fewer Rejections', description: 'Every bill is checked carefully before sending.' },
        { id: 'app-3', title: 'Clear Pricing', description: 'Simple, honest scope with no hidden setup fees.' },
      ],
    },
    workflow: {
      visible: true,
      eyebrow: '',
      heading: 'How We Work',
      items: [
        { id: 'wf-1', title: 'Check Insurance', description: 'Confirm coverage and approvals before the visit.' },
        { id: 'wf-2', title: 'Code & Verify', description: 'Match ICD-10, CPT, and HCPCS codes cleanly.' },
        { id: 'wf-3', title: 'Send & Follow Up', description: 'Track payments and resolve unpaid claims promptly.' },
      ],
    },
    compliance: {
      visible: true,
      heading: 'Privacy & Quality First',
      description: 'Daily work follows HIPAA-aligned privacy practices and current US healthcare billing rules.',
      note: '',
      ctaLabel: 'Free Consultation',
      ctaTo: '/consultation',
    },
  },

  services: {
    page: {
      heroVisible: true,
      heroEyebrow: 'Services',
      heroHeading: 'Core Services',
      heroDescription: 'Everything your clinic needs to handle billing, insurance, and visit notes in one place.',
      ctaVisible: true,
      ctaTitle: 'Need help choosing a service?',
      ctaDescription: 'Book a free call and we will guide you simply.',
      ctaPrimaryLabel: 'Get Started Today',
      ctaPrimaryTo: '/consultation',
    },
    items: SERVICES.map((s) => ({
      ...s,
      features: s.features.map((f, idx) => ({ id: `${s.id}-feat-${idx + 1}`, ...f })),
      workflow: s.workflow.map((w, idx) => ({ id: `${s.id}-wf-${idx + 1}`, ...w })),
      faqs: s.faqs.map((q, idx) => ({ id: `${s.id}-faq-${idx + 1}`, ...q })),
    })),
  },

  whoWeServe: {
    page: {
      heroVisible: true,
      heroEyebrow: 'Who We Serve',
      heroHeading: 'Clinics & Specialties We Support',
      heroDescription: 'Billing and visit-note support shaped around each doctor’s specialty.',
      ctaVisible: true,
      ctaTitle: 'Ready to get started?',
      ctaDescription: 'Request a free review for your clinic specialty.',
      ctaPrimaryLabel: 'Get Started Today',
      ctaPrimaryTo: '/consultation',
    },
    items: SPECIALTIES.map((s) => ({ ...s })),
    consultationSpecialties: CONSULTATION_SPECIALTY_OPTIONS.map((o) => ({ ...o })),
    monthlyRevenueOptions: MONTHLY_REVENUE_OPTIONS.map((o) => ({ ...o })),
    contactSubjects: [...CONTACT_SUBJECT_OPTIONS],
  },

  consultation: {
    eyebrow: 'Free Consultation',
    heading: 'Get a free billing review for your clinic.',
    description: 'Share a few basic details. Our team will reach out to help you reduce rejected bills and save time.',
    formTitle: 'Free Consultation',
    formSubtitle: 'Please do not enter patient medical records in this form.',
    benefitsVisible: true,
    benefits: [
      { id: 'cben-1', icon: 'FileCheck2', title: 'Find Claim Delays', description: 'See where rejections or slow follow-ups cost time.' },
      { id: 'cben-2', icon: 'UserCheck', title: 'Talk to Real Staff', description: 'Friendly billing experts who know your specialty.' },
      { id: 'cben-3', icon: 'Lock', title: 'Free & Private', description: 'No pressure and no commitment required.' },
    ],
  },

  contact: {
    heroVisible: true,
    heroEyebrow: 'Contact',
    heroHeading: 'Get in Touch',
    heroDescription: 'Have a question? Send us a message and our team will reply soon.',
    channelsVisible: true,
    channelsHeading: 'Contact Details',
    mapVisible: true,
    mapTitle: 'Columbus, Indiana Office',
    mapDescription: '2613 Violet Way, Columbus, IN 47201',
    mapEmbedUrl: COMPANY_INFO.mapEmbedUrl,
    formTitle: 'Send a Message',
    formSubtitle: 'Please do not include patient medical records.',
    ctaVisible: true,
    ctaTitle: 'Want a free billing review?',
    ctaDescription: 'Use our quick consultation form to get started.',
    ctaPrimaryLabel: 'Get Started Today',
    ctaPrimaryTo: '/consultation',
  },

  legal: {
    privacy: {
      eyebrow: 'Legal',
      heading: 'Privacy Policy',
      effectiveDate: COMPANY_INFO.effectiveDate,
      entityName: COMPANY_INFO.legalEntity,
      sections: [
        {
          id: 'priv-1',
          heading: '1. Information We Collect',
          body: 'When you fill out a form, we only collect the business details you enter (name, clinic name, email, phone, city, specialty, revenue range, and message) so we can reply to your request.',
          note: '[Have a legal advisor review and update this policy before final launch.]',
        },
        {
          id: 'priv-2',
          heading: '2. No Patient Medical Records',
          body: 'Please never send patient names, diagnoses, or private health records through website forms. Real billing work involving patient data requires a signed Business Associate Agreement (BAA).',
          note: '',
        },
        {
          id: 'priv-3',
          heading: '3. Data Safety',
          body: 'Form entries are saved with login-protected admin access. Using cloud tools alone does not automatically mean HIPAA certification.',
          note: '',
        },
      ],
    },
    terms: {
      eyebrow: 'Legal',
      heading: 'Terms & Conditions',
      effectiveDate: COMPANY_INFO.effectiveDate,
      entityName: COMPANY_INFO.legalEntity,
      sections: [
        {
          id: 'term-1',
          heading: '1. Website Purpose',
          body: 'This website shares general information about Solvuren Healthcare Solutions services. Sending a form message does not start a formal service contract.',
          note: '',
        },
        {
          id: 'term-2',
          heading: '2. Proper Use',
          body: 'Do not misuse forms, attempt unauthorized admin access, or send patient medical records through public forms.',
          note: '',
        },
        {
          id: 'term-3',
          heading: '3. Legal Terms',
          body: '',
          note: '[Add trademark ownership, liability limits, and governing law after legal review.]',
        },
      ],
    },
  },
};

export const CONTENT_DOC_KEYS = Object.keys(DEFAULT_SITE_CONTENT);
