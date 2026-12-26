export const HOME_SPECIALTIES = [
  { label: 'Primary Care Doctors', icon: 'Stethoscope' },
  { label: 'Heart & Specialty Clinics', icon: 'HeartPulse' },
  { label: 'Bone & Joint / Surgeons', icon: 'Bone' },
  { label: 'Children & Women’s Care', icon: 'Baby' },
  { label: 'Skin Clinics (Dermatology)', icon: 'Sparkles' },
  { label: 'Mental Health Providers', icon: 'Brain' },
  { label: 'Urgent Care Centers', icon: 'Siren' },
  { label: 'Online / Telehealth Doctors', icon: 'Video' },
];

export const SPECIALTIES = [
  {
    id: 'primary-care',
    title: 'Primary Care Physicians',
    icon: 'Stethoscope',
    description:
      'Smooth daily billing for check-ups, preventive visits, ongoing care plans, and high-volume insurance claims.',
  },
  {
    id: 'cardiology',
    title: 'Cardiology & Other Specialists',
    icon: 'HeartPulse',
    description:
      'Careful coding for heart tests, special procedures, and prior insurance approvals for multi-doctor clinics.',
  },
  {
    id: 'dermatology',
    title: 'Dermatology (Skin Clinics)',
    icon: 'Sparkles',
    description:
      'Accurate billing for skin treatments, biopsies, lab work, and procedure modifiers to keep claims clean.',
  },
  {
    id: 'orthopedics',
    title: 'Orthopedics (Bone & Joint)',
    icon: 'Bone',
    description:
      'Tracking surgery follow-up periods, equipment billing, scans, and injury or private insurance claims.',
  },
  {
    id: 'surgery-hospital',
    title: 'Surgeons & Hospitals',
    icon: 'Hospital',
    description:
      'Clear coding for operation reports, multi-step surgeries, and hospital-level unpaid bill follow-up.',
  },
  {
    id: 'pediatrics',
    title: 'Pediatricians (Child Care)',
    icon: 'Baby',
    description:
      'Vaccine billing, regular child check-ups, and fast Medicaid or private insurance coverage checks.',
  },
  {
    id: 'obgyn',
    title: 'OB/GYN (Women’s Health)',
    icon: 'UserCheck',
    description:
      'Simple billing for full pregnancy care packages, follow-up visits, and women’s health procedures.',
  },
  {
    id: 'chiropractic',
    title: 'Chiropractors',
    icon: 'Accessibility',
    description:
      'Spine care coding, insurance visit-limit tracking, clear notes, and friendly patient balance help.',
  },
  {
    id: 'physical-therapy',
    title: 'Physical Therapists',
    icon: 'Activity',
    description:
      'Accurate therapy session unit billing, prior approvals, and on-time claim sending.',
  },
  {
    id: 'mental-health',
    title: 'Mental Health Providers',
    icon: 'Brain',
    description:
      'Counseling session billing, online visit coding, private patient support, and doctor enrollment.',
  },
  {
    id: 'urgent-care',
    title: 'Urgent Care Centers',
    icon: 'Siren',
    description:
      'Fast insurance checks, walk-in visit billing, lab test coding, and steady claim follow-up.',
  },
  {
    id: 'telehealth',
    title: 'Telehealth (Online Care)',
    icon: 'Video',
    description:
      'Correct online visit codes and modifiers across private insurance and Medicare plans.',
  },
];

export const CONSULTATION_SPECIALTY_OPTIONS = [
  { value: 'primary-care', label: 'Primary Care' },
  { value: 'cardiology', label: 'Cardiology & Internal Medicine' },
  { value: 'dermatology', label: 'Dermatology (Skin)' },
  { value: 'orthopedics', label: 'Orthopedics (Bone & Joint)' },
  { value: 'surgery-hospital', label: 'Surgeons & Hospitals' },
  { value: 'pediatrics', label: 'Pediatrics (Child Care)' },
  { value: 'obgyn', label: 'OB/GYN (Women’s Health)' },
  { value: 'chiropractic', label: 'Chiropractic' },
  { value: 'physical-therapy', label: 'Physical Therapy' },
  { value: 'mental-health', label: 'Mental Health' },
  { value: 'urgent-care', label: 'Urgent Care' },
  { value: 'telehealth', label: 'Telehealth (Online Care)' },
  { value: 'other', label: 'Other Multi-Specialty' },
];

export const MONTHLY_REVENUE_OPTIONS = [
  { value: 'under-25k', label: 'Under $25,000' },
  { value: '25k-75k', label: '$25,000 – $75,000' },
  { value: '75k-200k', label: '$75,000 – $200,000' },
  { value: '200k-500k', label: '$200,000 – $500,000' },
  { value: 'over-500k', label: 'Over $500,000' },
];

export const CONTACT_SUBJECT_OPTIONS = [
  'General Question',
  'Medical Billing & Coding',
  'Revenue Cycle Management (RCM)',
  'Insurance Verification & Credentialing',
  'Denial Management & Appeals',
  'Patient Representative Service',
  'Medical Scribe Support',
  'Partnership Inquiry',
];
