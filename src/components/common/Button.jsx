import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'bg-primary-navy text-on-primary-navy hover:bg-teal-deep focus-visible:outline-primary-navy',
  secondary:
    'border border-primary-navy bg-transparent text-primary-navy hover:bg-primary-navy hover:text-on-primary-navy focus-visible:outline-primary-navy',
  teal:
    'bg-teal-deep text-on-teal-deep hover:bg-primary-navy focus-visible:outline-teal-deep',
  tealOnDark:
    'bg-primary-teal text-on-primary-navy hover:bg-surface-white hover:text-primary-navy focus-visible:outline-surface-white',
  outlineOnDark:
    'border border-white/40 text-on-primary-navy hover:bg-surface-white hover:text-primary-navy hover:border-surface-white focus-visible:outline-surface-white',
};

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-label-md',
  md: 'px-5 py-2.5 text-label-md',
  lg: 'px-6 py-3.5 text-label-lg',
};

export function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-sm font-label transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:bg-outline disabled:text-text-secondary disabled:border-outline';
  const classes = `${base} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${
    SIZE_CLASSES[size] || SIZE_CLASSES.md
  } ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
