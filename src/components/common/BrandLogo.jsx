import { useSiteContent } from '../../context/SiteContentContext';

/**
 * Renders the official Solvuren logo (live-editable via Admin Panel -> Site Settings).
 * Automatically preserves aspect ratio with zero distortion.
 */
export function BrandLogo({ variant = 'light', size = 'md', className = '' }) {
  const { content } = useSiteContent();
  const settings = content.settings;
  const src = variant === 'dark' ? settings.logoDarkUrl : settings.logoLightUrl;
  const heightClass =
    size === 'lg'
      ? 'h-11 sm:h-12'
      : size === 'sm'
      ? 'h-8 sm:h-9'
      : 'h-9 sm:h-[42px]';

  if (!src) {
    return (
      <span
        className={`font-display text-title-lg font-bold tracking-tight ${
          variant === 'dark' ? 'text-on-primary-navy' : 'text-primary-navy'
        }`}
      >
        {settings.brandShort || 'Solvuren'}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={settings.name}
      width="220"
      height="61"
      className={`${heightClass} w-auto max-w-full object-contain select-none ${className}`}
      decoding="async"
    />
  );
}
