import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

/**
 * 3D tilted stepped pipeline cards for service workflows and About process.
 */
export function CycleFlow3D({ steps = [] }) {
  const prefersReduced = useReducedMotion();
  if (!Array.isArray(steps) || steps.length === 0) return null;

  return (
    <div
      className={`grid grid-cols-1 ${
        steps.length >= 4 ? 'md:grid-cols-4' : 'md:grid-cols-3'
      } gap-6 items-stretch`}
      style={{ perspective: '1100px' }}
    >
      {steps.map((step, idx) => (
        <motion.div
          key={step.id || step.title || idx}
          initial={prefersReduced ? false : { opacity: 0, y: 20, rotateX: 14 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
          whileHover={prefersReduced ? undefined : { y: -6, rotateY: -3 }}
          className="relative flex flex-col gap-3 rounded-md border border-outline bg-surface-white p-6"
          style={{
            boxShadow: '0 6px 0 #E4ECEF, 0 16px 30px rgba(0,38,74,0.08)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-gradient-to-br from-primary-navy to-navy-hover font-display text-[14px] font-bold tabular-nums text-white shadow-sm">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <span className="font-label text-[11px] uppercase tracking-[0.1em] text-teal-deep">
              {step.phase || step.label || `Step ${idx + 1}`}
            </span>
          </div>
          <h3 className="font-headline text-title-lg text-primary-navy">{step.title}</h3>
          {step.description && (
            <p className="font-body text-body-sm text-text-secondary leading-relaxed">
              {step.description}
            </p>
          )}
          {idx < steps.length - 1 && (
            <span
              aria-hidden="true"
              className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 h-7 w-7 items-center justify-center rounded-full border border-primary-teal/30 bg-white text-primary-teal shadow-sm"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          )}
        </motion.div>
      ))}
    </div>
  );
}
