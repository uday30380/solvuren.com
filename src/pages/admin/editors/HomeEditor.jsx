import { Plus, Trash2 } from 'lucide-react';
import {
  IconSelectField,
  ImageUploadField,
  SaveBar,
  SectionCard,
  StringListEditor,
  TextAreaField,
  TextField,
  uid,
} from '../components/AdminFields';

function CardArrayEditor({ title, items = [], onChange, withIcon = false, defaultItem }) {
  const list = Array.isArray(items) ? items : [];
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="font-label text-label-sm uppercase tracking-[0.06em] text-text-secondary">
          {title} ({list.length})
        </span>
        <button
          type="button"
          onClick={() => onChange([...list, { id: uid('itm'), ...defaultItem }])}
          className="inline-flex items-center gap-1 rounded-sm border border-primary-teal/50 bg-teal-tint px-2.5 py-1 font-label text-[12px] text-teal-deep hover:bg-primary-teal hover:text-white transition-colors"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Add Item</span>
        </button>
      </div>
      {list.length === 0 ? (
        <p className="rounded-sm border border-dashed border-outline p-3 font-body text-body-sm text-text-secondary">
          Empty — removed from the live homepage.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {list.map((item, idx) => (
            <div
              key={item.id || idx}
              className="rounded-sm border border-outline bg-background-mist/60 p-4 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-primary-navy">
                  Item {String(idx + 1).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => onChange(list.filter((_, i) => i !== idx))}
                  className="inline-flex items-center gap-1 rounded-sm border border-error/40 bg-error-container px-2 py-1 font-label text-[12px] text-on-error-container hover:bg-error hover:text-white transition-colors"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Delete</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {withIcon && (
                  <IconSelectField
                    value={item.icon}
                    onChange={(v) => {
                      const next = [...list];
                      next[idx] = { ...item, icon: v };
                      onChange(next);
                    }}
                  />
                )}
                {'label' in item && (
                  <TextField
                    label="Phase / Label"
                    value={item.label}
                    onChange={(v) => {
                      const next = [...list];
                      next[idx] = { ...item, label: v };
                      onChange(next);
                    }}
                  />
                )}
                <TextField
                  label="Title"
                  value={item.title}
                  onChange={(v) => {
                    const next = [...list];
                    next[idx] = { ...item, title: v };
                    onChange(next);
                  }}
                />
              </div>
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
      )}
    </div>
  );
}

export function HomeEditor({ draft, setDraft, saving, dirty, onSave, onReset, onNotify }) {
  const updateSection = (key, patch) =>
    setDraft((prev) => ({ ...prev, [key]: { ...(prev[key] || {}), ...patch } }));

  const hero = draft.hero || {};
  const standards = draft.standards || {};
  const whyChoose = draft.whyChoose || {};
  const staffing = draft.staffing || {};
  const servicesSection = draft.servicesSection || {};
  const process = draft.process || {};
  const specialtiesSection = draft.specialtiesSection || {};
  const security = draft.security || {};
  const cta = draft.cta || {};

  return (
    <div className="flex flex-col gap-5 pb-16">
      <SectionCard
        title="Hero Section"
        subtitle="Top banner, headline, CTAs, baseline items, and hero photo."
        visible={hero.visible}
        onToggleVisible={(v) => updateSection('hero', { visible: v })}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Eyebrow"
            value={hero.eyebrow}
            onChange={(v) => updateSection('hero', { eyebrow: v })}
          />
          <TextField
            label="Image Caption"
            value={hero.imageCaption}
            onChange={(v) => updateSection('hero', { imageCaption: v })}
          />
        </div>
        <TextField
          label="Main Headline (H1)"
          value={hero.heading}
          onChange={(v) => updateSection('hero', { heading: v })}
        />
        <TextAreaField
          label="Description"
          value={hero.description}
          rows={3}
          onChange={(v) => updateSection('hero', { description: v })}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <TextField
            label="Primary Button Text"
            value={hero.primaryCtaLabel}
            onChange={(v) => updateSection('hero', { primaryCtaLabel: v })}
          />
          <TextField
            label="Primary Button Route"
            value={hero.primaryCtaTo}
            onChange={(v) => updateSection('hero', { primaryCtaTo: v })}
          />
          <TextField
            label="Secondary Button Text"
            value={hero.secondaryCtaLabel}
            onChange={(v) => updateSection('hero', { secondaryCtaLabel: v })}
          />
          <TextField
            label="Secondary Button Route"
            value={hero.secondaryCtaTo}
            onChange={(v) => updateSection('hero', { secondaryCtaTo: v })}
          />
        </div>
        <StringListEditor
          label="Hero Baseline Highlights"
          items={hero.highlights}
          onChange={(v) => updateSection('hero', { highlights: v })}
          addLabel="Add Highlight"
        />
        <ImageUploadField
          label="Hero Photograph"
          value={hero.image}
          onChange={(v) => updateSection('hero', { image: v })}
          onNotify={onNotify}
        />
        <TextField
          label="Hero Image Alt Text"
          value={hero.imageAlt}
          onChange={(v) => updateSection('hero', { imageAlt: v })}
        />
      </SectionCard>

      <SectionCard
        title="Operating Standards Strip"
        subtitle="Four-column horizontal commitment strip below the hero."
        visible={standards.visible}
        onToggleVisible={(v) => updateSection('standards', { visible: v })}
      >
        <CardArrayEditor
          title="Standards"
          items={standards.items}
          withIcon
          defaultItem={{ icon: 'FileCheck2', title: 'New Standard', description: '' }}
          onChange={(v) => updateSection('standards', { items: v })}
        />
      </SectionCard>

      <SectionCard
        title="Why Choose Solvuren"
        subtitle="Left intro column and right numbered editorial list."
        visible={whyChoose.visible}
        onToggleVisible={(v) => updateSection('whyChoose', { visible: v })}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Eyebrow"
            value={whyChoose.eyebrow}
            onChange={(v) => updateSection('whyChoose', { eyebrow: v })}
          />
          <TextField
            label="Link Label"
            value={whyChoose.linkLabel}
            onChange={(v) => updateSection('whyChoose', { linkLabel: v })}
          />
        </div>
        <TextField
          label="Heading"
          value={whyChoose.heading}
          onChange={(v) => updateSection('whyChoose', { heading: v })}
        />
        <TextAreaField
          label="Description"
          value={whyChoose.description}
          rows={3}
          onChange={(v) => updateSection('whyChoose', { description: v })}
        />
        <CardArrayEditor
          title="Why Choose Points"
          items={whyChoose.items}
          defaultItem={{ title: 'New Advantage', description: '' }}
          onChange={(v) => updateSection('whyChoose', { items: v })}
        />
      </SectionCard>

      <SectionCard
        title="Certified Medical Coding Staffing & Consulting"
        subtitle="Staffing headline, key benefits cards, and coding specialty tags."
        visible={staffing.visible}
        onToggleVisible={(v) => updateSection('staffing', { visible: v })}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Eyebrow"
            value={staffing.eyebrow}
            onChange={(v) => updateSection('staffing', { eyebrow: v })}
          />
          <TextField
            label="Button Text"
            value={staffing.ctaLabel}
            onChange={(v) => updateSection('staffing', { ctaLabel: v })}
          />
        </div>
        <TextField
          label="Heading"
          value={staffing.heading}
          onChange={(v) => updateSection('staffing', { heading: v })}
        />
        <TextAreaField
          label="Description"
          value={staffing.description}
          rows={3}
          onChange={(v) => updateSection('staffing', { description: v })}
        />
        <StringListEditor
          label="Coding Specialty Tags"
          items={staffing.specialties}
          onChange={(v) => updateSection('staffing', { specialties: v })}
          addLabel="Add Specialty Tag"
        />
        <CardArrayEditor
          title="Key Benefits"
          items={staffing.items}
          withIcon
          defaultItem={{ icon: 'BadgeCheck', title: 'New Benefit', description: '' }}
          onChange={(v) => updateSection('staffing', { items: v })}
        />
      </SectionCard>

      <SectionCard
        title="Core Services Section Heading"
        subtitle="Edit or remove individual service cards inside the Services tab."
        visible={servicesSection.visible}
        onToggleVisible={(v) => updateSection('servicesSection', { visible: v })}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Eyebrow"
            value={servicesSection.eyebrow}
            onChange={(v) => updateSection('servicesSection', { eyebrow: v })}
          />
          <TextField
            label="Link Label"
            value={servicesSection.linkLabel}
            onChange={(v) => updateSection('servicesSection', { linkLabel: v })}
          />
        </div>
        <TextField
          label="Heading"
          value={servicesSection.heading}
          onChange={(v) => updateSection('servicesSection', { heading: v })}
        />
        <TextAreaField
          label="Description"
          value={servicesSection.description}
          rows={2}
          onChange={(v) => updateSection('servicesSection', { description: v })}
        />
      </SectionCard>

      <SectionCard
        title="Process Timeline"
        subtitle="Horizontal workflow rail showing onboarding phases."
        visible={process.visible}
        onToggleVisible={(v) => updateSection('process', { visible: v })}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Eyebrow"
            value={process.eyebrow}
            onChange={(v) => updateSection('process', { eyebrow: v })}
          />
          <TextField
            label="Heading"
            value={process.heading}
            onChange={(v) => updateSection('process', { heading: v })}
          />
        </div>
        <CardArrayEditor
          title="Workflow Steps"
          items={process.steps}
          defaultItem={{ label: 'Phase', title: 'New Step', description: '' }}
          onChange={(v) => updateSection('process', { steps: v })}
        />
      </SectionCard>

      <SectionCard
        title="Home Specialties Directory"
        subtitle="Quick-access specialty grid displayed on the homepage."
        visible={specialtiesSection.visible}
        onToggleVisible={(v) => updateSection('specialtiesSection', { visible: v })}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            label="Eyebrow"
            value={specialtiesSection.eyebrow}
            onChange={(v) => updateSection('specialtiesSection', { eyebrow: v })}
          />
          <TextField
            label="Heading"
            value={specialtiesSection.heading}
            onChange={(v) => updateSection('specialtiesSection', { heading: v })}
          />
          <TextField
            label="Link Label"
            value={specialtiesSection.linkLabel}
            onChange={(v) => updateSection('specialtiesSection', { linkLabel: v })}
          />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm uppercase tracking-[0.06em] text-text-secondary">
              Specialty Tiles ({(specialtiesSection.items || []).length})
            </span>
            <button
              type="button"
              onClick={() =>
                updateSection('specialtiesSection', {
                  items: [
                    ...(specialtiesSection.items || []),
                    { id: uid('hspec'), label: 'New Specialty', icon: 'Stethoscope' },
                  ],
                })
              }
              className="inline-flex items-center gap-1 rounded-sm border border-primary-teal/50 bg-teal-tint px-2.5 py-1 font-label text-[12px] text-teal-deep hover:bg-primary-teal hover:text-white"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Specialty Tile</span>
            </button>
          </div>
          {(specialtiesSection.items || []).map((item, idx) => (
            <div key={item.id || idx} className="flex items-center gap-2">
              <input
                type="text"
                value={item.label}
                onChange={(e) => {
                  const next = [...(specialtiesSection.items || [])];
                  next[idx] = { ...item, label: e.target.value };
                  updateSection('specialtiesSection', { items: next });
                }}
                className="flex-1 rounded-sm border border-outline bg-white/90 px-3 py-2 font-body text-body-sm"
              />
              <button
                type="button"
                aria-label="Delete specialty tile"
                onClick={() =>
                  updateSection('specialtiesSection', {
                    items: (specialtiesSection.items || []).filter((_, i) => i !== idx),
                  })
                }
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-outline text-error hover:bg-error-container"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="Security & Compliance Band"
        subtitle="Deep navy section highlighting operational safeguards."
        visible={security.visible}
        onToggleVisible={(v) => updateSection('security', { visible: v })}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Eyebrow"
            value={security.eyebrow}
            onChange={(v) => updateSection('security', { eyebrow: v })}
          />
          <TextField
            label="Heading"
            value={security.heading}
            onChange={(v) => updateSection('security', { heading: v })}
          />
        </div>
        <TextAreaField
          label="Description"
          value={security.description}
          rows={3}
          onChange={(v) => updateSection('security', { description: v })}
        />
        <CardArrayEditor
          title="Safeguard Items"
          items={security.items}
          withIcon
          defaultItem={{ icon: 'Lock', title: 'New Control', description: '' }}
          onChange={(v) => updateSection('security', { items: v })}
        />
      </SectionCard>

      <SectionCard
        title="Bottom Consultation CTA"
        subtitle="Final call-to-action strip above the footer."
        visible={cta.visible}
        onToggleVisible={(v) => updateSection('cta', { visible: v })}
      >
        <TextField
          label="Title"
          value={cta.title}
          onChange={(v) => updateSection('cta', { title: v })}
        />
        <TextAreaField
          label="Description"
          value={cta.description}
          rows={2}
          onChange={(v) => updateSection('cta', { description: v })}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <TextField
            label="Primary Label"
            value={cta.primaryLabel}
            onChange={(v) => updateSection('cta', { primaryLabel: v })}
          />
          <TextField
            label="Primary Route"
            value={cta.primaryTo}
            onChange={(v) => updateSection('cta', { primaryTo: v })}
          />
          <TextField
            label="Secondary Label"
            value={cta.secondaryLabel}
            onChange={(v) => updateSection('cta', { secondaryLabel: v })}
          />
          <TextField
            label="Secondary Route"
            value={cta.secondaryTo}
            onChange={(v) => updateSection('cta', { secondaryTo: v })}
          />
        </div>
      </SectionCard>

      <SaveBar saving={saving} dirty={dirty} onSave={onSave} onReset={onReset} />
    </div>
  );
}
