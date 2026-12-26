import {
  CONSULTATION_SPECIALTY_OPTIONS,
  MONTHLY_REVENUE_OPTIONS,
} from '../data/specialties';

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Strips invisible control characters (keeps standard newlines when requested).
 */
export function sanitizeText(value = '', { preserveNewlines = false } = {}) {
  const str = String(value ?? '');
  const stripped = preserveNewlines
    ? str.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    : str.replace(/[\u0000-\u001F\u007F]/g, ' ');
  return preserveNewlines ? stripped.trim() : stripped.replace(/\s+/g, ' ').trim();
}

/**
 * Validates that a link URL is either a safe relative path (blocking // and \)
 * or an explicit http(s) URL (blocking javascript: / data: / vbscript:).
 */
export function isSafeUrl(url = '') {
  const raw = String(url ?? '').trim();
  if (!raw) return false;
  if (raw.startsWith('/')) {
    return !raw.startsWith('//') && !raw.includes('\\');
  }
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Allows only official HTTPS Google Maps embed URLs inside the Contact iframe.
 */
export function isSafeMapEmbedUrl(url = '') {
  const raw = String(url ?? '').trim();
  if (!raw) return false;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return false;
    return (
      (parsed.hostname === 'www.google.com' && parsed.pathname.startsWith('/maps/embed')) ||
      (parsed.hostname === 'maps.google.com' && parsed.pathname.startsWith('/maps'))
    );
  } catch {
    return false;
  }
}

const ALLOWED_REVENUES = new Set(MONTHLY_REVENUE_OPTIONS.map((o) => o.value));
const ALLOWED_SPECIALTIES = new Set(CONSULTATION_SPECIALTY_OPTIONS.map((o) => o.value));

export function normalizePhoneDigits(value = '') {
  return String(value).replace(/\D/g, '');
}

export function isValidPhone(value = '') {
  const digits = normalizePhoneDigits(value);
  return digits.length >= 10 && digits.length <= 15;
}

export function validateConsultationForm(values) {
  const errors = {};

  if (!values.companyName?.trim() || values.companyName.trim().length < 2) {
    errors.companyName = 'Company Name is required (at least 2 characters).';
  } else if (values.companyName.trim().length > 150) {
    errors.companyName = 'Company Name must be 150 characters or fewer.';
  }

  if (!values.monthlyRevenue || !ALLOWED_REVENUES.has(values.monthlyRevenue)) {
    errors.monthlyRevenue = 'Please select monthly revenue range.';
  }

  if (!values.city?.trim() || values.city.trim().length < 2) {
    errors.city = 'City is required.';
  } else if (values.city.trim().length > 120) {
    errors.city = 'City must be 120 characters or fewer.';
  }

  if (!values.firstName?.trim() || values.firstName.trim().length < 1) {
    errors.firstName = 'First Name is required.';
  } else if (values.firstName.trim().length > 80) {
    errors.firstName = 'First Name must be 80 characters or fewer.';
  }

  if (!values.lastName?.trim() || values.lastName.trim().length < 1) {
    errors.lastName = 'Last Name is required.';
  } else if (values.lastName.trim().length > 80) {
    errors.lastName = 'Last Name must be 80 characters or fewer.';
  }

  if (!values.businessEmail?.trim() || !EMAIL_REGEX.test(values.businessEmail.trim())) {
    errors.businessEmail = 'Enter a valid business email address.';
  }

  if (!values.phoneNumber?.trim() || !isValidPhone(values.phoneNumber)) {
    errors.phoneNumber = 'Enter a valid 10-digit US phone number.';
  }

  if (!values.practiceSpecialty || !String(values.practiceSpecialty).trim()) {
    errors.practiceSpecialty = 'Please select your practice specialty.';
  } else if (
    values.allowedSpecialties &&
    !values.allowedSpecialties.includes(values.practiceSpecialty) &&
    !ALLOWED_SPECIALTIES.has(values.practiceSpecialty)
  ) {
    errors.practiceSpecialty = 'Please select a valid practice specialty.';
  }

  if (!values.privacyConsent) {
    errors.privacyConsent = 'You must accept the privacy consent to continue.';
  }

  return errors;
}

export function validateContactForm(values) {
  const errors = {};

  if (!values.name?.trim() || values.name.trim().length < 2) {
    errors.name = 'Full Name is required.';
  } else if (values.name.trim().length > 120) {
    errors.name = 'Full Name must be 120 characters or fewer.';
  }

  if (!values.email?.trim() || !EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!values.phone?.trim() || !isValidPhone(values.phone)) {
    errors.phone = 'Enter a valid phone number (at least 10 digits).';
  }

  if (!values.subject?.trim() || values.subject.trim().length < 2) {
    errors.subject = 'Please select or enter a subject.';
  } else if (values.subject.trim().length > 150) {
    errors.subject = 'Subject must be 150 characters or fewer.';
  }

  if (!values.message?.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  } else if (values.message.trim().length > 2500) {
    errors.message = 'Message must be 2,500 characters or fewer.';
  }

  return errors;
}

/**
 * Generates a lightweight fingerprint in sessionStorage to reduce accidental duplicate submissions
 * within a short time window.
 */
export function buildSubmissionFingerprint(prefix, payload) {
  const normalized = JSON.stringify(payload).toLowerCase().trim();
  let hash = 0;
  for (let i = 0; i < normalized.length; i += 1) {
    hash = (hash << 5) - hash + normalized.charCodeAt(i);
    hash |= 0;
  }
  return `${prefix}:${hash}`;
}
