import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Loader2,
  Mail,
  Phone,
  StickyNote,
  Trash2,
  X,
} from 'lucide-react';
import {
  formatTimestamp,
  getRevenueLabel,
  getSpecialtyLabel,
  LEAD_STATUS_OPTIONS,
  LEAD_STATUS_STYLES,
} from '../../utils/formatters';

export function AdminLeadDetail({
  lead,
  type,
  onClose,
  onUpdateStatus,
  onAddNote,
  onRequestDelete,
}) {
  const [status, setStatus] = useState(lead?.status || 'New');
  const [noteText, setNoteText] = useState('');
  const [savingStatus, setSavingStatus] = useState(false);
  const [savingNote, setSavingNote] = useState(false);
  const [actionError, setActionError] = useState('');

  useEffect(() => {
    setStatus(lead?.status || 'New');
    setNoteText('');
    setActionError('');
  }, [lead?.id, lead?.status]);

  if (!lead) return null;

  const isConsultation = type === 'consultations';
  const displayName = isConsultation
    ? `${lead.firstName || ''} ${lead.lastName || ''}`.trim()
    : lead.name || '—';
  const email = isConsultation ? lead.businessEmail : lead.email;
  const phone = isConsultation ? lead.phoneNumber : lead.phone;
  const notes = Array.isArray(lead.notes) ? [...lead.notes].reverse() : [];

  const handleStatusChange = async (nextStatus) => {
    if (nextStatus === status) return;
    setActionError('');
    setSavingStatus(true);
    try {
      await onUpdateStatus(lead.id, nextStatus);
      setStatus(nextStatus);
    } catch (err) {
      setActionError(err?.message || 'Could not update lead status.');
    } finally {
      setSavingStatus(false);
    }
  };

  const handleNoteSubmit = async (e) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    setActionError('');
    setSavingNote(true);
    try {
      await onAddNote(lead.id, noteText.trim());
      setNoteText('');
    } catch (err) {
      setActionError(err?.message || 'Could not save note.');
    } finally {
      setSavingNote(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-primary-navy/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Lead details"
    >
      <div className="flex h-full w-full max-w-xl flex-col bg-white/95 backdrop-blur-xl shadow-2xl border-l border-white/80">
        <div className="flex items-start justify-between gap-4 border-b border-outline px-5 sm:px-6 py-5">
          <div className="flex flex-col gap-1 min-w-0">
            <span className="font-label text-label-sm uppercase tracking-[0.08em] text-teal-deep">
              {isConsultation ? 'Consultation Request' : 'Contact Inquiry'}
            </span>
            <h2 className="font-headline text-headline-md text-primary-navy truncate">
              {isConsultation ? lead.companyName : displayName}
            </h2>
            <span className="font-body text-body-sm text-text-secondary">
              Submitted {formatTimestamp(lead.createdAt)} • Source: {lead.source || 'Website'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lead details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-outline text-text-primary hover:bg-background-mist"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-6 flex flex-col gap-6">
          {actionError && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-sm border border-error/40 bg-error-container p-3 text-on-error-container font-body text-body-sm"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{actionError}</span>
            </div>
          )}

          <div className="rounded-sm border border-outline bg-background-mist/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="font-label text-label-md text-primary-navy">Lead Status</span>
              <span
                className={`inline-flex items-center rounded-sm border px-2.5 py-0.5 font-label text-label-sm ${
                  LEAD_STATUS_STYLES[status] || LEAD_STATUS_STYLES.New
                }`}
              >
                {status}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {savingStatus && (
                <Loader2 className="h-4 w-4 animate-spin text-teal-deep" aria-hidden="true" />
              )}
              <select
                aria-label="Update lead status"
                value={status}
                disabled={savingStatus}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="rounded-sm border border-outline bg-white px-3 py-1.5 font-label text-label-md text-text-primary focus:border-primary-navy focus:outline-none focus:ring-1 focus:ring-primary-navy"
              >
                {LEAD_STATUS_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-sm border border-outline bg-white p-4">
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-sm text-text-secondary">Contact Name</span>
              <span className="font-body text-body-md text-text-primary font-medium">
                {displayName}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-sm text-text-secondary">Document ID</span>
              <code className="font-body text-body-sm text-text-primary break-all">{lead.id}</code>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-sm text-text-secondary">Email</span>
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-1.5 font-body text-body-sm text-teal-deep hover:text-primary-navy break-all"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{email}</span>
              </a>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-sm text-text-secondary">Phone</span>
              <a
                href={`tel:${phone}`}
                className="inline-flex items-center gap-1.5 font-body text-body-sm text-teal-deep hover:text-primary-navy"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{phone}</span>
              </a>
            </div>

            {isConsultation ? (
              <>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-sm text-text-secondary">
                    Monthly Revenue
                  </span>
                  <span className="font-body text-body-md text-text-primary">
                    {getRevenueLabel(lead.monthlyRevenue)}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-sm text-text-secondary">City</span>
                  <span className="font-body text-body-md text-text-primary">
                    {lead.city || '—'}
                  </span>
                </div>
                <div className="sm:col-span-2 flex flex-col gap-0.5">
                  <span className="font-label text-label-sm text-text-secondary">
                    Practice Specialty
                  </span>
                  <span className="font-body text-body-md text-text-primary">
                    {getSpecialtyLabel(lead.practiceSpecialty)}
                  </span>
                </div>
                <div className="sm:col-span-2 flex flex-col gap-0.5">
                  <span className="font-label text-label-sm text-text-secondary">
                    Privacy Consent
                  </span>
                  <span className="font-body text-body-sm text-text-primary">
                    {lead.privacyConsent ? 'Confirmed' : 'Not recorded'}
                  </span>
                </div>
              </>
            ) : (
              <>
                <div className="sm:col-span-2 flex flex-col gap-0.5">
                  <span className="font-label text-label-sm text-text-secondary">Subject</span>
                  <span className="font-body text-body-md text-text-primary font-medium">
                    {lead.subject || '—'}
                  </span>
                </div>
                <div className="sm:col-span-2 flex flex-col gap-1">
                  <span className="font-label text-label-sm text-text-secondary">Message</span>
                  <p className="font-body text-body-md text-text-primary whitespace-pre-wrap rounded-sm bg-background-mist p-3 border border-outline">
                    {lead.message || '—'}
                  </p>
                </div>
              </>
            )}
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <StickyNote className="h-4 w-4 text-teal-deep" aria-hidden="true" />
              <h3 className="font-title text-title-md font-semibold text-primary-navy">
                Internal Follow-Up Notes ({notes.length})
              </h3>
            </div>

            <form onSubmit={handleNoteSubmit} className="flex flex-col gap-2">
              <textarea
                rows={3}
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                maxLength={1000}
                placeholder="Add internal follow-up notes (do not enter patient PHI)..."
                className="w-full rounded-sm border border-outline bg-white px-3.5 py-2.5 font-body text-body-sm text-text-primary placeholder:text-text-secondary focus:border-primary-navy focus:outline-none focus:ring-1 focus:ring-primary-navy"
              />
              <button
                type="submit"
                disabled={savingNote || !noteText.trim()}
                className="self-end inline-flex items-center gap-2 rounded-sm bg-primary-navy px-4 py-2 font-label text-label-md text-white hover:bg-teal-deep transition-colors disabled:cursor-not-allowed disabled:bg-outline disabled:text-text-secondary"
              >
                {savingNote && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                <span>Add Note</span>
              </button>
            </form>

            {notes.length === 0 ? (
              <p className="font-body text-body-sm text-text-secondary rounded-sm border border-dashed border-outline p-4 text-center">
                No follow-up notes recorded yet.
              </p>
            ) : (
              <div className="flex flex-col gap-2.5">
                {notes.map((note) => (
                  <div
                    key={note.id || note.createdAt}
                    className="rounded-sm border border-outline bg-background-mist p-3.5 flex flex-col gap-1"
                  >
                    <p className="font-body text-body-sm text-text-primary whitespace-pre-wrap">
                      {note.text}
                    </p>
                    <span className="font-label text-label-sm text-text-secondary">
                      {note.author} • {formatTimestamp(note.createdAt)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer with Delete action */}
        {typeof onRequestDelete === 'function' && (
          <div className="border-t border-outline px-5 sm:px-6 py-4 bg-background-mist/60 flex items-center justify-between gap-3">
            <span className="font-body text-[12px] text-text-secondary">
              Delete this record permanently from Firestore.
            </span>
            <button
              type="button"
              onClick={() => onRequestDelete(lead)}
              className="inline-flex items-center gap-1.5 rounded-sm border border-error/40 bg-error-container px-3.5 py-2 font-label text-label-sm text-on-error-container hover:bg-error hover:text-white transition-colors shrink-0"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>Delete Lead</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
