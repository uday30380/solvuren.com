import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { DynamicIcon } from '../common/IconMap';
import { useSiteContent } from '../../context/SiteContentContext';

/**
 * Large, interactive 3D radial ring displaying healthcare specialties around the Solvuren mark.
 * Automatically cycles every 1 second and pauses immediately while hovered or focused.
 */
export function SpecialtyOrbit3D({ specialties = [] }) {
  const { content } = useSiteContent();
  const markUrl = content.settings?.markLightUrl || '/images/solvuren-mark.png';
  const prefersReduced = useReducedMotion();
  const list = Array.isArray(specialties) ? specialties.slice(0, 12) : [];
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReduced || paused || list.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % list.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [prefersReduced, paused, list.length]);

  if (list.length === 0) return null;
  const safeIdx = activeIdx % list.length;
  const active = list[safeIdx] || list[0];
  const total = list.length;

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Large 3D Orbital Ring */}
      <div className="lg:col-span-6 flex flex-col items-center justify-center gap-4">
        <div
          className="relative h-[306px] w-[306px] sm:h-[448px] sm:w-[448px] flex items-center justify-center select-none"
          style={{ perspective: '1100px' }}
        >
          {/* Tilted 3D outer halo surface */}
          <div
            aria-hidden="true"
            className="absolute inset-2 sm:inset-3 rounded-full border-2 border-primary-navy/15 bg-gradient-to-br from-teal-tint/55 via-white/70 to-navy-tint/45"
            style={{
              transform: 'rotateX(16deg)',
              boxShadow: 'inset 0 0 40px rgba(2,150,136,0.10), 0 18px 40px rgba(0,38,74,0.06)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-11 sm:inset-16 rounded-full border-[1.5px] border-dashed border-primary-teal/45"
          />

          {/* Connecting spoke line pointing to active specialty */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[2px] w-[42%] origin-left bg-gradient-to-r from-primary-teal to-transparent transition-transform duration-300 ease-out"
            style={{
              transform: `translate(0, -50%) rotate(${(safeIdx * 360) / total - 90}deg)`,
            }}
          />

          {/* Large Center Solvuren Emblem */}
          <div
            className="relative z-10 h-28 w-28 sm:h-40 sm:w-40 rounded-full bg-white border-2 border-white flex flex-col items-center justify-center"
            style={{
              boxShadow:
                '0 22px 44px rgba(0,38,74,0.16), 0 6px 0 #DCE6ED, inset 0 2px 6px rgba(255,255,255,0.9)',
            }}
          >
            <img
              src={markUrl}
              alt=""
              className="h-14 w-14 sm:h-20 sm:w-20 object-contain"
            />
            <span className="mt-0.5 font-display text-[10px] sm:text-[12px] font-bold tracking-[0.14em] text-primary-navy uppercase">
              {total} Fields
            </span>
          </div>

          {/* Larger Circular Icon Nodes */}
          {list.map((spec, idx) => {
            const deg = (idx * 360) / total - 90;
            const rad = (deg * Math.PI) / 180;
            const radiusPct = 44;
            const left = 50 + Math.cos(rad) * radiusPct;
            const top = 50 + Math.sin(rad) * radiusPct;
            const isActive = idx === safeIdx;

            return (
              <button
                key={spec.id || spec.title}
                type="button"
                aria-label={spec.title}
                aria-pressed={isActive}
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  transform: `translate(-50%, -50%) scale(${isActive ? 1.24 : 1})`,
                }}
                className={`absolute z-20 inline-flex h-11 w-11 sm:h-[60px] sm:w-[60px] items-center justify-center rounded-full border-2 transition-all duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-navy ${
                  isActive
                    ? 'border-primary-teal bg-primary-navy text-white shadow-[0_14px_30px_rgba(0,38,74,0.32)]'
                    : 'border-outline/90 bg-white text-primary-navy shadow-[0_6px_16px_rgba(0,38,74,0.10)] hover:border-primary-teal hover:scale-110'
                }`}
              >
                <DynamicIcon
                  name={spec.icon}
                  className={`h-5 w-5 sm:h-7 sm:w-7 ${
                    isActive ? 'text-teal-bright' : 'text-primary-teal'
                  }`}
                  strokeWidth={2}
                />
              </button>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-outline bg-white/95 px-4 py-1.5 font-label text-[12px] text-primary-navy font-medium shadow-sm">
          <span
            className={`h-2 w-2 rounded-full ${paused ? 'bg-primary-navy' : 'bg-primary-teal animate-pulse'}`}
            aria-hidden="true"
          />
          <span className="truncate max-w-[200px] sm:max-w-none">{active.title}</span>
          <span className="text-text-secondary font-normal hidden sm:inline">
            {paused ? '· Paused' : '· Hover to pause'}
          </span>
        </span>
      </div>

      {/* Larger Balanced Active Specialty Card */}
      <div className="lg:col-span-6 flex flex-col gap-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id || active.title}
            initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -10, scale: 0.985 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-md border border-outline border-l-[5px] border-l-primary-teal bg-white p-7 sm:p-10 flex flex-col gap-5"
            style={{ boxShadow: '0 8px 0 #E4ECEF, 0 22px 44px rgba(0,38,74,0.09)' }}
          >
            <div className="flex items-center gap-4">
              <div className="inline-flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-md bg-primary-navy text-teal-bright shadow-[0_8px_18px_rgba(0,38,74,0.20)]">
                <DynamicIcon name={active.icon} className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={2} />
              </div>
              <div>
                <span className="font-label text-[12px] uppercase tracking-[0.12em] text-teal-deep">
                  Specialty {String(safeIdx + 1).padStart(2, '0')} of {String(total).padStart(2, '0')}
                </span>
                <h3 className="font-headline text-[24px] sm:text-[28px] leading-tight font-bold text-primary-navy">
                  {active.title}
                </h3>
              </div>
            </div>
            <p className="font-body text-[16.5px] sm:text-[17.5px] text-text-secondary leading-relaxed">
              {active.description}
            </p>
            {/* Visual step indicator bar */}
            <div className="flex items-center gap-1.5 pt-1">
              {list.map((spec, idx) => (
                <button
                  key={`dot-${spec.id || idx}`}
                  type="button"
                  aria-label={`View ${spec.title}`}
                  onClick={() => setActiveIdx(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === safeIdx ? 'w-7 bg-primary-teal' : 'w-2 bg-outline hover:bg-primary-navy/40'
                  }`}
                />
              ))}
            </div>

            {!prefersReduced && total > 1 && (
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-outline/60" aria-hidden="true">
                {paused ? (
                  <div className="h-full w-full bg-primary-teal/40" />
                ) : (
                  <motion.div
                    key={`orbit-prog-${safeIdx}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 2, ease: 'linear' }}
                    style={{ transformOrigin: '0% 50%' }}
                    className="h-full w-full bg-primary-teal"
                  />
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
