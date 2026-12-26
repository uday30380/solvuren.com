import { useState } from 'react';
import { ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react';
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

function slugify(input = '') {
  return String(input)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function createBlankService() {
  const id = uid('svc');
  const slug = `new-service-${id.slice(-4)}`;
  return {
    id,
    slug,
    path: `/services/${slug}`,
    title: 'New Healthcare Service',
    shortTitle: 'New Healthcare Service',
    cardSubtitle: 'Service Category',
    servicesPageSubtitle: 'Short overview subtitle',
    icon: 'Stethoscope',
    image: '/images/hero_healthcare_admin.jpg',
    imageAlt: 'Healthcare billing team',
    heroDescription: 'Describe this service in one clear sentence.',
    cardDescription: 'Concise summary displayed on the homepage service ledger.',
    relatedCardDescription: 'Short related service summary.',
    bulletHighlights: ['Key capability one', 'Key capability two'],
    detailHeading: 'Service Scope Overview',
    detailBody: 'Provide detailed information about how this service helps US healthcare practices.',
    benefits: ['Primary operational benefit'],
    features: [{ id: uid('feat'), title: 'Core Feature', description: 'Feature description.' }],
    workflow: [{ id: uid('wf'), phase: 'Phase 1', title: 'Onboarding', description: 'Initial assessment.' }],
    faqs: [{ id: uid('faq'), question: 'How do we get started?', answer: 'Contact our team for a free consultation.' }],
    relatedSlugs: [],
    seoDescription: '',
  };
}

export function ServicesEditor({ draft, setDraft, saving, dirty, onSave, onReset, onNotify }) {
  const [expandedId, setExpandedId] = useState(draft.items?.[0]?.id || null);

  const page = draft.page || {};
  const items = Array.isArray(draft.items) ? draft.items : [];

  const updatePage = (patch) =>
    setDraft((prev) => ({ ...prev, page: { ...(prev.page || {}), ...patch } }));

  const updateService = (idx, patch) => {
    setDraft((prev) => {
      const next = [...(prev.items || [])];
      const current = next[idx];
      const updated = { ...current, ...patch };
      if ('slug' in patch) {
        const cleanSlug = slugify(patch.slug) || current.slug;
        updated.slug = cleanSlug;
        updated.path = `/services/${cleanSlug}`;
      }
      next[idx] = updated;
      return { ...prev, items: next };
    });
  };

  const handleAddService = () => {
    const newSvc = createBlankService();
    setDraft((prev) => ({ ...prev, items: [...(prev.items || []), newSvc] }));
    setExpandedId(newSvc.id);
    if (onNotify) onNotify('success', 'New service draft added. Fill details and click Save Changes.');
  };

  const handleDeleteService = (idx) => {
    const removed = items[idx];
    setDraft((prev) => ({
      ...prev,
      items: (prev.items || [])
        .filter((_, i) => i !== idx)
        .map((svc) => ({
          ...svc,
          relatedSlugs: (svc.relatedSlugs || []).filter((rs) => rs !== removed.slug),
        })),
    }));
    if (expandedId === removed.id) setExpandedId(null);
  };

  return (
    <div className="flex flex-col gap-5 pb-16">
      <SectionCard
        title="Services Page Header & CTA"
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
            <span>Show Bottom CTA Band on /services</span>
          </label>
          <TextField
            label="CTA Title"
            value={page.ctaTitle}
            onChange={(v) => updatePage({ ctaTitle: v })}
          />
          <TextField
            label="CTA Button Label"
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
        title={`Services Catalog (${items.length})`}
        subtitle="Add, edit, or delete services. Deleted services are completely removed from Home, Services, Footer, and their route."
        headerAction={
          <button
            type="button"
            onClick={handleAddService}
            className="inline-flex items-center gap-1.5 rounded-sm bg-primary-navy px-3 py-1.5 font-label text-label-sm text-white hover:bg-teal-deep transition-colors"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Service</span>
          </button>
        }
      >
        {items.length === 0 ? (
          <p className="rounded-sm border border-dashed border-outline p-6 text-center font-body text-body-sm text-text-secondary">
            No services exist. The Services section is completely hidden on the website.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {items.map((svc, idx) => {
              const isOpen = expandedId === svc.id;
              return (
                <div
                  key={svc.id || idx}
                  className="rounded-sm border border-outline bg-white/80 overflow-hidden"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-background-mist/60">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : svc.id)}
                      className="flex-1 flex items-center gap-3 text-left min-w-0"
                    >
                      <span className="font-label text-label-sm tabular-nums text-teal-deep shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <div className="font-title text-title-md font-semibold text-primary-navy truncate">
                          {svc.title}
                        </div>
                        <div className="font-body text-[12px] text-text-secondary truncate">
                          /services/{svc.slug}
                        </div>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 text-text-secondary ml-auto shrink-0" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-text-secondary ml-auto shrink-0" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteService(idx)}
                      className="inline-flex items-center gap-1 rounded-sm border border-error/40 bg-error-container px-2.5 py-1.5 font-label text-[12px] text-on-error-container hover:bg-error hover:text-white transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>

                  {isOpen && (
                    <div className="p-4 sm:p-5 border-t border-outline flex flex-col gap-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <TextField
                          label="Service Title"
                          value={svc.title}
                          onChange={(v) => updateService(idx, { title: v, shortTitle: v })}
                        />
                        <TextField
                          label="URL Slug"
                          value={svc.slug}
                          hint={`Public route: /services/${svc.slug}`}
                          onChange={(v) => updateService(idx, { slug: v })}
                        />
                        <TextField
                          label="Homepage Subtitle"
                          value={svc.cardSubtitle}
                          onChange={(v) => updateService(idx, { cardSubtitle: v })}
                        />
                        <TextField
                          label="Services Page Subtitle"
                          value={svc.servicesPageSubtitle}
                          onChange={(v) => updateService(idx, { servicesPageSubtitle: v })}
                        />
                        <IconSelectField
                          label="Icon"
                          value={svc.icon}
                          onChange={(v) => updateService(idx, { icon: v })}
                        />
                        <TextField
                          label="Image Alt Text"
                          value={svc.imageAlt}
                          onChange={(v) => updateService(idx, { imageAlt: v })}
                        />
                      </div>

                      <ImageUploadField
                        label="Service Hero Image"
                        value={svc.image}
                        onChange={(v) => updateService(idx, { image: v })}
                        onNotify={onNotify}
                      />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <TextAreaField
                          label="Card Summary (Home)"
                          value={svc.cardDescription}
                          rows={2}
                          onChange={(v) => updateService(idx, { cardDescription: v })}
                        />
                        <TextAreaField
                          label="Related Card Summary"
                          value={svc.relatedCardDescription}
                          rows={2}
                          onChange={(v) => updateService(idx, { relatedCardDescription: v })}
                        />
                      </div>

                      <TextAreaField
                        label="Detail Page Hero Description"
                        value={svc.heroDescription}
                        rows={2}
                        onChange={(v) => updateService(idx, { heroDescription: v })}
                      />
                      <TextField
                        label="Detail Section Heading"
                        value={svc.detailHeading}
                        onChange={(v) => updateService(idx, { detailHeading: v })}
                      />
                      <TextAreaField
                        label="Detail Section Body"
                        value={svc.detailBody}
                        rows={3}
                        onChange={(v) => updateService(idx, { detailBody: v })}
                      />

                      <StringListEditor
                        label="Services Page Bullet Highlights"
                        items={svc.bulletHighlights}
                        addLabel="Add Highlight"
                        onChange={(v) => updateService(idx, { bulletHighlights: v })}
                      />
                      <StringListEditor
                        label="Benefits to Providers"
                        items={svc.benefits}
                        addLabel="Add Benefit"
                        onChange={(v) => updateService(idx, { benefits: v })}
                      />

                      {/* Features CRUD */}
                      <div className="flex flex-col gap-2 pt-2 border-t border-outline">
                        <div className="flex items-center justify-between">
                          <span className="font-label text-label-sm uppercase tracking-[0.06em] text-text-secondary">
                            Capabilities / Features ({(svc.features || []).length})
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateService(idx, {
                                features: [
                                  ...(svc.features || []),
                                  { id: uid('feat'), title: 'New Feature', description: '' },
                                ],
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-sm border border-primary-teal/50 bg-teal-tint px-2.5 py-1 font-label text-[12px] text-teal-deep"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Add Feature</span>
                          </button>
                        </div>
                        {(svc.features || []).map((f, fIdx) => (
                          <div
                            key={f.id || fIdx}
                            className="grid grid-cols-1 md:grid-cols-12 gap-2 items-start rounded-sm border border-outline bg-background-mist/50 p-3"
                          >
                            <input
                              type="text"
                              value={f.title}
                              placeholder="Feature title"
                              onChange={(e) => {
                                const next = [...(svc.features || [])];
                                next[fIdx] = { ...f, title: e.target.value };
                                updateService(idx, { features: next });
                              }}
                              className="md:col-span-4 rounded-sm border border-outline bg-white px-3 py-1.5 font-body text-body-sm"
                            />
                            <input
                              type="text"
                              value={f.description}
                              placeholder="Feature description"
                              onChange={(e) => {
                                const next = [...(svc.features || [])];
                                next[fIdx] = { ...f, description: e.target.value };
                                updateService(idx, { features: next });
                              }}
                              className="md:col-span-7 rounded-sm border border-outline bg-white px-3 py-1.5 font-body text-body-sm"
                            />
                            <button
                              type="button"
                              aria-label="Remove feature"
                              onClick={() =>
                                updateService(idx, {
                                  features: (svc.features || []).filter((_, i) => i !== fIdx),
                                })
                              }
                              className="md:col-span-1 inline-flex h-8 w-full md:w-8 items-center justify-center rounded-sm border border-outline text-error hover:bg-error-container"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        ))}
                      </div>

                      {/* Workflow CRUD */}
                      <div className="flex flex-col gap-2 pt-2 border-t border-outline">
                        <div className="flex items-center justify-between">
                          <span className="font-label text-label-sm uppercase tracking-[0.06em] text-text-secondary">
                            Workflow Phases ({(svc.workflow || []).length})
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateService(idx, {
                                workflow: [
                                  ...(svc.workflow || []),
                                  {
                                    id: uid('wf'),
                                    phase: `Phase ${(svc.workflow || []).length + 1}`,
                                    title: 'New Phase',
                                    description: '',
                                  },
                                ],
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-sm border border-primary-teal/50 bg-teal-tint px-2.5 py-1 font-label text-[12px] text-teal-deep"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Add Phase</span>
                          </button>
                        </div>
                        {(svc.workflow || []).map((w, wIdx) => (
                          <div
                            key={w.id || wIdx}
                            className="rounded-sm border border-outline bg-background-mist/50 p-3 flex flex-col gap-2"
                          >
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-2">
                              <input
                                type="text"
                                value={w.phase}
                                placeholder="Phase 1"
                                onChange={(e) => {
                                  const next = [...(svc.workflow || [])];
                                  next[wIdx] = { ...w, phase: e.target.value };
                                  updateService(idx, { workflow: next });
                                }}
                                className="md:col-span-3 rounded-sm border border-outline bg-white px-3 py-1.5 font-body text-body-sm"
                              />
                              <input
                                type="text"
                                value={w.title}
                                placeholder="Title"
                                onChange={(e) => {
                                  const next = [...(svc.workflow || [])];
                                  next[wIdx] = { ...w, title: e.target.value };
                                  updateService(idx, { workflow: next });
                                }}
                                className="md:col-span-8 rounded-sm border border-outline bg-white px-3 py-1.5 font-body text-body-sm"
                              />
                              <button
                                type="button"
                                aria-label="Remove phase"
                                onClick={() =>
                                  updateService(idx, {
                                    workflow: (svc.workflow || []).filter((_, i) => i !== wIdx),
                                  })
                                }
                                className="md:col-span-1 inline-flex h-8 w-full md:w-8 items-center justify-center rounded-sm border border-outline text-error hover:bg-error-container"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                            <input
                              type="text"
                              value={w.description}
                              placeholder="Phase description"
                              onChange={(e) => {
                                const next = [...(svc.workflow || [])];
                                next[wIdx] = { ...w, description: e.target.value };
                                updateService(idx, { workflow: next });
                              }}
                              className="w-full rounded-sm border border-outline bg-white px-3 py-1.5 font-body text-body-sm"
                            />
                          </div>
                        ))}
                      </div>

                      {/* FAQs CRUD */}
                      <div className="flex flex-col gap-2 pt-2 border-t border-outline">
                        <div className="flex items-center justify-between">
                          <span className="font-label text-label-sm uppercase tracking-[0.06em] text-text-secondary">
                            FAQs ({(svc.faqs || []).length})
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateService(idx, {
                                faqs: [
                                  ...(svc.faqs || []),
                                  { id: uid('faq'), question: 'New question?', answer: '' },
                                ],
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-sm border border-primary-teal/50 bg-teal-tint px-2.5 py-1 font-label text-[12px] text-teal-deep"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Add FAQ</span>
                          </button>
                        </div>
                        {(svc.faqs || []).map((q, qIdx) => (
                          <div
                            key={q.id || qIdx}
                            className="rounded-sm border border-outline bg-background-mist/50 p-3 flex flex-col gap-2"
                          >
                            <div className="flex gap-2">
                              <input
                                type="text"
                                value={q.question}
                                placeholder="Question"
                                onChange={(e) => {
                                  const next = [...(svc.faqs || [])];
                                  next[qIdx] = { ...q, question: e.target.value };
                                  updateService(idx, { faqs: next });
                                }}
                                className="flex-1 rounded-sm border border-outline bg-white px-3 py-1.5 font-body text-body-sm"
                              />
                              <button
                                type="button"
                                aria-label="Remove FAQ"
                                onClick={() =>
                                  updateService(idx, {
                                    faqs: (svc.faqs || []).filter((_, i) => i !== qIdx),
                                  })
                                }
                                className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-outline text-error hover:bg-error-container"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                            <textarea
                              rows={2}
                              value={q.answer}
                              placeholder="Answer"
                              onChange={(e) => {
                                const next = [...(svc.faqs || [])];
                                next[qIdx] = { ...q, answer: e.target.value };
                                updateService(idx, { faqs: next });
                              }}
                              className="w-full rounded-sm border border-outline bg-white px-3 py-1.5 font-body text-body-sm"
                            />
                          </div>
                        ))}
                      </div>

                      {/* Related Services */}
                      <div className="flex flex-col gap-2 pt-2 border-t border-outline">
                        <span className="font-label text-label-sm uppercase tracking-[0.06em] text-text-secondary">
                          Related Services
                        </span>
                        <div className="flex flex-wrap gap-3">
                          {items
                            .filter((other) => other.slug !== svc.slug)
                            .map((other) => {
                              const checked = (svc.relatedSlugs || []).includes(other.slug);
                              return (
                                <label
                                  key={other.slug}
                                  className="inline-flex items-center gap-2 font-body text-body-sm text-primary-navy"
                                >
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={(e) => {
                                      const prevRel = svc.relatedSlugs || [];
                                      const nextRel = e.target.checked
                                        ? [...prevRel, other.slug]
                                        : prevRel.filter((s) => s !== other.slug);
                                      updateService(idx, { relatedSlugs: nextRel });
                                    }}
                                    className="rounded-sm border-outline text-primary-navy focus:ring-primary-navy"
                                  />
                                  <span>{other.shortTitle || other.title}</span>
                                </label>
                              );
                            })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </SectionCard>

      <SaveBar saving={saving} dirty={dirty} onSave={onSave} onReset={onReset} />
    </div>
  );
}
