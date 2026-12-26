import { useEffect } from 'react';
import { COMPANY_INFO } from '../../data/company';
import { useSiteContent } from '../../context/SiteContentContext';

function upsertMeta(selector, attr, key, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead({
  title,
  description,
  path = '/',
  noIndex = false,
  ogImage = '/images/hero_healthcare_admin.jpg',
  jsonLd = null,
}) {
  const { content } = useSiteContent();
  const settings = content?.settings || {};
  const siteName = settings.name || COMPANY_INFO.name;
  const rawDomain = (settings.domain || COMPANY_INFO.domain || '').replace(/\/+$/, '');

  useEffect(() => {
    const fullTitle = title
      ? `${title} — ${siteName}`
      : `${siteName} — Medical Billing, Coding & RCM`;
    const metaDesc =
      description ||
      'The Right Coding Talent. Without the Hiring Hassle. Simple, accurate medical billing, coding, RCM, insurance verification, denial management, patient representative support, and medical scribe services.';
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${rawDomain}${cleanPath}`;
    const imageUrl = ogImage.startsWith('http') ? ogImage : `${rawDomain}${ogImage}`;

    document.title = fullTitle;
    upsertMeta('meta[name="description"]', 'name', 'description', metaDesc);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', metaDesc);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', siteName);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', imageUrl);
    upsertMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', fullTitle);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', metaDesc);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl);
    upsertMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', fullTitle);
    upsertLink('canonical', canonicalUrl);

    upsertMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      noIndex ? 'noindex, nofollow' : 'index, follow'
    );

    const scriptId = 'solvuren-route-jsonld';
    let scriptEl = document.getElementById(scriptId);
    if (jsonLd) {
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = scriptId;
        scriptEl.type = 'application/ld+json';
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(jsonLd);
    } else if (scriptEl) {
      scriptEl.remove();
    }

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing && jsonLd) existing.remove();
    };
  }, [title, description, path, noIndex, ogImage, jsonLd, siteName, rawDomain]);

  return null;
}
