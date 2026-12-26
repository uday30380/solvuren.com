import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { DynamicIcon } from '../common/IconMap';
import { useSiteContent } from '../../context/SiteContentContext';

const NODE_POSITIONS = [
  { angle: -90, depth: 36 },
  { angle: -30, depth: 52 },
  { angle: 30, depth: 28 },
  { angle: 90, depth: 46 },
  { angle: 150, depth: 30 },
  { angle: 210, depth: 48 },
];

const SHORT_LABELS = {
  'medical-billing-coding': 'Billing',
  'revenue-cycle-management': 'RCM',
  'insurance-verification': 'Verification',
  'denial-management': 'Appeals',
  'patient-representative': 'Patient Help',
  'medical-scribe': 'Scribe',
};

/**
 * Interactive 3D orbital showcase centered on the official Solvuren emblem.
 * Uses pure hardware-accelerated CSS 3D + Framer Motion scroll/cursor parallax
 * for crisp vector rendering at 60fps with zero WebGL crash risk.
 */
export function HeroLogoShowcase3D() {
  const { content } = useSiteContent();
  const markUrl = content.settings?.markLightUrl || '/images/solvuren-mark.png';
  const services = (Array.isArray(content.services?.items) ? content.services.items : []).slice(0, 6);
  const prefersReduced = useReducedMotion();
  const containerRef = useRef(null);
  const [hoveredSlug, setHoveredSlug] = useState(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 22,
  });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const scrollTiltX = useTransform(scrollYProgress, [0, 1], [0, 14]);
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  const handleMouseMove = (e) => {
    if (prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setHoveredSlug(null);
  };

  const hoveredService = services.find((s) => s.slug === hoveredSlug);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex h-[310px] sm:h-[420px] w-full max-w-[460px] items-center justify-center select-none"
      style={{ perspective: '1200px' }}
    >
      {/* Subtle architectural glow backdrop (exact brand colors) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full blur-3xl opacity-35"
        style={{
          background:
            'radial-gradient(circle at 35% 30%, rgba(2,150,136,0.45), transparent 58%), radial-gradient(circle at 70% 70%, rgba(0,38,74,0.32), transparent 62%)',
        }}
      />

      <motion.div
        style={{
          rotateX: prefersReduced ? 0 : rotateX,
          rotateY: prefersReduced ? 0 : rotateY,
          y: prefersReduced ? 0 : scrollY,
          transformStyle: 'preserve-3d',
        }}
        className="relative h-full w-full flex items-center justify-center"
      >
        <motion.div
          style={{
            rotateX: prefersReduced ? 0 : scrollTiltX,
            transformStyle: 'preserve-3d',
          }}
          className="relative h-[248px] w-[248px] sm:h-[348px] sm:w-[348px] flex items-center justify-center"
        >
          {/* Outer tilted 3D orbital ring */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-primary-navy/20"
            style={{
              transform: 'rotateX(62deg) rotateZ(-14deg) translateZ(-20px)',
              boxShadow: 'inset 0 0 28px rgba(2,150,136,0.08)',
            }}
          />

          {/* Second tilted teal accent orbital ring (tilt wrapper preserves 3D angle while inner ring spins) */}
          <div
            aria-hidden="true"
            className="absolute inset-[10%]"
            style={{
              transform: 'rotateX(68deg) rotateY(14deg) translateZ(-6px)',
              transformStyle: 'preserve-3d',
            }}
          >
            <motion.div
              animate={prefersReduced ? undefined : { rotateZ: 360 }}
              transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
              className="h-full w-full rounded-full border-[1.5px] border-dashed border-primary-teal/50"
            />
          </div>

          {/* Flat reference halo */}
          <div
            aria-hidden="true"
            className="absolute inset-[16%] rounded-full border border-outline bg-white/40 backdrop-blur-[2px]"
            style={{ transform: 'translateZ(-10px)' }}
          />

          {/* Elevated 3D Core Medallion with Official Solvuren Emblem */}
          <div
            className="relative z-10 flex h-28 w-28 sm:h-40 sm:w-40 flex-col items-center justify-center rounded-full border border-white/90 bg-gradient-to-br from-white via-[#F9FCFD] to-[#E6EEF3]"
            style={{
              transform: 'translateZ(42px)',
              boxShadow:
                '0 22px 45px rgba(0,38,74,0.18), 0 4px 10px rgba(2,150,136,0.12), inset 0 2px 4px rgba(255,255,255,0.9)',
            }}
          >
            {/* 3D thickness base rim */}
            <div
              aria-hidden="true"
              className="absolute -inset-[3px] -z-10 rounded-full bg-gradient-to-b from-primary-teal/25 to-primary-navy/20"
            />
            <img
              src={markUrl}
              alt="Solvuren emblem"
              className="h-14 w-14 sm:h-20 sm:w-20 object-contain drop-shadow-sm"
            />
            <span className="mt-0.5 sm:mt-1 font-display text-[10px] sm:text-[12px] font-bold tracking-[0.14em] text-primary-navy uppercase">
              Solvuren
            </span>
          </div>

          {/* 6 Interactive 3D Floating Service Nodes */}
          {services.map((service, idx) => {
            const pos = NODE_POSITIONS[idx] || { angle: idx * 60, depth: 30 };
            const rad = (pos.angle * Math.PI) / 180;
            const radiusPct = 46;
            const left = 50 + Math.cos(rad) * radiusPct;
            const top = 50 + Math.sin(rad) * radiusPct;
            const isHovered = hoveredSlug === service.slug;

            return (
              <Link
                key={service.id || service.slug}
                to={service.path || `/services/${service.slug}`}
                onMouseEnter={() => setHoveredSlug(service.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
                onFocus={() => setHoveredSlug(service.slug)}
                onBlur={() => setHoveredSlug(null)}
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  transform: `translate(-50%, -50%) translateZ(${isHovered ? pos.depth + 22 : pos.depth}px)`,
                }}
                className={`group absolute z-20 inline-flex items-center gap-1.5 rounded-full border px-2.5 sm:px-3 py-1.5 transition-all duration-200 whitespace-nowrap ${
                  isHovered
                    ? 'border-primary-teal bg-primary-navy text-white shadow-[0_14px_30px_rgba(0,38,74,0.28)] scale-105'
                    : 'border-white/90 bg-white/95 text-primary-navy shadow-[0_10px_24px_rgba(0,38,74,0.12)] hover:border-primary-teal'
                }`}
              >
                <DynamicIcon
                  name={service.icon}
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isHovered ? 'text-teal-bright' : 'text-primary-teal'
                  }`}
                />
                <span className="font-label text-[11px] sm:text-[12px] font-semibold">
                  {SHORT_LABELS[service.slug] || service.shortTitle}
                </span>
              </Link>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Clean floating tooltip chip showing active hovered node */}
      <div className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap">
        <span className="inline-flex items-center gap-2 rounded-full border border-outline bg-white/90 backdrop-blur-sm px-3.5 py-1 font-label text-[11.5px] text-text-secondary shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-primary-teal" aria-hidden="true" />
          {hoveredService
            ? `${hoveredService.shortTitle} — Click to explore`
            : 'Move cursor or click any node to explore'}
        </span>
      </div>
    </div>
  );
}
