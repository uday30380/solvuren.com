import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { DynamicIcon } from '../common/IconMap';

const SLICE_PALETTE = [
  { top: '#00264A', side: '#00152B' },
  { top: '#029688', side: '#01685E' },
  { top: '#0B3E6D', side: '#062645' },
  { top: '#16BDA8', side: '#0C8778' },
  { top: '#164E63', side: '#0B2D3A' },
  { top: '#006B60', side: '#00453E' },
];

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
 * Interactive 3D extruded donut/pie diagram of Solvuren's services.
 * Built with true multi-layered SVG extrusion + CSS perspective so it is
 * ultra-sharp on every screen and pops up smoothly on hover or tap.
 */
export function RcmDonut3D({ services = [] }) {
  const prefersReduced = useReducedMotion();
  const list = Array.isArray(services) ? services.slice(0, 6) : [];
  const [activeIndex, setActiveIndex] = useState(0);

  if (list.length === 0) return null;

  const count = list.length;
  const gap = 3.5;
  const step = 360 / count;
  const cx = 180;
  const cy = 175;
  const rOuter = 136;
  const rInner = 68;
  const extrudeDepth = 20;
  const active = list[activeIndex] || list[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* 3D Extruded Pie / Donut Canvas */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, rotateX: 22, y: 24 }}
        whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{ perspective: '1000px' }}
        className="lg:col-span-6 flex items-center justify-center"
      >
        <div className="relative w-full max-w-[390px]">
          <svg
            viewBox="0 0 360 340"
            className="w-full h-auto overflow-visible drop-shadow-[0_24px_38px_rgba(0,38,74,0.16)]"
            role="img"
            aria-label="Interactive 3D cycle diagram of Solvuren services"
          >
            {/* Soft contact shadow ellipse underneath 3D donut */}
            <ellipse
              cx={cx}
              cy={cy + 94}
              rx={124}
              ry={30}
              fill="rgba(0, 38, 74, 0.12)"
            />

            {/* Apply true tilted isometric perspective group */}
            <g transform="translate(0, 26) scale(1, 0.62) translate(0, 62)">
              {/* Side wall extrusion layers (bottom to top) */}
              {Array.from({ length: extrudeDepth }).map((_, layerIdx) => {
                const yShift = (extrudeDepth - layerIdx) * 1.45;
                return list.map((svc, idx) => {
                  const start = idx * step + gap / 2;
                  const end = (idx + 1) * step - gap / 2;
                  const isActive = idx === activeIndex;
                  const lift = isActive ? -14 : 0;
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
                const isActive = idx === activeIndex;
                const lift = isActive ? -14 : 0;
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
                      stroke="rgba(255,255,255,0.45)"
                      strokeWidth={isActive ? 2.2 : 1}
                    />
                  </g>
                );
              })}
            </g>

            {/* Center floating numeric badge */}
            <g transform={`translate(${cx}, ${cy - 4})`}>
              <circle r="38" fill="#FFFFFF" stroke="#DCE2E6" strokeWidth="1.5" />
              <text
                y="-4"
                textAnchor="middle"
                fill="#00264A"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="800"
                fontSize="20"
              >
                {String(activeIndex + 1).padStart(2, '0')}
              </text>
              <text
                y="13"
                textAnchor="middle"
                fill="#029688"
                fontFamily="Inter, sans-serif"
                fontWeight="600"
                fontSize="10"
                letterSpacing="1.2"
              >
                OF {String(count).padStart(2, '0')}
              </text>
            </g>
          </svg>
        </div>
      </motion.div>

      {/* Interactive Slice Selector + Minimal Active Card */}
      <div className="lg:col-span-6 flex flex-col gap-5">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {list.map((svc, idx) => {
            const isActive = idx === activeIndex;
            const pal = SLICE_PALETTE[idx % SLICE_PALETTE.length];
            return (
              <button
                key={svc.id || svc.slug}
                type="button"
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`flex items-center gap-2 rounded-sm border px-3 py-2 text-left transition-all ${
                  isActive
                    ? 'border-primary-navy bg-primary-navy text-white shadow-sm'
                    : 'border-outline bg-surface-white text-primary-navy hover:border-primary-teal'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: isActive ? '#16BDA8' : pal.top }}
                  aria-hidden="true"
                />
                <span className="font-label text-[12px] font-semibold truncate">
                  {svc.shortTitle || svc.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Slice Detail Card (ultra concise!) */}
        <motion.div
          key={active.id || active.slug}
          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-md border border-outline border-l-4 border-l-primary-teal bg-surface-white p-6 sm:p-7 shadow-[0_12px_32px_rgba(0,38,74,0.06)] flex flex-col gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-teal-tint text-teal-deep">
              <DynamicIcon name={active.icon} className="h-5 w-5" />
            </div>
            <div>
              <span className="font-label text-[11px] uppercase tracking-[0.1em] text-teal-deep">
                Service {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <h3 className="font-headline text-title-lg text-primary-navy">{active.title}</h3>
            </div>
          </div>

          <p className="font-body text-body-md text-text-secondary">
            {active.cardDescription}
          </p>

          <Link
            to={active.path || `/services/${active.slug}`}
            className="self-start inline-flex items-center gap-2 rounded-sm bg-primary-navy px-4 py-2 font-label text-label-md text-white hover:bg-teal-deep transition-colors"
          >
            <span>Explore Service</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
