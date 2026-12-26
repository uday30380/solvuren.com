import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { DynamicIcon } from '../common/IconMap';
import { useSiteContent } from '../../context/SiteContentContext';

/**
 * Interactive 3D radial ring displaying healthcare specialties around the Solvuren mark.
 */
export function SpecialtyOrbit3D({ specialties = [] }) {
  const { content } = useSiteContent();
  const markUrl = content.settings?.markLightUrl || '/images/solvuren-mark.png';
  const prefersReduced = useReducedMotion();
  const list = Array.isArray(specialties) ? specialties : [];
  const [activeIdx, setActiveIdx] = useState(0);

  if (list.length === 0) return null;
  const active = list[activeIdx] || list[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      <div className="lg:col-span-6 flex items-center justify-center">
        <div
          className="relative h-[320px] w-[320px] sm:h-[380px] sm:w-[380px] flex items-center justify-center"
          style={{ perspective: '1000px' }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-3 rounded-full border border-primary-navy/15 bg-gradient-to-br from-teal-tint/40 to-navy-tint/40"
            style={{ transform: 'rotateX(18deg)' }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-12 rounded-full border border-dashed border-primary-teal/35"
          />

          {/* Center Solvuren Emblem */}
          <div
            className="relative z-10 h-24 w-24 sm:h-28 sm:w-28 rounded-full bg-white border border-white flex flex-col items-center justify-center"
            style={{
              boxShadow: '0 18px 36px rgba(0,38,74,0.16), 0 4px 0 #DCE6ED',
            }}
          >
            <img src={markUrl} alt="" className="h-12 w-12 sm:h-14 sm:w-14 object-contain" />
            <span className="font-label text-[10px] font-bold tracking-[0.12em] text-primary-navy uppercase">
              {list.length} Fields
            </span>
          </div>

          {list.slice(0, 12).map((spec, idx) => {
            const total = Math.min(list.length, 12);
            const deg = (idx * 360) / total - 90;
            const rad = (deg * Math.PI) / 180;
            const left = 50 + Math.cos(rad) * 44;
            const top = 50 + Math.sin(rad) * 44;
            const isActive = idx === activeIdx;

            return (
              <button
                key={spec.id || spec.title}
                type="button"
                aria-label={spec.title}
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                className={`absolute z-20 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border transition-all duration-200 ${
                  isActive
                    ? 'border-primary-teal bg-primary-navy text-white scale-125 shadow-[0_10px_24px_rgba(0,38,74,0.28)]'
                    : 'border-outline bg-white text-primary-navy shadow-md hover:border-primary-teal hover:scale-110'
                }`}
              >
                <DynamicIcon
                  name={spec.icon}
                  className={`h-4 w-4 sm:h-[18px] sm:w-[18px] ${
                    isActive ? 'text-teal-bright' : 'text-primary-teal'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-6">
        <motion.div
          key={active.id || active.title}
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="rounded-md border border-outline bg-white p-7 sm:p-8 flex flex-col gap-4"
          style={{ boxShadow: '0 6px 0 #E4ECEF, 0 18px 36px rgba(0,38,74,0.08)' }}
        >
          <div className="flex items-center gap-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-primary-navy text-teal-bright">
              <DynamicIcon name={active.icon} className="h-5 w-5" />
            </div>
            <div>
              <span className="font-label text-[11px] uppercase tracking-[0.1em] text-teal-deep">
                Specialty {String(activeIdx + 1).padStart(2, '0')}
              </span>
              <h3 className="font-headline text-headline-md text-primary-navy">{active.title}</h3>
            </div>
          </div>
          <p className="font-body text-body-md text-text-secondary leading-relaxed">
            {active.description}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
