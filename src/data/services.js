export const SERVICES = [
  {
    id: 'medical-billing-coding',
    slug: 'medical-billing-coding',
    path: '/services/medical-billing-coding',
    title: 'Medical Billing & Coding',
    shortTitle: 'Medical Billing & Coding',
    cardSubtitle: 'ICD-10, CPT & HCPCS Coding',
    servicesPageSubtitle: 'Clean, error-free bills sent on time',
    icon: 'ReceiptText',
    image: '/images/service_medical_billing.jpg',
    imageAlt: 'Medical coding specialist checking patient billing codes on dual monitors',
    heroDescription:
      'We turn doctor visit notes into accurate medical codes (ICD-10, CPT, and HCPCS) and send clean bills to insurance companies so your clinic gets paid right the first time.',
    cardDescription:
      'Accurate medical coding, careful bill checking, and timely claim submission to reduce rejected bills and protect your clinic income.',
    relatedCardDescription: 'Accurate coding and clean bill preparation.',
    bulletHighlights: [
      'Latest ICD-10, CPT & HCPCS coding',
      'Error-free bill preparation & submission',
      'Coding matched to your medical specialty',
      'Full charge review so no service is missed',
      'Regular updates as insurance rules change',
    ],
    detailHeading: 'Right Codes Mean Faster Payments',
    detailBody:
      'Even a small coding mistake can delay payment for weeks or cause an insurance company to reject a bill. Our team reads every visit note carefully and assigns the exact right codes before the bill ever leaves your clinic.',
    benefits: [
      'Fewer rejected claims and less manual rework for your staff',
      'Every visit, test, and telehealth call is properly billed',
      'Always aligned with current CMS, HIPAA, and insurance guidelines',
    ],
    features: [
      {
        title: 'ICD-10, CPT & HCPCS Coding',
        description:
          'Correct diagnosis, treatment, and supply codes with proper modifiers checked every time.',
      },
      {
        title: 'Clean Bill Submission',
        description:
          'Daily electronic bill sending after careful checks to stop common mistakes early.',
      },
      {
        title: 'Specialty-Focused Coding',
        description:
          'Trained coders who understand primary care, surgery, mental health, and outpatient clinics.',
      },
      {
        title: 'Charge Review & Compliance',
        description:
          'We match daily appointment lists against sent bills so no patient visit goes unbilled.',
      },
    ],
    workflow: [
      {
        phase: 'Step 1',
        title: 'Visit Note Review',
        description:
          'We check the doctor’s visit note to confirm all services and insurance requirements are clear.',
      },
      {
        phase: 'Step 2',
        title: 'Coding & Error Check',
        description:
          'We assign the right medical codes and fix formatting or mismatch errors before sending.',
      },
      {
        phase: 'Step 3',
        title: 'Daily Sending & Tracking',
        description:
          'Clean bills are sent every working day and tracked until the insurance company accepts them.',
      },
    ],
    faqs: [
      {
        question: 'Do we need to change our current clinic software?',
        answer:
          'No. Our team works directly inside your existing EHR or billing software, so your doctors and staff do not have to learn a new tool.',
      },
      {
        question: 'How fast are patient bills sent after a visit?',
        answer:
          'As soon as the doctor signs the visit note, our team codes and sends the bill on a daily schedule so payments are not delayed.',
      },
    ],
    relatedSlugs: ['revenue-cycle-management', 'denial-management', 'medical-scribe'],
    seoDescription:
      'Accurate ICD-10, CPT, and HCPCS medical billing and coding services to help clinics send clean bills, reduce rejections, and receive payments faster.',
  },
  {
    id: 'revenue-cycle-management',
    slug: 'revenue-cycle-management',
    path: '/services/revenue-cycle-management',
    title: 'Revenue Cycle Management (RCM)',
    shortTitle: 'Revenue Cycle Management',
    cardSubtitle: 'Complete Billing Flow',
    servicesPageSubtitle: 'From patient check-in to final payment',
    icon: 'Landmark',
    image: '/images/service_denial_management.jpg',
    imageAlt: 'Healthcare billing manager tracking clinic payments and pending claims',
    heroDescription:
      'We manage the complete payment journey for your clinic — from patient registration and insurance checks to claim tracking, payment entry, and collecting pending dues.',
    cardDescription:
      'Patient check-in checks, insurance verification, claim tracking, payment entry, and daily follow-up on unpaid bills.',
    relatedCardDescription: 'Complete billing, payment entry, and pending A/R follow-up.',
    bulletHighlights: [
      'Patient registration checks',
      'Insurance eligibility verification',
      'Real-time claim sending & tracking',
      'Accurate payment posting (ERA / EOB)',
      'Active follow-up on unpaid bills (A/R)',
    ],
    detailHeading: 'Smooth Money Flow Without Stress',
    detailBody:
      'When front-desk check-in and back-office billing do not match, clinics lose money without even noticing. Solvuren connects every step of your billing cycle so payments come in on time and nothing slips through the cracks.',
    benefits: [
      'Shorter waiting time for insurance payments to reach your bank',
      'Every payment checked line-by-line to catch short payments',
      'Less paperwork and phone work for your clinic reception team',
    ],
    features: [
      {
        title: 'Registration & Insurance Checks',
        description:
          'We verify patient details and active insurance before the appointment starts.',
      },
      {
        title: 'Claim Sending & Tracking',
        description:
          'Every sent bill is tracked closely from submission until the insurer settles it.',
      },
      {
        title: 'Payment Posting',
        description:
          'Insurance payments and patient balances are entered clearly and matched accurately.',
      },
      {
        title: 'Pending Bill Follow-Up (A/R)',
        description:
          'Regular follow-up on 30, 60, and 90+ day unpaid claims so old dues do not become losses.',
      },
    ],
    workflow: [
      {
        phase: 'Step 1',
        title: 'Before the Visit',
        description:
          'Confirm patient details, active insurance coverage, and any required approvals.',
      },
      {
        phase: 'Step 2',
        title: 'Coding & Sending Bills',
        description:
          'Review charges, check for mistakes, and send electronic claims to insurance companies.',
      },
      {
        phase: 'Step 3',
        title: 'Payments & Simple Reports',
        description:
          'Record payments, follow up on unpaid bills, and share easy-to-read monthly reports.',
      },
    ],
    faqs: [
      {
        question: 'Do you follow up with both insurance companies and patients?',
        answer:
          'Yes. We follow up with commercial and government insurance payers and also help answer patient balance questions politely.',
      },
      {
        question: 'How will we know how our clinic payments are doing?',
        answer:
          'We share clear, simple reports showing bills sent, payments received, pending dues, and common rejection reasons.',
      },
    ],
    relatedSlugs: [
      'medical-billing-coding',
      'insurance-verification',
      'patient-representative',
    ],
    seoDescription:
      'End-to-end Revenue Cycle Management (RCM) covering patient registration, insurance checks, claim submission, payment posting, and unpaid bill follow-up.',
  },
  {
    id: 'insurance-verification',
    slug: 'insurance-verification',
    path: '/services/insurance-verification',
    title: 'Insurance Verification & Credentialing',
    shortTitle: 'Insurance Verification & Credentialing',
    cardSubtitle: 'Coverage & Doctor Enrollment',
    servicesPageSubtitle: 'Verify insurance before every visit',
    icon: 'IdCard',
    image: '/images/hero_healthcare_admin.jpg',
    imageAlt: 'Healthcare team checking insurance coverage and doctor enrollment records',
    heroDescription:
      'We verify patient insurance coverage before the visit and handle doctor enrollment and renewals with insurance companies so claims are never stopped by paperwork gaps.',
    cardDescription:
      'Doctor enrollment, renewal tracking, insurance plan paperwork, and checking patient coverage before appointments.',
    relatedCardDescription: 'Patient coverage checks and doctor payer enrollment.',
    bulletHighlights: [
      'New doctor enrollment with insurers',
      'Pre-visit insurance coverage checks',
      'Credentialing & license tracking',
      'Timely re-credentialing renewals',
      'Organized insurance contract records',
    ],
    detailHeading: 'Stop Claim Rejections Before the Patient Arrives',
    detailBody:
      'If a patient’s insurance is inactive or a doctor’s registration expires, payments can stop for months. Solvuren handles Medicare, Medicaid, and private insurance registrations and checks patient benefits ahead of every appointment.',
    benefits: [
      'New doctors get approved to bill insurance companies faster',
      'CAQH profiles and renewal dates tracked on time so coverage never lapses',
      'Front-desk staff know co-pay, deductible, and prior-approval needs early',
    ],
    features: [
      {
        title: 'Provider Enrollment',
        description:
          'Complete applications for Medicare, Medicaid, and private insurance networks.',
      },
      {
        title: 'Insurance Eligibility Checks',
        description:
          'Check active plans, visit limits, co-pays, and required approvals before the visit.',
      },
      {
        title: 'Credentialing & Renewals',
        description:
          'Keep CAQH, NPI, licenses, and insurance files updated without missing deadlines.',
      },
      {
        title: 'Contract Tracking',
        description:
          'Clear tracking of approved rates, active dates, and insurance agreements.',
      },
    ],
    workflow: [
      {
        phase: 'Step 1',
        title: 'Document Check',
        description:
          'We gather and check doctor licenses, insurance certificates, and NPI / PECOS details.',
      },
      {
        phase: 'Step 2',
        title: 'Application & Follow-Up',
        description:
          'We send complete enrollment forms and follow up regularly with each insurance company.',
      },
      {
        phase: 'Step 3',
        title: 'Renewals & Daily Checks',
        description:
          'We monitor renewal dates and check patient insurance before scheduled visits.',
      },
    ],
    faqs: [
      {
        question: 'Do you handle Medicare, Medicaid, and private insurance plans?',
        answer:
          'Yes. We manage PECOS, state Medicaid portals, CAQH updates, and commercial insurance registrations.',
      },
      {
        question: 'When do you check a patient’s insurance coverage?',
        answer:
          'We check active coverage and approval rules before the scheduled visit so your reception desk has clear details ready.',
      },
    ],
    relatedSlugs: [
      'revenue-cycle-management',
      'medical-billing-coding',
      'denial-management',
    ],
    seoDescription:
      'Reliable insurance eligibility verification, doctor credentialing, re-credentialing, and payer enrollment services for US healthcare clinics.',
  },
  {
    id: 'denial-management',
    slug: 'denial-management',
    path: '/services/denial-management',
    title: 'Denial Management & Appeals',
    shortTitle: 'Denial Management & Appeals',
    cardSubtitle: 'Fix & Recover Rejected Claims',
    servicesPageSubtitle: 'Turn rejected bills into paid claims',
    icon: 'Gavel',
    image: '/images/service_denial_management.jpg',
    imageAlt: 'Billing specialist reviewing rejected claims and preparing appeal documents',
    heroDescription:
      'When an insurance company rejects or underpays a bill, we find the exact reason, fix the error, send an appeal on time, and follow up until the claim is settled.',
    cardDescription:
      'Checking bills before sending, finding why claims were rejected, fixing mistakes, sending appeals, and calling insurers.',
    relatedCardDescription: 'Find rejection causes, fix errors, and send timely appeals.',
    bulletHighlights: [
      'Pre-submission error checking',
      'Clear root-cause denial review',
      'Fast corrected claim resubmission',
      'Well-documented insurance appeals',
      'Regular follow-up with insurers',
    ],
    detailHeading: 'Recover Money Your Clinic Already Earned',
    detailBody:
      'Ignored rejections slowly eat into your clinic’s earnings. Instead of writing off valid treatments, Solvuren checks every denied bill, corrects missing or wrong details, and follows up directly with insurers before deadlines expire.',
    benefits: [
      'Spot repeated billing errors and stop them from happening again',
      'Appeals sent on time with proper supporting doctor notes',
      'Direct phone follow-up to question short or unfair payments',
    ],
    features: [
      {
        title: 'Claim Scrubbing',
        description:
          'Checking bills before sending to catch modifier, code, and patient detail errors.',
      },
      {
        title: 'Denial Reason Review',
        description:
          'Sorting every rejection code so we fix the real cause upstream.',
      },
      {
        title: 'Corrections & Appeals',
        description:
          'Resending fixed claims and writing clear appeal letters within insurer deadlines.',
      },
      {
        title: 'Insurance Follow-Up',
        description:
          'Calling and tracking every open case until the insurer gives a final payment decision.',
      },
    ],
    workflow: [
      {
        phase: 'Step 1',
        title: 'Sort by Urgency',
        description:
          'We log every rejected bill and work first on high-value claims with close deadlines.',
      },
      {
        phase: 'Step 2',
        title: 'Fix & Send Appeal',
        description:
          'We collect needed notes, correct any code errors, and submit a complete appeal packet.',
      },
      {
        phase: 'Step 3',
        title: 'Prevent Repeat Issues',
        description:
          'We track results and update our checking rules so the same mistake does not repeat.',
      },
    ],
    faqs: [
      {
        question: 'Can you help recover old unpaid or rejected claims?',
        answer:
          'Yes. We review your pending backlog and prioritize claims that are still inside each insurance company’s deadline window.',
      },
      {
        question: 'How do you stop the same rejections from coming back?',
        answer:
          'We share simple monthly feedback showing the top rejection reasons and tighten our pre-submission checks.',
      },
    ],
    relatedSlugs: [
      'medical-billing-coding',
      'revenue-cycle-management',
      'insurance-verification',
    ],
    seoDescription:
      'Proactive denial management, claim scrubbing, corrected resubmissions, and timely insurance appeals to recover unpaid healthcare revenue.',
  },
  {
    id: 'patient-representative',
    slug: 'patient-representative',
    path: '/services/patient-representative',
    title: 'Patient Representative Service',
    shortTitle: 'Patient Representative Service',
    cardSubtitle: 'Friendly Patient Billing Help',
    servicesPageSubtitle: 'Clear answers for patient billing questions',
    icon: 'MessagesSquare',
    image: '/images/service_patient_support.jpg',
    imageAlt: 'Friendly patient billing representative speaking clearly on headset',
    heroDescription:
      'Medical bills and insurance statements often confuse patients. Our polite team gives one-on-one help, explains every charge in simple words, and takes pressure off your front desk.',
    cardDescription:
      'Polite one-on-one billing support, clear charge explanations, solving billing doubts, and calling insurers for patients.',
    relatedCardDescription: 'Friendly one-on-one billing support for patients.',
    bulletHighlights: [
      'One-on-one patient billing help',
      'Simple explanation of medical charges',
      'Insurance follow-up when issues arise',
      'Calm dispute review & resolution',
      'More time for your reception staff',
    ],
    detailHeading: 'Clear Explanations Build Patient Trust',
    detailBody:
      'Patients often call clinics worried because they do not understand insurance statements (EOBs). Solvuren gives patients a friendly, trained point of contact who explains charges clearly, checks mistakes, and speaks directly with insurance companies.',
    benefits: [
      'Fewer stressful billing calls for your clinic receptionists',
      'Happier patients who understand what they owe and why',
      'Strict privacy and respectful care during every conversation',
    ],
    features: [
      {
        title: 'Billing Assistance',
        description:
          'Personal guidance for patient bills, remaining balances, and payment questions.',
      },
      {
        title: 'Simple Charge Explanations',
        description:
          'Easy-to-understand walkthroughs of treatments, co-pays, and deductibles.',
      },
      {
        title: 'Insurance Follow-Up',
        description:
          'Speaking with insurance companies when patients spot coverage or EOB errors.',
      },
      {
        title: 'Dispute Resolution',
        description:
          'Carefully checking questioned bills and helping send corrected claims when needed.',
      },
    ],
    workflow: [
      {
        phase: 'Step 1',
        title: 'Understand the Question',
        description:
          'We verify the patient safely and review the bill and insurance statement together.',
      },
      {
        phase: 'Step 2',
        title: 'Explain or Call Insurer',
        description:
          'We answer in simple words, or contact the insurance company if an adjustment is needed.',
      },
      {
        phase: 'Step 3',
        title: 'Close & Record',
        description:
          'Every outcome is recorded clearly inside your clinic system for full transparency.',
      },
    ],
    faqs: [
      {
        question: 'How does this help our clinic front-desk team?',
        answer:
          'Billing calls go directly to Solvuren representatives, freeing your receptionists to focus on checking in patients smoothly.',
      },
      {
        question: 'Can you help fix insurance errors reported by a patient?',
        answer:
          'Yes. If a patient notices a possible billing or insurance mistake, we check it and follow up directly with the insurer.',
      },
    ],
    relatedSlugs: [
      'revenue-cycle-management',
      'denial-management',
      'insurance-verification',
    ],
    seoDescription:
      'Friendly patient representative billing support that explains medical bills in plain language, resolves disputes, and handles insurance follow-ups.',
  },
  {
    id: 'medical-scribe',
    slug: 'medical-scribe',
    path: '/services/medical-scribe',
    title: 'Medical Scribe',
    shortTitle: 'Medical Scribe',
    cardSubtitle: 'Real-Time Visit Notes',
    servicesPageSubtitle: 'Keep doctors focused on patients, not typing',
    icon: 'FilePenLine',
    image: '/images/service_medical_scribe.jpg',
    imageAlt: 'Doctor and medical scribe reviewing patient notes together on tablet',
    heroDescription:
      'Trained medical scribes prepare accurate patient visit notes inside your EMR during appointments — saving doctors hours of computer typing every day.',
    cardDescription:
      'Real-time EMR note typing and clean visit record preparation so doctors stay focused on patients instead of keyboards.',
    relatedCardDescription: 'Real-time EMR notes that save doctors hours of typing.',
    bulletHighlights: [
      'Real-time visit documentation',
      'Works inside your EMR software',
      'Structured clinical notes ready to sign',
      'Accurate details that help billing',
      'Strict privacy and data safety',
    ],
    detailHeading: 'More Time With Patients, Less Late-Night Typing',
    detailBody:
      'Doctors spend too many hours typing notes after clinic hours. Our medical scribes capture visit details accurately in your preferred format, making notes faster to review and giving coders the clear details needed for clean billing.',
    benefits: [
      'More eye contact with patients and less stress or burnout for doctors',
      'Complete, neat visit notes that support accurate medical billing',
      'Strict access controls to keep patient information private',
    ],
    features: [
      {
        title: 'Real-Time Documentation',
        description:
          'Live visit note support matched comfortably to your doctor’s daily pace.',
      },
      {
        title: 'EMR System Support',
        description:
          'Works smoothly inside popular US Electronic Medical Record platforms and templates.',
      },
      {
        title: 'Visit Note Preparation',
        description:
          'Clear drafts of history, exam, and care plan ready for quick doctor sign-off.',
      },
      {
        title: 'Privacy & Safety',
        description:
          'Role-based access and strict confidentiality rules on every patient record.',
      },
    ],
    workflow: [
      {
        phase: 'Step 1',
        title: 'Match Doctor Style',
        description:
          'We learn each doctor’s preferred EMR templates, shortcuts, and note style.',
      },
      {
        phase: 'Step 2',
        title: 'Capture Visit Notes',
        description:
          'Accurate clinical notes are prepared neatly during the patient visit.',
      },
      {
        phase: 'Step 3',
        title: 'Doctor Sign-Off & Billing',
        description:
          'Finished notes wait cleanly for fast doctor approval and smooth billing handoff.',
      },
    ],
    faqs: [
      {
        question: 'Can scribes work part-time or only on busy clinic days?',
        answer:
          'Yes. You can choose full-time, part-time, or selected clinic days to match your doctor’s schedule.',
      },
      {
        question: 'How does a medical scribe help medical billing?',
        answer:
          'Clear, complete visit notes give coders the exact details needed to bill correctly the first time without extra follow-up questions.',
      },
    ],
    relatedSlugs: [
      'medical-billing-coding',
      'revenue-cycle-management',
      'patient-representative',
    ],
    seoDescription:
      'Real-time remote medical scribe and EMR documentation services that reduce doctor typing burnout and support clean medical billing.',
  },
];

export function getServiceBySlug(slug) {
  return SERVICES.find((s) => s.slug === slug) || null;
}

export function getRelatedServices(slugs = []) {
  return slugs.map((slug) => getServiceBySlug(slug)).filter(Boolean);
}
