import { useRef, useState } from 'react';
import {
  AlertTriangle,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ICON_NAMES } from '../../../components/common/IconMap';
import { isImgbbConfigured, uploadImageToImgbb } from '../../../utils/imgbb';

export const glassPanelClass =
  'rounded-lg border border-white/70 bg-white/80 backdrop-blur-md shadow-[0_6px_28px_rgba(0,38,74,0.06)]';

export const fieldInputClass =
  'w-full rounded-sm border border-outline bg-white/90 px-3.5 py-2 font-body text-body-sm text-text-primary placeholder:text-text-secondary/70 focus:border-primary-navy focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary-navy';

export function uid(prefix = 'item') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function TextField({ label, value = '', onChange, placeholder = '', hint = '', type = 'text' }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-label text-label-sm uppercase tracking-[0.06em] text-text-secondary">
        {label}
      </span>
      <input
        type={type}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={fieldInputClass}
      />
      {hint && <span className="font-body text-[12px] text-text-secondary">{hint}</span>}
    </label>
  );
}

export function TextAreaField({ label, value = '', onChange, placeholder = '', rows = 3, hint = '' }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-label text-label-sm uppercase tracking-[0.06em] text-text-secondary">
        {label}
      </span>
      <textarea
        rows={rows}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={fieldInputClass}
      />
      {hint && <span className="font-body text-[12px] text-text-secondary">{hint}</span>}
    </label>
  );
}

export function IconSelectField({ label = 'Icon', value = 'FileText', onChange }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-label text-label-sm uppercase tracking-[0.06em] text-text-secondary">
        {label}
      </span>
      <select
        value={value || 'FileText'}
        onChange={(e) => onChange(e.target.value)}
        className={fieldInputClass}
      >
        {ICON_NAMES.map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}

export function SectionCard({
  title,
  subtitle = '',
  visible,
  onToggleVisible,
  children,
  headerAction = null,
}) {
  const isVisible = visible !== false;

  return (
    <section
      className={`${glassPanelClass} overflow-hidden transition-opacity ${
        !isVisible ? 'opacity-80' : ''
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline/80 px-4 sm:px-6 py-4 bg-white/50">
        <div className="min-w-0">
          <h3 className="font-headline text-title-md font-semibold text-primary-navy flex items-center gap-2">
            <span>{title}</span>
            {typeof visible === 'boolean' && !isVisible && (
              <span className="rounded-sm bg-error-container px-2 py-0.5 font-label text-[11px] uppercase tracking-wider text-on-error-container">
                Hidden on site
              </span>
            )}
          </h3>
          {subtitle && (
            <p className="font-body text-body-sm text-text-secondary mt-0.5">{subtitle}</p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {headerAction}
          {typeof onToggleVisible === 'function' && (
            <button
              type="button"
              onClick={() => onToggleVisible(!isVisible)}
              className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 font-label text-label-sm transition-colors ${
                isVisible
                  ? 'border-outline bg-white text-primary-navy hover:bg-background-mist'
                  : 'border-primary-teal bg-teal-tint text-teal-deep hover:bg-primary-teal hover:text-white'
              }`}
            >
              {isVisible ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Hide Section</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Show Section</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      <div className="p-4 sm:p-6 flex flex-col gap-5">{children}</div>
    </section>
  );
}

export function ImageUploadField({
  label,
  value = '',
  onChange,
  onNotify,
  darkPreview = false,
  hint = 'Uploads directly via ImgBB (no Firebase Storage required).',
}) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const uploaded = await uploadImageToImgbb(file);
      onChange(uploaded.url);
      if (onNotify) onNotify('success', 'Image uploaded to ImgBB. Remember to click Save Changes.');
    } catch (err) {
      const msg = err?.message || 'Image upload failed.';
      setError(msg);
      if (onNotify) onNotify('error', msg);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <span className="font-label text-label-sm uppercase tracking-[0.06em] text-text-secondary">
        {label}
      </span>

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div
          className={`h-20 w-32 shrink-0 rounded-sm border border-outline overflow-hidden flex items-center justify-center ${
            darkPreview ? 'bg-navy-deep' : 'bg-background-mist'
          }`}
        >
          {value ? (
            <img src={value} alt="" className="h-full w-full object-contain p-1" />
          ) : (
            <span className="font-label text-[11px] text-text-secondary">No image</span>
          )}
        </div>

        <div className="flex-1 w-full flex flex-col gap-2">
          <input
            type="text"
            value={value ?? ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste hosted image URL or upload below"
            className={fieldInputClass}
          />
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={handleFile}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading || !isImgbbConfigured}
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-sm bg-primary-navy px-3 py-1.5 font-label text-label-sm text-white hover:bg-teal-deep transition-colors disabled:opacity-50"
            >
              {uploading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  <span>Uploading...</span>
                </>
              ) : (
                <>
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Upload Image (ImgBB)</span>
                </>
              )}
            </button>
            {value && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="inline-flex items-center gap-1 rounded-sm border border-error/40 bg-error-container px-2.5 py-1.5 font-label text-label-sm text-on-error-container hover:bg-error hover:text-white transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Remove</span>
              </button>
            )}
          </div>
          {error && <span className="font-body text-[12px] text-error">{error}</span>}
          {!error && hint && <span className="font-body text-[12px] text-text-secondary">{hint}</span>}
        </div>
      </div>
    </div>
  );
}

export function StringListEditor({ label, items = [], onChange, addLabel = 'Add Item', placeholder = 'Enter item text...' }) {
  const list = Array.isArray(items) ? items : [];

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="font-label text-label-sm uppercase tracking-[0.06em] text-text-secondary">
          {label} ({list.length})
        </span>
        <button
          type="button"
          onClick={() => onChange([...list, ''])}
          className="inline-flex items-center gap-1 rounded-sm border border-primary-teal/50 bg-teal-tint px-2.5 py-1 font-label text-[12px] text-teal-deep hover:bg-primary-teal hover:text-white transition-colors"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{addLabel}</span>
        </button>
      </div>
      {list.length === 0 ? (
        <p className="rounded-sm border border-dashed border-outline px-3 py-3 font-body text-body-sm text-text-secondary">
          No items — this list is removed from the live site.
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {list.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <input
                type="text"
                value={item}
                placeholder={placeholder}
                onChange={(e) => {
                  const next = [...list];
                  next[idx] = e.target.value;
                  onChange(next);
                }}
                className={fieldInputClass}
              />
              <button
                type="button"
                aria-label={`Remove item ${idx + 1}`}
                onClick={() => onChange(list.filter((_, i) => i !== idx))}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-outline text-error hover:bg-error-container transition-colors"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function SaveBar({ saving, onSave, onReset, dirty }) {
  return (
    <div className="sticky bottom-3 z-20 rounded-lg border border-white/80 bg-white/85 backdrop-blur-md shadow-[0_8px_32px_rgba(0,38,74,0.12)] px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3">
      <span className="font-body text-body-sm text-text-secondary">
        {dirty ? 'You have unsaved changes. Click Save to publish live.' : 'All changes synced.'}
      </span>
      <div className="flex items-center gap-2.5 ml-auto">
        {typeof onReset === 'function' && (
          <button
            type="button"
            disabled={saving}
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-sm border border-outline bg-white px-3 py-2 font-label text-label-sm text-text-primary hover:bg-background-mist transition-colors disabled:opacity-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Defaults</span>
          </button>
        )}
        <button
          type="button"
          disabled={saving}
          onClick={onSave}
          className="inline-flex items-center gap-2 rounded-sm bg-primary-navy px-4 py-2 font-label text-label-md text-white hover:bg-teal-deep transition-colors disabled:opacity-60"
        >
          {saving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>Save Changes</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export function ConfirmModal({ open, title, message, confirmLabel = 'Delete', onCancel, onConfirm }) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-primary-navy/40 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="w-full max-w-md rounded-lg border border-white/80 bg-white/95 backdrop-blur-lg p-6 shadow-2xl flex flex-col gap-4">
        <div className="flex items-start gap-3">
          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-error-container text-error">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="font-headline text-title-lg text-primary-navy">{title}</h3>
            <p className="font-body text-body-sm text-text-secondary">{message}</p>
          </div>
        </div>
        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-sm border border-outline bg-white px-4 py-2 font-label text-label-md text-primary-navy hover:bg-background-mist"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-sm bg-error px-4 py-2 font-label text-label-md text-white hover:bg-[#912018]"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export function Toast({ toast, onDismiss }) {
  if (!toast) return null;
  const isErr = toast.type === 'error';
  return (
    <div
      role="status"
      className={`fixed top-5 right-5 z-[90] max-w-sm rounded-md border backdrop-blur-md px-4 py-3 shadow-lg flex items-start gap-3 ${
        isErr
          ? 'border-error/40 bg-error-container/95 text-on-error-container'
          : 'border-primary-teal/50 bg-white/95 text-primary-navy'
      }`}
    >
      <span className="font-body text-body-sm flex-1">{toast.message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="opacity-70 hover:opacity-100"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
