import { Plus, Trash2 } from 'lucide-react';
import {
  ImageUploadField,
  SaveBar,
  SectionCard,
  TextAreaField,
  TextField,
  uid,
} from '../components/AdminFields';

function SimpleCardList({ label, items = [], onChange }) {
  const list = Array.isArray(items) ? items : [];
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="font-label text-label-sm uppercase tracking-[0.06em] text-text-secondary">
          {label} ({list.length})
        </span>
        <button
          type="button"
          onClick={() => onChange([...list, { id: uid('ab'), title: 'New Item', description: '' }])}
          className="inline-flex items-center gap-1 rounded-sm border border-primary-teal/50 bg-teal-tint px-2.5 py-1 font-label text-[12px] text-teal-deep hover:bg-primary-teal hover:text-white"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Add Item</span>
        </button>
      </div>
      {list.map((item, idx) => (
        <div
          key={item.id || idx}
          className="rounded-sm border border-outline bg-background-mist/60 p-4 flex flex-col gap-3"
        >
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-primary-navy">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => onChange(list.filter((_, i) => i !== idx))}
              className="inline-flex items-center gap-1 rounded-sm border border-error/40 bg-error-container px-2 py-1 font-label text-[12px] text-on-error-container hover:bg-error hover:text-white"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Delete</span>
            </button>
          </div>
          <TextField
            label="Title"
            value={item.title}
            onChange={(v) => {
              const next = [...list];
              next[idx] = { ...item, title: v };
              onChange(next);
            }}
          />
          <TextAreaField
            label="Description"
            value={item.description}
            rows={2}
            onChange={(v) => {
              const next = [...list];
              next[idx] = { ...item, description: v };
              onChange(next);
            }}
          />
        </div>
      ))}
    </div>
  );
}

export function AboutEditor({ draft, setDraft, saving, dirty, onSave, onReset, onNotify }) {
  const update = (key, patch) =>
    setDraft((prev) => ({ ...prev, [key]: { ...(prev[key] || {}), ...patch } }));

  const hero = draft.hero || {};
  const overview = draft.overview || {};
  const approach = draft.approach || {};
  const workflow = draft.workflow || {};
  const compliance = draft.compliance || {};

  return (
    <div className="flex flex-col gap-5 pb-16">
      <SectionCard
        title="About Hero"
        visible={hero.visible}
        onToggleVisible={(v) => update('hero', { visible: v })}
      >
        <TextField
          label="Eyebrow"
          value={hero.eyebrow}
          onChange={(v) => update('hero', { eyebrow: v })}
        />
        <TextField
          label="Heading"
          value={hero.heading}
          onChange={(v) => update('hero', { heading: v })}
        />
        <TextAreaField
          label="Description"
          value={hero.description}
          rows={3}
          onChange={(v) => update('hero', { description: v })}
        />
        <ImageUploadField
          label="Office Image"
          value={hero.image}
          onChange={(v) => update('hero', { image: v })}
          onNotify={onNotify}
        />
        <TextField
          label="Image Alt Text"
          value={hero.imageAlt}
          onChange={(v) => update('hero', { imageAlt: v })}
        />
      </SectionCard>

      <SectionCard
        title="Company Overview, Mission & Vision"
        visible={overview.visible}
        onToggleVisible={(v) => update('overview', { visible: v })}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Eyebrow"
            value={overview.eyebrow}
            onChange={(v) => update('overview', { eyebrow: v })}
          />
          <TextField
            label="Heading"
            value={overview.heading}
            onChange={(v) => update('overview', { heading: v })}
          />
        </div>
        <TextAreaField
          label="Overview Body"
          value={overview.body}
          rows={3}
          onChange={(v) => update('overview', { body: v })}
        />
        <TextAreaField
          label="Editable Note (optional)"
          value={overview.note}
          rows={2}
          onChange={(v) => update('overview', { note: v })}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-outline">
          <div className="flex flex-col gap-3">
            <TextField
              label="Mission Title"
              value={overview.missionTitle}
              onChange={(v) => update('overview', { missionTitle: v })}
            />
            <TextAreaField
              label="Mission Statement"
              value={overview.missionText}
              rows={3}
              onChange={(v) => update('overview', { missionText: v })}
            />
          </div>
          <div className="flex flex-col gap-3">
            <TextField
              label="Vision Title"
              value={overview.visionTitle}
              onChange={(v) => update('overview', { visionTitle: v })}
            />
            <TextAreaField
              label="Vision Statement"
              value={overview.visionText}
              rows={3}
              onChange={(v) => update('overview', { visionText: v })}
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="Our Approach"
        visible={approach.visible}
        onToggleVisible={(v) => update('approach', { visible: v })}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Eyebrow"
            value={approach.eyebrow}
            onChange={(v) => update('approach', { eyebrow: v })}
          />
          <TextField
            label="Heading"
            value={approach.heading}
            onChange={(v) => update('approach', { heading: v })}
          />
        </div>
        <SimpleCardList
          label="Approach Pillars"
          items={approach.items}
          onChange={(v) => update('approach', { items: v })}
        />
      </SectionCard>

      <SectionCard
        title="Our Workflow"
        visible={workflow.visible}
        onToggleVisible={(v) => update('workflow', { visible: v })}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Eyebrow"
            value={workflow.eyebrow}
            onChange={(v) => update('workflow', { eyebrow: v })}
          />
          <TextField
            label="Heading"
            value={workflow.heading}
            onChange={(v) => update('workflow', { heading: v })}
          />
        </div>
        <SimpleCardList
          label="Workflow Steps"
          items={workflow.items}
          onChange={(v) => update('workflow', { items: v })}
        />
      </SectionCard>

      <SectionCard
        title="Quality & Compliance Panel"
        visible={compliance.visible}
        onToggleVisible={(v) => update('compliance', { visible: v })}
      >
        <TextField
          label="Heading"
          value={compliance.heading}
          onChange={(v) => update('compliance', { heading: v })}
        />
        <TextAreaField
          label="Description"
          value={compliance.description}
          rows={3}
          onChange={(v) => update('compliance', { description: v })}
        />
        <TextAreaField
          label="Compliance Note"
          value={compliance.note}
          rows={2}
          onChange={(v) => update('compliance', { note: v })}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="CTA Label"
            value={compliance.ctaLabel}
            onChange={(v) => update('compliance', { ctaLabel: v })}
          />
          <TextField
            label="CTA Route"
            value={compliance.ctaTo}
            onChange={(v) => update('compliance', { ctaTo: v })}
          />
        </div>
      </SectionCard>

      <SaveBar saving={saving} dirty={dirty} onSave={onSave} onReset={onReset} />
    </div>
  );
}
