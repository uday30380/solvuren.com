import {
  CONSULTATION_SPECIALTY_OPTIONS,
  MONTHLY_REVENUE_OPTIONS,
} from '../data/specialties';

export function formatTimestamp(value) {
  if (!value) return '—';
  let date = null;
  if (typeof value?.toDate === 'function') {
    date = value.toDate();
  } else if (value instanceof Date) {
    date = value;
  } else if (typeof value?.seconds === 'number') {
    date = new Date(value.seconds * 1000);
  } else if (typeof value === 'string' || typeof value === 'number') {
    date = new Date(value);
  }
  if (!date || Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

export function getRevenueLabel(value) {
  return MONTHLY_REVENUE_OPTIONS.find((o) => o.value === value)?.label || value || '—';
}

export function getSpecialtyLabel(value) {
  return CONSULTATION_SPECIALTY_OPTIONS.find((o) => o.value === value)?.label || value || '—';
}

export const LEAD_STATUS_OPTIONS = [
  'New',
  'Contacted',
  'Qualified',
  'Scheduled',
  'Closed',
];

export const LEAD_STATUS_STYLES = {
  New: 'bg-teal-tint text-teal-deep border-primary-teal/40',
  Contacted: 'bg-navy-tint text-primary-navy border-navy-soft',
  Qualified: 'bg-surface-white text-teal-deep border-teal-deep',
  Scheduled: 'bg-primary-navy text-on-primary-navy border-primary-navy',
  Closed: 'bg-surface-subtle text-text-secondary border-outline',
};
