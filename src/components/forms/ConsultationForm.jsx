import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
} from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { submitConsultation } from '../../firebase/firestore';
import {
  buildSubmissionFingerprint,
  validateConsultationForm,
} from '../../utils/validation';

const INITIAL_VALUES = {
  companyName: '',
  monthlyRevenue: '',
  city: '',
  firstName: '',
  lastName: '',
  businessEmail: '',
  phoneNumber: '',
  practiceSpecialty: '',
  privacyConsent: false,
  website: '', // honeypot
};

const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;

export function ConsultationForm({ compact = false }) {
  const { content } = useSiteContent();
  const revenueOptions = Array.isArray(content.whoWeServe.monthlyRevenueOptions)
    ? content.whoWeServe.monthlyRevenueOptions
    : [];
  const specialtyOptions = Array.isArray(content.whoWeServe.consultationSpecialties)
    ? content.whoWeServe.consultationSpecialties
    : [];
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [hasSummaryError, setHasSummaryError] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionId, setSubmissionId] = useState('');
  const inFlightRef = useRef(false);

  const handleChange = (field) => (event) => {
    const nextValue =
      event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) setSubmitError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (inFlightRef.current) return;

    const fieldErrors = validateConsultationForm({
      ...values,
      allowedSpecialties: specialtyOptions.map((o) => o.value),
    });
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      setHasSummaryError(true);
      setSubmitError('');
      return;
    }

    setErrors({});
    setHasSummaryError(false);
    setSubmitError('');

    const fingerprint = buildSubmissionFingerprint('consultation', {
      companyName: values.companyName,
      businessEmail: values.businessEmail,
      phoneNumber: values.phoneNumber,
      practiceSpecialty: values.practiceSpecialty,
    });

    try {
      const lastSubmitted = Number(sessionStorage.getItem(fingerprint) || 0);
      if (lastSubmitted && Date.now() - lastSubmitted < DUPLICATE_WINDOW_MS) {
        setSubmitError(
          'A matching consultation request was just submitted. Please wait a couple of minutes before submitting again.'
        );
        return;
      }
    } catch {
      // sessionStorage may be unavailable in restricted contexts.
    }

    inFlightRef.current = true;
    setIsSubmitting(true);

    try {
      const result = await submitConsultation(values);
      if (!result?.id) {
        throw new Error('We could not confirm receipt of your request. Please try again.');
      }
      try {
        sessionStorage.setItem(fingerprint, String(Date.now()));
      } catch {
        // Ignore storage errors.
      }
      setSubmissionId(result.id);
    } catch (err) {
      if (err?.fieldErrors) {
        setErrors(err.fieldErrors);
        setHasSummaryError(true);
      } else {
        setSubmitError(
          err?.message ||
            'Unable to submit your consultation request right now. Please try again shortly.'
        );
      }
    } finally {
      inFlightRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setHasSummaryError(false);
    setSubmitError('');
    setSubmissionId('');
  };

  const inputBase = (field, extra = '') =>
    `w-full rounded-sm border bg-surface-white py-2.5 font-body text-body-md text-text-primary placeholder:text-text-secondary/75 focus:outline-none focus:ring-1 ${extra} ${
      errors[field]
        ? 'border-error focus:border-error focus:ring-error'
        : 'border-outline focus:border-primary-navy focus:ring-primary-navy'
    }`;

  if (submissionId) {
    return (
      <div
        role="status"
        className="flex flex-col gap-4 rounded-md border border-success bg-success-container p-6 text-on-success-container"
      >
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
          <h3 className="font-headline text-title-lg font-semibold">
            Consultation Request Received
          </h3>
        </div>
        <p className="font-body text-body-md">
          Thank you, {values.firstName}. Your consultation request for{' '}
          <span className="font-semibold">{values.companyName}</span> has been recorded. Our
          healthcare billing team will follow up at{' '}
          <span className="font-semibold">{values.businessEmail}</span>.
        </p>
        <p className="font-label text-label-sm">
          Reference ID: <code className="rounded bg-surface-white/80 px-1.5 py-0.5">{submissionId}</code>
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="self-start rounded border border-on-success-container px-4 py-2 font-label text-label-md hover:bg-surface-white/60 transition-colors"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`grid grid-cols-1 sm:grid-cols-2 ${compact ? 'gap-3.5' : 'gap-5'}`}
    >
      {/* Validation Error Summary */}
      {hasSummaryError && (
        <div
          role="alert"
          className="sm:col-span-2 flex items-start gap-3 rounded border border-error bg-error-container p-4 text-on-error-container"
        >
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md">Please review the highlighted fields</span>
            <span className="font-body text-body-sm">
              Ensure all required fields, email format, phone number, dropdown selections, and
              privacy consent are completed.
            </span>
          </div>
        </div>
      )}

      {/* Backend / Submission Error Banner */}
      {submitError && (
        <div
          role="alert"
          className="sm:col-span-2 flex items-start gap-3 rounded border border-error bg-error-container p-4 text-on-error-container"
        >
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md">Submission could not be completed</span>
            <span className="font-body text-body-sm">{submitError}</span>
          </div>
        </div>
      )}

      {/* Honeypot field for bot filtering */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="consult-website">
          Leave this field blank
          <input
            id="consult-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={handleChange('website')}
          />
        </label>
      </div>

      {/* Company Name */}
      <label className="sm:col-span-2 flex flex-col gap-1.5">
        <span className="font-label text-label-md text-text-primary">Company Name *</span>
        <input
          id="companyName"
          name="companyName"
          type="text"
          required
          autoComplete="organization"
          placeholder="e.g., Harborview Medical Group"
          value={values.companyName}
          onChange={handleChange('companyName')}
          aria-invalid={Boolean(errors.companyName)}
          aria-describedby={errors.companyName ? 'companyName-error' : undefined}
          className={inputBase('companyName', 'px-4')}
        />
        {errors.companyName && (
          <span id="companyName-error" role="alert" className="font-body text-body-sm text-error">
            {errors.companyName}
          </span>
        )}
      </label>

      {/* Monthly Revenue */}
      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-text-primary">Monthly Revenue *</span>
        <select
          id="monthlyRevenue"
          name="monthlyRevenue"
          required
          value={values.monthlyRevenue}
          onChange={handleChange('monthlyRevenue')}
          aria-invalid={Boolean(errors.monthlyRevenue)}
          aria-describedby={errors.monthlyRevenue ? 'monthlyRevenue-error' : undefined}
          className={inputBase('monthlyRevenue', 'px-4')}
        >
          <option value="">-- Select Monthly Revenue --</option>
          {revenueOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {errors.monthlyRevenue && (
          <span id="monthlyRevenue-error" role="alert" className="font-body text-body-sm text-error">
            {errors.monthlyRevenue}
          </span>
        )}
      </label>

      {/* City */}
      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-text-primary">City *</span>
        <input
          id="city"
          name="city"
          type="text"
          required
          autoComplete="address-level2"
          placeholder="e.g., Austin, TX"
          value={values.city}
          onChange={handleChange('city')}
          aria-invalid={Boolean(errors.city)}
          aria-describedby={errors.city ? 'city-error' : undefined}
          className={inputBase('city', 'px-4')}
        />
        {errors.city && (
          <span id="city-error" role="alert" className="font-body text-body-sm text-error">
            {errors.city}
          </span>
        )}
      </label>

      {/* First Name */}
      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-text-primary">First Name *</span>
        <input
          id="firstName"
          name="firstName"
          type="text"
          required
          autoComplete="given-name"
          placeholder="First name"
          value={values.firstName}
          onChange={handleChange('firstName')}
          aria-invalid={Boolean(errors.firstName)}
          aria-describedby={errors.firstName ? 'firstName-error' : undefined}
          className={inputBase('firstName', 'px-4')}
        />
        {errors.firstName && (
          <span id="firstName-error" role="alert" className="font-body text-body-sm text-error">
            {errors.firstName}
          </span>
        )}
      </label>

      {/* Last Name */}
      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-text-primary">Last Name *</span>
        <input
          id="lastName"
          name="lastName"
          type="text"
          required
          autoComplete="family-name"
          placeholder="Last name"
          value={values.lastName}
          onChange={handleChange('lastName')}
          aria-invalid={Boolean(errors.lastName)}
          aria-describedby={errors.lastName ? 'lastName-error' : undefined}
          className={inputBase('lastName', 'px-4')}
        />
        {errors.lastName && (
          <span id="lastName-error" role="alert" className="font-body text-body-sm text-error">
            {errors.lastName}
          </span>
        )}
      </label>

      {/* Business Email */}
      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-text-primary">Business Email *</span>
        <div className="relative flex items-center">
          <Mail
            className="pointer-events-none absolute left-3.5 h-[18px] w-[18px] text-text-secondary"
            aria-hidden="true"
          />
          <input
            id="businessEmail"
            name="businessEmail"
            type="email"
            required
            inputMode="email"
            autoComplete="email"
            placeholder="name@practice.com"
            value={values.businessEmail}
            onChange={handleChange('businessEmail')}
            aria-invalid={Boolean(errors.businessEmail)}
            aria-describedby={errors.businessEmail ? 'businessEmail-error' : undefined}
            className={inputBase('businessEmail', 'pl-10 pr-4')}
          />
        </div>
        {errors.businessEmail && (
          <span id="businessEmail-error" role="alert" className="font-body text-body-sm text-error">
            {errors.businessEmail}
          </span>
        )}
      </label>

      {/* Phone Number */}
      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-text-primary">Phone Number *</span>
        <div className="relative flex items-center">
          <Phone
            className="pointer-events-none absolute left-3.5 h-[18px] w-[18px] text-text-secondary"
            aria-hidden="true"
          />
          <input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            placeholder="(555) 234-5678"
            value={values.phoneNumber}
            onChange={handleChange('phoneNumber')}
            aria-invalid={Boolean(errors.phoneNumber)}
            aria-describedby={errors.phoneNumber ? 'phoneNumber-error' : undefined}
            className={inputBase('phoneNumber', 'pl-10 pr-4')}
          />
        </div>
        {errors.phoneNumber && (
          <span id="phoneNumber-error" role="alert" className="font-body text-body-sm text-error">
            {errors.phoneNumber}
          </span>
        )}
      </label>

      {/* Practice Specialty */}
      <label className="sm:col-span-2 flex flex-col gap-1.5">
        <span className="font-label text-label-md text-text-primary">Practice Specialty *</span>
        <select
          id="practiceSpecialty"
          name="practiceSpecialty"
          required
          value={values.practiceSpecialty}
          onChange={handleChange('practiceSpecialty')}
          aria-invalid={Boolean(errors.practiceSpecialty)}
          aria-describedby={errors.practiceSpecialty ? 'practiceSpecialty-error' : undefined}
          className={inputBase('practiceSpecialty', 'px-4')}
        >
          <option value="">-- Select Practice Specialty --</option>
          {specialtyOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {errors.practiceSpecialty && (
          <span
            id="practiceSpecialty-error"
            role="alert"
            className="font-body text-body-sm text-error"
          >
            {errors.practiceSpecialty}
          </span>
        )}
      </label>

      {/* Privacy Consent */}
      <div className="sm:col-span-2 flex flex-col gap-1.5 pt-1">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            id="privacyConsent"
            name="privacyConsent"
            type="checkbox"
            required
            checked={values.privacyConsent}
            onChange={handleChange('privacyConsent')}
            aria-invalid={Boolean(errors.privacyConsent)}
            aria-describedby={errors.privacyConsent ? 'privacyConsent-error' : undefined}
            className="mt-1 h-4 w-4 rounded border-outline-strong text-primary-navy focus:ring-primary-navy"
          />
          <span className="font-body text-[13px] leading-snug text-text-secondary">
            I agree to the{' '}
            <Link to="/privacy-policy" className="text-teal-deep underline hover:text-primary-navy">
              Privacy Policy
            </Link>{' '}
            and{' '}
            <Link to="/terms" className="text-teal-deep underline hover:text-primary-navy">
              Terms
            </Link>
            , and confirm no patient medical records are included. *
          </span>
        </label>
        {errors.privacyConsent && (
          <span
            id="privacyConsent-error"
            role="alert"
            className="font-body text-body-sm text-error"
          >
            {errors.privacyConsent}
          </span>
        )}
      </div>

      {/* Submit */}
      <div className="sm:col-span-2 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-primary-navy px-6 py-3.5 font-label text-label-lg text-on-primary-navy transition-colors duration-state-change hover:bg-teal-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-navy disabled:cursor-not-allowed disabled:opacity-75"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-[18px] w-[18px] animate-spin" aria-hidden="true" />
              <span>Submitting Request...</span>
            </>
          ) : (
            <>
              <span>{compact ? 'Submit Now' : 'Request Free Consultation'}</span>
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
