import { Plus, Trash2 } from 'lucide-react';
import {
  IconSelectField,
  SaveBar,
  SectionCard,
  TextAreaField,
  TextField,
  uid,
} from '../components/AdminFields';

export function ConsultationPageEditor({ draft, setDraft, saving, dirty, onSave, onReset }) {
  const update = (patch) => setDraft((prev) => ({ ...prev, ...patch }));
  const benefits = Array.isArray(draft.benefits) ? draft.benefits : [];

  return (
    <div className="flex flex-col gap-5 pb-16">
      <SectionCard
        title="Consultation Page Copy"
        subtitle="Edit heading, description, and form titles shown on /consultation."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField label="Eyebrow" value={draft.eyebrow} onChange={(v) => update({ eyebrow: v })} />
          <TextField label="Form Title" value={draft.formTitle} onChange={(v) => update({ formTitle: v })} />
        </div>
        <TextField label="Main Heading" value={draft.heading} onChange={(v) => update({ heading: v })} />
        <TextAreaField
          label="Description"
          value={draft.description}
          rows={3}
          onChange={(v) => update({ description: v })}
        />
        <TextAreaField
          label="Form Subtitle / Notice"
          value={draft.formSubtitle}
          rows={2}
          onChange={(v) => update({ formSubtitle: v })}
        />
      </SectionCard>

      <SectionCard
        title={`Consultation Benefits (${benefits.length})`}
        visible={draft.benefitsVisible}
        onToggleVisible={(v) => update({ benefitsVisible: v })}
        headerAction={
          <button
            type="button"
            onClick={() =>
              update({
                benefits: [
                  ...benefits,
                  { id: uid('cben'), icon: 'FileCheck2', title: 'New Benefit', description: '' },
                ],
              })
            }
            className="inline-flex items-center gap-1 rounded-sm bg-primary-navy px-3 py-1.5 font-label text-label-sm text-white hover:bg-teal-deep"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add Benefit</span>
          </button>
        }
      >
        {benefits.map((item, idx) => (
          <div
            key={item.id || idx}
            className="rounded-sm border border-outline bg-background-mist/60 p-4 flex flex-col gap-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm text-teal-deep">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => update({ benefits: benefits.filter((_, i) => i !== idx) })}
                className="inline-flex items-center gap-1 rounded-sm border border-error/40 bg-error-container px-2 py-1 font-label text-[12px] text-on-error-container hover:bg-error hover:text-white"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Delete</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <TextField
                label="Title"
                value={item.title}
                onChange={(v) => {
                  const next = [...benefits];
                  next[idx] = { ...item, title: v };
                  update({ benefits: next });
                }}
              />
              <IconSelectField
                value={item.icon}
                onChange={(v) => {
                  const next = [...benefits];
                  next[idx] = { ...item, icon: v };
                  update({ benefits: next });
                }}
              />
            </div>
            <TextAreaField
              label="Description"
              value={item.description}
              rows={2}
              onChange={(v) => {
                const next = [...benefits];
                next[idx] = { ...item, description: v };
                update({ benefits: next });
              }}
            />
          </div>
        ))}
      </SectionCard>

      <SaveBar saving={saving} dirty={dirty} onSave={onSave} onReset={onReset} />
    </div>
  );
}

export function ContactPageEditor({ draft, setDraft, saving, dirty, onSave, onReset }) {
  const update = (patch) => setDraft((prev) => ({ ...prev, ...patch }));

  return (
    <div className="flex flex-col gap-5 pb-16">
      <SectionCard
        title="Contact Hero"
        visible={draft.heroVisible}
        onToggleVisible={(v) => update({ heroVisible: v })}
      >
        <TextField
          label="Hero Eyebrow"
          value={draft.heroEyebrow}
          onChange={(v) => update({ heroEyebrow: v })}
        />
        <TextField
          label="Hero Heading"
          value={draft.heroHeading}
          onChange={(v) => update({ heroHeading: v })}
        />
        <TextAreaField
          label="Hero Description"
          value={draft.heroDescription}
          rows={2}
          onChange={(v) => update({ heroDescription: v })}
        />
      </SectionCard>

      <SectionCard
        title="Office Channels & Form Copy"
        subtitle="Edit email/phone/address/hours inside Site Settings."
        visible={draft.channelsVisible}
        onToggleVisible={(v) => update({ channelsVisible: v })}
      >
        <TextField
          label="Channels Section Heading"
          value={draft.channelsHeading}
          onChange={(v) => update({ channelsHeading: v })}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Form Title"
            value={draft.formTitle}
            onChange={(v) => update({ formTitle: v })}
          />
          <TextField
            label="Form Subtitle"
            value={draft.formSubtitle}
            onChange={(v) => update({ formSubtitle: v })}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Map Section"
        subtitle="Paste a Google Maps embed iframe URL or toggle off to remove the map block completely."
        visible={draft.mapVisible}
        onToggleVisible={(v) => update({ mapVisible: v })}
      >
        <TextField
          label="Placeholder Title"
          value={draft.mapTitle}
          onChange={(v) => update({ mapTitle: v })}
        />
        <TextAreaField
          label="Placeholder Description"
          value={draft.mapDescription}
          rows={2}
          onChange={(v) => update({ mapDescription: v })}
        />
        <TextField
          label="Google Maps Embed URL (optional)"
          value={draft.mapEmbedUrl}
          placeholder="https://www.google.com/maps/embed?pb=..."
          onChange={(v) => update({ mapEmbedUrl: v })}
        />
      </SectionCard>

      <SectionCard
        title="Bottom CTA Band"
        visible={draft.ctaVisible}
        onToggleVisible={(v) => update({ ctaVisible: v })}
      >
        <TextField
          label="Title"
          value={draft.ctaTitle}
          onChange={(v) => update({ ctaTitle: v })}
        />
        <TextAreaField
          label="Description"
          value={draft.ctaDescription}
          rows={2}
          onChange={(v) => update({ ctaDescription: v })}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Button Label"
            value={draft.ctaPrimaryLabel}
            onChange={(v) => update({ ctaPrimaryLabel: v })}
          />
          <TextField
            label="Button Route"
            value={draft.ctaPrimaryTo}
            onChange={(v) => update({ ctaPrimaryTo: v })}
          />
        </div>
      </SectionCard>

      <SaveBar saving={saving} dirty={dirty} onSave={onSave} onReset={onReset} />
    </div>
  );
}
