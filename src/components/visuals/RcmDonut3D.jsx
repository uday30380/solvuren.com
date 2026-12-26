import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { DynamicIcon } from '../common/IconMap';
import { useSiteContent } from '../../context/SiteContentContext';
import { getAllDisplayServices } from '../../utils/serviceDisplay';

const SLICE_PALETTE = [
  { top: '#00264A', side: '#00152B' },
  { top: '#029688', side: '#01685E' },
  { top: '#0B3E6D', side: '#062645' },
  { top: '#16BDA8', side: '#0C8778' },
  { top: '#164E63', side: '#0B2D3A' },
  { top: '#006B60', side: '#00453E' },
  { top: '#0E7490', side: '#084B5E' },
];

const SHORT_BUTTON_LABELS = {
  'medical-billing-coding': 'Medical Billing',
  'revenue-cycle-management': 'Revenue Cycle',
  'insurance-verification': 'Verification',
  'denial-management': 'Denial Appeals',
  'patient-representative': 'Patient Support',
  'medical-scribe': 'Medical Scribe',
  'medical-coding-staffing': 'Certified Medical Coding Staffing & Consulting',
};

function polar(cx, cy, r, deg) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function donutArcPath(cx, cy, rOuter, rInner, startDeg, endDeg) {
  const sOut = polar(cx, cy, rOuter, startDeg);
  const eOut = polar(cx, cy, rOuter, endDeg);
  const sIn = polar(cx, cy, rInner, endDeg);
  const eIn = polar(cx, cy, rInner, startDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return [
    `M ${sOut.x} ${sOut.y}`,
    `A ${rOuter} ${rOuter} 0 ${large} 1 ${eOut.x} ${eOut.y}`,
    `L ${sIn.x} ${sIn.y}`,
    `A ${rInner} ${rInner} 0 ${large} 0 ${eIn.x} ${eIn.y}`,
    'Z',
  ].join(' ');
}

/**
 * Large interactive 3D extruded donut/pie diagram of Solvuren's services.
 * Auto-cycles every 1 second and pauses immediately on hover or focus.
 */
export function RcmDonut3D({ services = [] }) {
  const { content } = useSiteContent();
  const prefersReduced = useReducedMotion();
  const combined = getAllDisplayServices(
    services?.length ? { ...content, services: { ...content.services, items: services } } : content
  );
  const list = combined.slice(0, 7);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReduced || paused || list.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % list.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [prefersReduced, paused, list.length]);

  if (list.length === 0) return null;

  const count = list.length;
  const safeIndex = activeIndex % count;
  const gap = 3.5;
  const step = 360 / count;
  const cx = 200;
  const cy = 190;
  const rOuter = 156;
  const rInner = 76;
  const extrudeDepth = 22;
  const active = list[safeIndex] || list[0];

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Large 3D Extruded Pie / Donut Canvas */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, rotateX: 20, y: 22 }}
        whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{ perspective: '1100px' }}
        className="lg:col-span-6 flex flex-col items-center justify-center gap-3"
      >
        <div className="relative w-full max-w-[490px]">
          <svg
            viewBox="0 0 400 365"
            className="w-full h-auto overflow-visible drop-shadow-[0_28px_42px_rgba(0,38,74,0.18)]"
            role="img"
            aria-label="Interactive 3D cycle diagram of Solvuren services"
          >
            {/* Soft contact shadow ellipse underneath 3D donut */}
            <ellipse
              cx={cx}
              cy={cy + 108}
              rx={144}
              ry={34}
              fill="rgba(0, 38, 74, 0.13)"
            />

            {/* Tilted isometric perspective group */}
            <g transform="translate(0, 26) scale(1, 0.62) translate(0, 62)">
              {/* Side wall extrusion layers */}
              {Array.from({ length: extrudeDepth }).map((_, layerIdx) => {
                const yShift = (extrudeDepth - layerIdx) * 1.5;
                return list.map((svc, idx) => {
                  const start = idx * step + gap / 2;
                  const end = (idx + 1) * step - gap / 2;
                  const isActive = idx === safeIndex;
                  const lift = isActive ? -18 : 0;
                  const pal = SLICE_PALETTE[idx % SLICE_PALETTE.length];
                  return (
                    <path
                      key={`l-${layerIdx}-${svc.id || idx}`}
                      d={donutArcPath(cx, cy, rOuter, rInner, start, end)}
                      fill={pal.side}
                      transform={`translate(0, ${yShift + lift})`}
                    />
                  );
                });
              })}

              {/* Top illuminated slice surfaces */}
              {list.map((svc, idx) => {
                const start = idx * step + gap / 2;
                const end = (idx + 1) * step - gap / 2;
                const isActive = idx === safeIndex;
                const lift = isActive ? -18 : 0;
                const pal = SLICE_PALETTE[idx % SLICE_PALETTE.length];
                return (
                  <g
                    key={`top-${svc.id || idx}`}
                    transform={`translate(0, ${lift})`}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${svc.shortTitle || svc.title}`}
                    className="cursor-pointer focus:outline-none"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveIndex(idx);
                      }
                    }}
                  >
                    <path
                      d={donutArcPath(cx, cy, rOuter, rInner, start, end)}
                      fill={pal.top}
                      stroke="rgba(255,255,255,0.5)"
                      strokeWidth={isActive ? 2.5 : 1}
                    />
                  </g>
                );
              })}
            </g>

            {/* Larger center floating numeric badge */}
            <g transform={`translate(${cx}, ${cy - 4})`}>
              <circle r="48" fill="#FFFFFF" stroke="#DCE2E6" strokeWidth="2" />
              <text
                y="-5"
                textAnchor="middle"
                fill="#00264A"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="800"
                fontSize="26"
              >
                {String(safeIndex + 1).padStart(2, '0')}
              </text>
              <text
                y="16"
                textAnchor="middle"
                fill="#029688"
                fontFamily="Inter, sans-serif"
                fontWeight="700"
                fontSize="11"
                letterSpacing="1.4"
              >
                OF {String(count).padStart(2, '0')}
              </text>
            </g>
          </svg>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-outline bg-white/90 px-3.5 py-1 font-label text-[11.5px] text-text-secondary shadow-sm">
          <span
            className={`h-2 w-2 rounded-full ${paused ? 'bg-primary-navy' : 'bg-primary-teal animate-pulse'}`}
            aria-hidden="true"
          />
          {paused ? 'Paused — move mouse away to resume' : 'Auto-cycling — hover to pause'}
        </span>
      </motion.div>

      {/* Non-Truncated Selector Grid + Bigger Detail Card */}
      <div className="lg:col-span-6 flex flex-col gap-5">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {list.map((svc, idx) => {
            const isActive = idx === safeIndex;
            const pal = SLICE_PALETTE[idx % SLICE_PALETTE.length];
            const label =
              SHORT_BUTTON_LABELS[svc.slug] || svc.shortTitle || svc.title;
            const spanFullRow = list.length === 7 && idx === 6;
            return (
              <button
                key={svc.id || svc.slug}
                type="button"
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`flex items-center gap-2 rounded-md border px-3.5 py-2.5 text-left transition-all duration-200 ${
                  spanFullRow ? 'col-span-2 sm:col-span-3 justify-center' : ''
                } ${
                  isActive
                    ? 'border-primary-navy bg-primary-navy text-white shadow-[0_6px_16px_rgba(0,38,74,0.22)] scale-[1.01]'
                    : 'border-outline bg-surface-white text-primary-navy hover:border-primary-teal'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: isActive ? '#16BDA8' : pal.top }}
                  aria-hidden="true"
                />
                <span className="font-label text-[12.5px] font-semibold leading-tight">
                  {label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Slice Detail Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id || active.slug}
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-md border border-outline border-l-[5px] border-l-primary-teal bg-surface-white p-6 sm:p-8 flex flex-col gap-4"
            style={{ boxShadow: '0 8px 0 #E4ECEF, 0 20px 40px rgba(0,38,74,0.08)' }}
          >
            <div className="flex items-center gap-4">
              <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-teal-tint text-teal-deep">
                <DynamicIcon name={active.icon} className="h-7 w-7" strokeWidth={2} />
              </div>
              <div>
                <span className="font-label text-[11.5px] uppercase tracking-[0.1em] text-teal-deep">
                  Service {String(safeIndex + 1).padStart(2, '0')} of {String(count).padStart(2, '0')}
                </span>
                <h3 className="font-headline text-[21px] sm:text-[24px] leading-tight font-bold text-primary-navy">
                  {active.title}
                </h3>
              </div>
            </div>

            <p className="font-body text-[16px] text-text-secondary leading-relaxed">
              {active.cardDescription}
            </p>

            <Link
              to={active.path || `/services/${active.slug}`}
              className="self-start inline-flex items-center gap-2 rounded-sm bg-primary-navy px-5 py-2.5 font-label text-label-md text-white hover:bg-teal-deep transition-colors"
            >
              <span>Explore Service</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            {!prefersReduced && list.length > 1 && (
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-outline/60 mt-1" aria-hidden="true">
                {paused ? (
                  <div className="h-full w-full bg-primary-teal/40" />
                ) : (
                  <motion.div
                    key={`donut-prog-${safeIndex}`}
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
