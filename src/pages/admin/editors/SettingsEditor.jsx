import { Plus, Trash2 } from 'lucide-react';
import {
  ImageUploadField,
  SaveBar,
  SectionCard,
  TextAreaField,
  TextField,
  uid,
} from '../components/AdminFields';

function LinkListEditor({ title, items = [], onChange, addLabel = 'Add Link' }) {
  const list = Array.isArray(items) ? items : [];
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="font-label text-label-sm uppercase tracking-[0.06em] text-text-secondary">
          {title} ({list.length})
        </span>
        <button
          type="button"
          onClick={() => onChange([...list, { id: uid('lnk'), label: 'New Link', to: '/' }])}
          className="inline-flex items-center gap-1 rounded-sm border border-primary-teal/50 bg-teal-tint px-2.5 py-1 font-label text-[12px] text-teal-deep hover:bg-primary-teal hover:text-white transition-colors"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{addLabel}</span>
        </button>
      </div>
      {list.length === 0 ? (
        <p className="rounded-sm border border-dashed border-outline p-3 font-body text-body-sm text-text-secondary">
          No links — this menu is completely removed from the site.
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {list.map((item, idx) => (
            <div key={item.id || idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
              <input
                type="text"
                placeholder="Label"
                value={item.label || ''}
                onChange={(e) => {
                  const next = [...list];
                  next[idx] = { ...item, label: e.target.value };
                  onChange(next);
                }}
                className="sm:col-span-5 rounded-sm border border-outline bg-white/90 px-3 py-2 font-body text-body-sm"
              />
              <input
                type="text"
                placeholder="/path"
                value={item.to || ''}
                onChange={(e) => {
                  const next = [...list];
                  next[idx] = { ...item, to: e.target.value };
                  onChange(next);
                }}
                className="sm:col-span-6 rounded-sm border border-outline bg-white/90 px-3 py-2 font-body text-body-sm"
              />
              <button
                type="button"
                aria-label="Remove link"
                onClick={() => onChange(list.filter((_, i) => i !== idx))}
                className="sm:col-span-1 inline-flex h-9 w-full sm:w-9 items-center justify-center rounded-sm border border-outline text-error hover:bg-error-container"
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

export function SettingsEditor({ draft, setDraft, saving, dirty, onSave, onReset, onNotify }) {
  const update = (patch) => setDraft((prev) => ({ ...prev, ...patch }));

  return (
    <div className="flex flex-col gap-5 pb-16">
      <SectionCard
        title="Brand Identity & Logos"
        subtitle="Upload your logo images directly to ImgBB or clear a logo URL to fall back to plain typography."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Brand Short Name (Preloader)"
            value={draft.brandShort}
            onChange={(v) => update({ brandShort: v })}
          />
          <TextField
            label="Brand Subtitle (Preloader)"
            value={draft.brandSubtitle}
            onChange={(v) => update({ brandSubtitle: v })}
          />
          <TextField
            label="Full Company Name"
            value={draft.name}
            onChange={(v) => update({ name: v })}
          />
          <TextField
            label="Live Website Domain (.com)"
            value={draft.domain}
            placeholder="https://yourdomain.com"
            hint="Used for canonical SEO URLs, Open Graph, and JSON-LD."
            onChange={(v) => update({ domain: v })}
          />
          <TextField
            label="Legal Entity Name"
            value={draft.legalEntity}
            onChange={(v) => update({ legalEntity: v })}
          />
        </div>
        <div className="grid grid-cols-1 gap-5 pt-2 border-t border-outline">
          <ImageUploadField
            label="Light Surface Logo (Header / Admin)"
            value={draft.logoLightUrl}
            onChange={(v) => update({ logoLightUrl: v })}
            onNotify={onNotify}
          />
          <ImageUploadField
            label="Dark Surface Logo (Footer)"
            value={draft.logoDarkUrl}
            onChange={(v) => update({ logoDarkUrl: v })}
            onNotify={onNotify}
            darkPreview
          />
          <ImageUploadField
            label="Square Emblem Mark (Loading Screen)"
            value={draft.markLightUrl}
            onChange={(v) => update({ markLightUrl: v })}
            onNotify={onNotify}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Contact Information & Business Hours"
        subtitle="Displayed in the footer, Contact page, and Legal pages."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField label="Primary Email (HR)" value={draft.email} onChange={(v) => update({ email: v })} />
          <TextField
            label="Secondary Email"
            value={draft.secondaryEmail}
            onChange={(v) => update({ secondaryEmail: v })}
          />
          <TextField
            label="Privacy Contact Email"
            value={draft.privacyEmail}
            onChange={(v) => update({ privacyEmail: v })}
          />
          <TextField label="Phone" value={draft.phone} onChange={(v) => update({ phone: v })} />
          <TextField
            label="Effective Date (Legal)"
            value={draft.effectiveDate}
            onChange={(v) => update({ effectiveDate: v })}
          />
          <TextField
            label="Address (Footer)"
            value={draft.address}
            onChange={(v) => update({ address: v })}
          />
          <TextField
            label="Address (Contact Page)"
            value={draft.addressDetailed}
            onChange={(v) => update({ addressDetailed: v })}
          />
          <TextField
            label="Business Hours (Footer)"
            value={draft.hours}
            onChange={(v) => update({ hours: v })}
          />
          <TextField
            label="Business Hours (Contact Page)"
            value={draft.hoursDetailed}
            onChange={(v) => update({ hoursDetailed: v })}
          />
        </div>
        <TextAreaField
          label="Footer Summary Text"
          value={draft.summary}
          onChange={(v) => update({ summary: v })}
          rows={2}
        />
      </SectionCard>

      <SectionCard
        title="Header Navigation & CTA"
        subtitle="Add, edit, or delete header links. Toggle off the CTA button to remove it completely."
        visible={draft.headerCtaVisible}
        onToggleVisible={(v) => update({ headerCtaVisible: v })}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Header Button Label"
            value={draft.headerCtaLabel}
            onChange={(v) => update({ headerCtaLabel: v })}
          />
          <TextField
            label="Header Button Route"
            value={draft.headerCtaTo}
            onChange={(v) => update({ headerCtaTo: v })}
          />
        </div>
        <LinkListEditor
          title="Primary Navigation Links"
          items={draft.primaryNav}
          onChange={(v) => update({ primaryNav: v })}
          addLabel="Add Nav Link"
        />
      </SectionCard>

      <SectionCard
        title="Footer Columns & Links"
        subtitle="Toggle footer services list or delete any company/legal link completely."
        visible={draft.footerServicesVisible}
        onToggleVisible={(v) => update({ footerServicesVisible: v })}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            label="Company Column Heading"
            value={draft.footerCompanyHeading}
            onChange={(v) => update({ footerCompanyHeading: v })}
          />
          <TextField
            label="Services Column Heading"
            value={draft.footerServicesHeading}
            onChange={(v) => update({ footerServicesHeading: v })}
          />
          <TextField
            label="Hours & Legal Heading"
            value={draft.footerHoursHeading}
            onChange={(v) => update({ footerHoursHeading: v })}
          />
        </div>
        <TextField
          label="Copyright Suffix Text"
          value={draft.footerCopyrightText}
          onChange={(v) => update({ footerCopyrightText: v })}
        />
        <LinkListEditor
          title="Footer Company Links"
          items={draft.footerCompanyLinks}
          onChange={(v) => update({ footerCompanyLinks: v })}
        />
        <LinkListEditor
          title="Footer Legal Links"
          items={draft.footerLegalLinks}
          onChange={(v) => update({ footerLegalLinks: v })}
        />
      </SectionCard>

      <SaveBar saving={saving} dirty={dirty} onSave={onSave} onReset={onReset} />
    </div>
  );
}
