import { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { submitContactInquiry } from '../../firebase/firestore';
import {
  buildSubmissionFingerprint,
  validateContactForm,
} from '../../utils/validation';

const INITIAL_VALUES = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  website: '', // honeypot
};

const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;

export function ContactForm() {
  const { content } = useSiteContent();
  const subjectOptions = Array.isArray(content.whoWeServe.contactSubjects)
    ? content.whoWeServe.contactSubjects
    : [];
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionId, setSubmissionId] = useState('');
  const inFlightRef = useRef(false);

  const handleChange = (field) => (event) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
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

    const fieldErrors = validateContactForm(values);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      setSubmitError('');
      return;
    }

    setErrors({});
    setSubmitError('');

    const fingerprint = buildSubmissionFingerprint('contact', {
      email: values.email,
      subject: values.subject,
      message: values.message,
    });

    try {
      const lastSubmitted = Number(sessionStorage.getItem(fingerprint) || 0);
      if (lastSubmitted && Date.now() - lastSubmitted < DUPLICATE_WINDOW_MS) {
        setSubmitError(
          'A matching inquiry was just submitted. Please wait a couple of minutes before submitting again.'
        );
        return;
      }
    } catch {
      // Ignore storage errors.
    }

    inFlightRef.current = true;
    setIsSubmitting(true);

    try {
      const result = await submitContactInquiry(values);
      if (!result?.id) {
        throw new Error('We could not confirm receipt of your message. Please try again.');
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
      } else {
        setSubmitError(
          err?.message || 'Unable to send your message right now. Please try again shortly.'
        );
      }
    } finally {
      inFlightRef.current = false;
      setIsSubmitting(false);
    }
  };

  const inputBase = (field) =>
    `w-full rounded-sm border bg-surface-white px-4 py-2.5 font-body text-body-md text-text-primary placeholder:text-text-secondary/75 focus:outline-none focus:ring-1 ${
      errors[field]
        ? 'border-error focus:border-error focus:ring-error'
        : 'border-outline focus:border-primary-navy focus:ring-primary-navy'
    }`;

  if (submissionId) {
    return (
      <div
        role="status"
        className="flex flex-col gap-3 rounded-md border border-success bg-success-container p-6 text-on-success-container"
      >
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
          <h3 className="font-headline text-title-lg font-semibold">Message Received</h3>
        </div>
        <p className="font-body text-body-md">
          Thank you, {values.name}. Your inquiry has been logged and our team will respond to{' '}
          <span className="font-semibold">{values.email}</span>.
        </p>
        <p className="font-label text-label-sm">
          Reference ID:{' '}
          <code className="rounded bg-surface-white/80 px-1.5 py-0.5">{submissionId}</code>
        </p>
        <button
          type="button"
          onClick={() => {
            setValues(INITIAL_VALUES);
            setErrors({});
            setSubmissionId('');
          }}
          className="self-start rounded border border-on-success-container px-4 py-2 font-label text-label-md hover:bg-surface-white/60 transition-colors"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      {submitError && (
        <div
          role="alert"
          className="sm:col-span-2 flex items-start gap-3 rounded border border-error bg-error-container p-4 text-on-error-container"
        >
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md">Message could not be sent</span>
            <span className="font-body text-body-sm">{submitError}</span>
          </div>
        </div>
      )}

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">
          Leave this field blank
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={handleChange('website')}
          />
        </label>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-text-primary">Full Name *</span>
        <input
          id="contactName"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Your full name"
          value={values.name}
          onChange={handleChange('name')}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'contactName-error' : undefined}
          className={inputBase('name')}
        />
        {errors.name && (
          <span id="contactName-error" role="alert" className="font-body text-body-sm text-error">
            {errors.name}
          </span>
        )}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-text-primary">Email Address *</span>
        <input
          id="contactEmail"
          name="email"
          type="email"
          required
          inputMode="email"
          autoComplete="email"
          placeholder="you@practice.com"
          value={values.email}
          onChange={handleChange('email')}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'contactEmail-error' : undefined}
          className={inputBase('email')}
        />
        {errors.email && (
          <span id="contactEmail-error" role="alert" className="font-body text-body-sm text-error">
            {errors.email}
          </span>
        )}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-text-primary">Phone Number *</span>
        <input
          id="contactPhone"
          name="phone"
          type="tel"
          required
          inputMode="tel"
          autoComplete="tel"
          placeholder="(555) 234-5678"
          value={values.phone}
          onChange={handleChange('phone')}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? 'contactPhone-error' : undefined}
          className={inputBase('phone')}
        />
        {errors.phone && (
          <span id="contactPhone-error" role="alert" className="font-body text-body-sm text-error">
            {errors.phone}
          </span>
        )}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-text-primary">Subject *</span>
        <select
          id="contactSubject"
          name="subject"
          required
          value={values.subject}
          onChange={handleChange('subject')}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'contactSubject-error' : undefined}
          className={`${inputBase('subject')} pr-10 truncate`}
        >
          <option value="">Select subject</option>
          {subjectOptions.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
        {errors.subject && (
          <span id="contactSubject-error" role="alert" className="font-body text-body-sm text-error">
            {errors.subject}
          </span>
        )}
      </label>

      <label className="sm:col-span-2 flex flex-col gap-1.5">
        <span className="font-label text-label-md text-text-primary">Message *</span>
        <textarea
          id="contactMessage"
          name="message"
          rows={5}
          required
          placeholder="Share your inquiry or billing needs (please do not include protected health information)."
          value={values.message}
          onChange={handleChange('message')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contactMessage-error' : 'contactMessage-hint'}
          className={inputBase('message')}
        />
        <span id="contactMessage-hint" className="font-body text-body-sm text-text-secondary">
          Do not include patient names, medical records, or Protected Health Information (PHI).
        </span>
        {errors.message && (
          <span id="contactMessage-error" role="alert" className="font-body text-body-sm text-error">
            {errors.message}
          </span>
        )}
      </label>

      <div className="sm:col-span-2 pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-sm bg-primary-navy px-6 py-3 font-label text-label-lg text-on-primary-navy hover:bg-teal-deep transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-navy disabled:cursor-not-allowed disabled:opacity-75"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-[18px] w-[18px] animate-spin" aria-hidden="true" />
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <>
              <span>Send Inquiry</span>
              <Send className="h-[18px] w-[18px]" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
