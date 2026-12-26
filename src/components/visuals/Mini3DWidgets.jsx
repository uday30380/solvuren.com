import { motion, useReducedMotion } from 'framer-motion';
import { Check, Lock, ShieldCheck } from 'lucide-react';

/**
 * Compact 3D extruded icon/bar/shield badge used on Security bands,
 * Service detail heroes, and Consultation/Contact pages.
 */
export function Mini3DBars({ bars = [44, 66, 86, 100], caption = '' }) {
  const prefersReduced = useReducedMotion();
  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="relative flex items-end justify-center gap-3 h-36 px-6 pt-6 pb-3 rounded-md border border-white/80 bg-gradient-to-b from-white to-[#EDF3F6]"
        style={{
          perspective: '700px',
          boxShadow: '0 8px 0 #D8E2E8, 0 20px 36px rgba(0,38,74,0.12)',
        }}
      >
        {bars.map((pct, i) => (
          <motion.div
            key={i}
            initial={prefersReduced ? false : { height: '14%' }}
            whileInView={{ height: `${pct}%` }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`relative w-7 sm:w-8 rounded-t-sm ${
              i % 2 === 0
                ? 'bg-gradient-to-t from-primary-navy to-[#0E4A82]'
                : 'bg-gradient-to-t from-teal-deep to-[#16BDA8]'
            }`}
            style={{
              boxShadow:
                i % 2 === 0
                  ? '4px 0 0 #00152B, 0 4px 10px rgba(0,38,74,0.22)'
                  : '4px 0 0 #004E45, 0 4px 10px rgba(2,150,136,0.25)',
            }}
          />
        ))}
      </div>
      {caption && (
        <span className="font-label text-[11px] uppercase tracking-[0.1em] text-text-secondary">
          {caption}
        </span>
      )}
    </div>
  );
}

export function Mini3DShield({ title = 'Private & Safe', subtitle = 'Controlled Daily Access' }) {
  return (
    <div
      className="relative flex flex-col items-center justify-center rounded-md border border-white/25 bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-md p-7 text-center transition-transform duration-300 hover:-translate-y-1"
      style={{
        boxShadow: '0 10px 0 rgba(0,18,36,0.5), 0 24px 48px rgba(0,0,0,0.28)',
      }}
    >
      <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#16BDA8] to-teal-deep text-white shadow-[0_12px_28px_rgba(2,150,136,0.45)] mb-4">
        <ShieldCheck className="h-10 w-10" strokeWidth={1.8} aria-hidden="true" />
        <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary-navy border-2 border-white text-teal-bright">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
      <div className="font-display text-title-lg font-bold text-white">{title}</div>
      <div className="font-body text-body-sm text-navy-soft mt-1">{subtitle}</div>
      <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-label text-[11px] text-teal-bright">
        <Check className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Role-Based Access</span>
      </div>
    </div>
  );
}
