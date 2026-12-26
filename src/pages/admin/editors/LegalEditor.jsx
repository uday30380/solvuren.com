import { Plus, Trash2 } from 'lucide-react';
import {
  SaveBar,
  SectionCard,
  TextAreaField,
  TextField,
  uid,
} from '../components/AdminFields';

function LegalDocEditor({ title, doc, onChange }) {
  const sections = Array.isArray(doc.sections) ? doc.sections : [];
  const update = (patch) => onChange({ ...doc, ...patch });

  return (
    <SectionCard
      title={title}
      headerAction={
        <button
          type="button"
          onClick={() =>
            update({
              sections: [
                ...sections,
                {
                  id: uid('leg'),
                  heading: `${sections.length + 1}. New Section`,
                  body: '',
                  note: '',
                },
              ],
            })
          }
          className="inline-flex items-center gap-1 rounded-sm bg-primary-navy px-3 py-1.5 font-label text-label-sm text-white hover:bg-teal-deep"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Add Section</span>
        </button>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TextField label="Eyebrow" value={doc.eyebrow} onChange={(v) => update({ eyebrow: v })} />
        <TextField label="Page Heading" value={doc.heading} onChange={(v) => update({ heading: v })} />
        <TextField
          label="Effective Date"
          value={doc.effectiveDate}
          onChange={(v) => update({ effectiveDate: v })}
        />
        <TextField
          label="Entity Name"
          value={doc.entityName}
          onChange={(v) => update({ entityName: v })}
        />
      </div>

      <div className="flex flex-col gap-3 pt-2 border-t border-outline">
        {sections.map((sec, idx) => (
          <div
            key={sec.id || idx}
            className="rounded-sm border border-outline bg-background-mist/60 p-4 flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-sm text-primary-navy">
                Section {idx + 1}
              </span>
              <button
                type="button"
                onClick={() => update({ sections: sections.filter((_, i) => i !== idx) })}
                className="inline-flex items-center gap-1 rounded-sm border border-error/40 bg-error-container px-2 py-1 font-label text-[12px] text-on-error-container hover:bg-error hover:text-white"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Delete</span>
              </button>
            </div>
            <TextField
              label="Section Heading"
              value={sec.heading}
              onChange={(v) => {
                const next = [...sections];
                next[idx] = { ...sec, heading: v };
                update({ sections: next });
              }}
            />
            <TextAreaField
              label="Body Text"
              value={sec.body}
              rows={4}
              onChange={(v) => {
                const next = [...sections];
                next[idx] = { ...sec, body: v };
                update({ sections: next });
              }}
            />
            <TextAreaField
              label="Highlighted Side Note (optional)"
              value={sec.note}
              rows={2}
              onChange={(v) => {
                const next = [...sections];
                next[idx] = { ...sec, note: v };
                update({ sections: next });
              }}
            />
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

export function LegalEditor({ draft, setDraft, saving, dirty, onSave, onReset }) {
  return (
    <div className="flex flex-col gap-5 pb-16">
      <LegalDocEditor
        title="Privacy Policy (/privacy-policy)"
        doc={draft.privacy || {}}
        onChange={(privacy) => setDraft((prev) => ({ ...prev, privacy }))}
      />
      <LegalDocEditor
        title="Terms & Conditions (/terms)"
        doc={draft.terms || {}}
        onChange={(terms) => setDraft((prev) => ({ ...prev, terms }))}
      />
      <SaveBar saving={saving} dirty={dirty} onSave={onSave} onReset={onReset} />
    </div>
  );
}
