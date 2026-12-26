import { Plus, Trash2 } from 'lucide-react';
import {
  IconSelectField,
  SaveBar,
  SectionCard,
  StringListEditor,
  TextAreaField,
  TextField,
  uid,
} from '../components/AdminFields';

export function SpecialtiesEditor({ draft, setDraft, saving, dirty, onSave, onReset }) {
  const page = draft.page || {};
  const items = Array.isArray(draft.items) ? draft.items : [];
  const consultationSpecialties = Array.isArray(draft.consultationSpecialties)
    ? draft.consultationSpecialties
    : [];

  const updatePage = (patch) =>
    setDraft((prev) => ({ ...prev, page: { ...(prev.page || {}), ...patch } }));

  return (
    <div className="flex flex-col gap-5 pb-16">
      <SectionCard
        title="Who We Serve Page Header & CTA"
        visible={page.heroVisible}
        onToggleVisible={(v) => updatePage({ heroVisible: v })}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Hero Eyebrow"
            value={page.heroEyebrow}
            onChange={(v) => updatePage({ heroEyebrow: v })}
          />
          <TextField
            label="Hero Heading"
            value={page.heroHeading}
            onChange={(v) => updatePage({ heroHeading: v })}
          />
        </div>
        <TextAreaField
          label="Hero Description"
          value={page.heroDescription}
          rows={2}
          onChange={(v) => updatePage({ heroDescription: v })}
        />
        <div className="pt-3 border-t border-outline grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="md:col-span-2 inline-flex items-center gap-2 font-label text-label-sm text-primary-navy">
            <input
              type="checkbox"
              checked={page.ctaVisible !== false}
              onChange={(e) => updatePage({ ctaVisible: e.target.checked })}
              className="rounded-sm border-outline text-primary-navy focus:ring-primary-navy"
            />
            <span>Show Bottom CTA Band on /who-we-serve</span>
          </label>
          <TextField
            label="CTA Title"
            value={page.ctaTitle}
            onChange={(v) => updatePage({ ctaTitle: v })}
          />
          <TextField
            label="CTA Primary Label"
            value={page.ctaPrimaryLabel}
            onChange={(v) => updatePage({ ctaPrimaryLabel: v })}
          />
          <div className="md:col-span-2">
            <TextAreaField
              label="CTA Description"
              value={page.ctaDescription}
              rows={2}
              onChange={(v) => updatePage({ ctaDescription: v })}
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title={`Medical Specialties (${items.length})`}
        subtitle="Add, edit, or delete specialties displayed on /who-we-serve."
        headerAction={
          <button
            type="button"
            onClick={() =>
              setDraft((prev) => ({
                ...prev,
                items: [
                  ...(prev.items || []),
                  {
                    id: uid('spec'),
                    title: 'New Specialty',
                    icon: 'Stethoscope',
                    description: '',
                  },
                ],
              }))
            }
            className="inline-flex items-center gap-1.5 rounded-sm bg-primary-navy px-3 py-1.5 font-label text-label-sm text-white hover:bg-teal-deep"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Specialty</span>
          </button>
        }
      >
        {items.length === 0 ? (
          <p className="rounded-sm border border-dashed border-outline p-4 text-center font-body text-body-sm text-text-secondary">
            All specialties removed — directory is hidden on /who-we-serve.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {items.map((item, idx) => (
              <div
                key={item.id || idx}
                className="rounded-sm border border-outline bg-background-mist/60 p-4 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-sm tabular-nums text-teal-deep">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        items: (prev.items || []).filter((_, i) => i !== idx),
                      }))
                    }
                    className="inline-flex items-center gap-1 rounded-sm border border-error/40 bg-error-container px-2 py-1 font-label text-[12px] text-on-error-container hover:bg-error hover:text-white"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <TextField
                    label="Specialty Title"
                    value={item.title}
                    onChange={(v) => {
                      const next = [...items];
                      next[idx] = { ...item, title: v };
                      setDraft((prev) => ({ ...prev, items: next }));
                    }}
                  />
                  <IconSelectField
                    label="Icon"
                    value={item.icon}
                    onChange={(v) => {
                      const next = [...items];
                      next[idx] = { ...item, icon: v };
                      setDraft((prev) => ({ ...prev, items: next }));
                    }}
                  />
                </div>
                <TextAreaField
                  label="Description"
                  value={item.description}
                  rows={2}
                  onChange={(v) => {
                    const next = [...items];
                    next[idx] = { ...item, description: v };
                    setDraft((prev) => ({ ...prev, items: next }));
                  }}
                />
              </div>
            ))}
          </div>
        )}
      </SectionCard>

      <SectionCard
        title="Form Dropdown Options"
        subtitle="Control options shown inside Consultation and Contact forms."
      >
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm uppercase tracking-[0.06em] text-text-secondary">
              Consultation Specialty Options ({consultationSpecialties.length})
            </span>
            <button
              type="button"
              onClick={() =>
                setDraft((prev) => ({
                  ...prev,
                  consultationSpecialties: [
                    ...(prev.consultationSpecialties || []),
                    { value: uid('opt'), label: 'New Option' },
                  ],
                }))
              }
              className="inline-flex items-center gap-1 rounded-sm border border-primary-teal/50 bg-teal-tint px-2.5 py-1 font-label text-[12px] text-teal-deep"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Option</span>
            </button>
          </div>
          {consultationSpecialties.map((opt, idx) => (
            <div key={opt.value || idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2">
              <input
                type="text"
                placeholder="value-slug"
                value={opt.value}
                onChange={(e) => {
                  const next = [...consultationSpecialties];
                  next[idx] = { ...opt, value: e.target.value };
                  setDraft((prev) => ({ ...prev, consultationSpecialties: next }));
                }}
                className="sm:col-span-4 rounded-sm border border-outline bg-white px-3 py-2 font-body text-body-sm"
              />
              <input
                type="text"
                placeholder="Display Label"
                value={opt.label}
                onChange={(e) => {
                  const next = [...consultationSpecialties];
                  next[idx] = { ...opt, label: e.target.value };
                  setDraft((prev) => ({ ...prev, consultationSpecialties: next }));
                }}
                className="sm:col-span-7 rounded-sm border border-outline bg-white px-3 py-2 font-body text-body-sm"
              />
              <button
                type="button"
                aria-label="Delete option"
                onClick={() =>
                  setDraft((prev) => ({
                    ...prev,
                    consultationSpecialties: consultationSpecialties.filter((_, i) => i !== idx),
                  }))
                }
                className="sm:col-span-1 inline-flex h-9 w-full sm:w-9 items-center justify-center rounded-sm border border-outline text-error hover:bg-error-container"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        <StringListEditor
          label="Contact Form Subjects"
          items={draft.contactSubjects}
          addLabel="Add Subject"
          onChange={(v) => setDraft((prev) => ({ ...prev, contactSubjects: v }))}
        />
      </SectionCard>

      <SaveBar saving={saving} dirty={dirty} onSave={onSave} onReset={onReset} />
    </div>
  );
}
