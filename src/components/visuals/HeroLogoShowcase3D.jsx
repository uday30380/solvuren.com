import { useEffect, useRef, useState } from 'react';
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
 * Large interactive 3D orbital showcase centered on the official Solvuren emblem.
 * Automatically highlights the next service node every 1 second and pauses on hover.
 */
export function HeroLogoShowcase3D() {
  const { content } = useSiteContent();
  const markUrl = content.settings?.markLightUrl || '/images/solvuren-mark.png';
  const services = (Array.isArray(content.services?.items) ? content.services.items : []).slice(0, 6);
  const prefersReduced = useReducedMotion();
  const containerRef = useRef(null);
  const [hoveredSlug, setHoveredSlug] = useState(null);
  const [autoIdx, setAutoIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReduced || paused || services.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setAutoIdx((prev) => (prev + 1) % services.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [prefersReduced, paused, services.length]);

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

  const handleMouseEnter = () => {
    setPaused(true);
  };

  const handleMouseLeave = () => {
    setPaused(false);
    mouseX.set(0);
    mouseY.set(0);
    setHoveredSlug(null);
  };

  const activeService =
    services.find((s) => s.slug === hoveredSlug) || services[autoIdx % Math.max(services.length, 1)];

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative mx-auto flex h-[335px] sm:h-[465px] w-full max-w-[500px] items-center justify-center select-none"
      style={{ perspective: '1200px' }}
    >
      {/* Subtle architectural glow backdrop (exact brand colors) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full blur-3xl opacity-40"
        style={{
          background:
            'radial-gradient(circle at 35% 30%, rgba(2,150,136,0.48), transparent 58%), radial-gradient(circle at 70% 70%, rgba(0,38,74,0.34), transparent 62%)',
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
          className="relative h-[264px] w-[264px] sm:h-[388px] sm:w-[388px] flex items-center justify-center"
        >
          {/* Outer tilted 3D orbital ring */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-primary-navy/20"
            style={{
              transform: 'rotateX(62deg) rotateZ(-14deg) translateZ(-20px)',
              boxShadow: 'inset 0 0 32px rgba(2,150,136,0.10)',
            }}
          />

          {/* Second tilted teal accent orbital ring (tilt wrapper keeps 3D angle while spinning) */}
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
              className="h-full w-full rounded-full border-[1.5px] border-dashed border-primary-teal/55"
            />
          </div>

          {/* Flat reference halo */}
          <div
            aria-hidden="true"
            className="absolute inset-[16%] rounded-full border border-outline bg-white/45 backdrop-blur-[2px]"
            style={{ transform: 'translateZ(-10px)' }}
          />

          {/* Larger Elevated 3D Core Medallion with Official Solvuren Emblem */}
          <div
            className="relative z-10 flex h-32 w-32 sm:h-44 sm:w-44 flex-col items-center justify-center rounded-full border-2 border-white/95 bg-gradient-to-br from-white via-[#F9FCFD] to-[#E6EEF3]"
            style={{
              transform: 'translateZ(42px)',
              boxShadow:
                '0 24px 48px rgba(0,38,74,0.20), 0 6px 12px rgba(2,150,136,0.14), inset 0 2px 6px rgba(255,255,255,0.9)',
            }}
          >
            <div
              aria-hidden="true"
              className="absolute -inset-[3px] -z-10 rounded-full bg-gradient-to-b from-primary-teal/30 to-primary-navy/25"
            />
            <img
              src={markUrl}
              alt="Solvuren emblem"
              className="h-16 w-16 sm:h-24 sm:w-24 object-contain drop-shadow-sm"
            />
            <span className="mt-0.5 sm:mt-1 font-display text-[11px] sm:text-[13px] font-bold tracking-[0.14em] text-primary-navy uppercase">
              Solvuren
            </span>
          </div>

          {/* 6 Bigger Interactive 3D Floating Service Nodes */}
          {services.map((service, idx) => {
            const pos = NODE_POSITIONS[idx] || { angle: idx * 60, depth: 30 };
            const rad = (pos.angle * Math.PI) / 180;
            const radiusPct = 46;
            const left = 50 + Math.cos(rad) * radiusPct;
            const top = 50 + Math.sin(rad) * radiusPct;
            const isHighlighted = activeService?.slug === service.slug;

            return (
              <Link
                key={service.id || service.slug}
                to={service.path || `/services/${service.slug}`}
                onMouseEnter={() => {
                  setHoveredSlug(service.slug);
                  setAutoIdx(idx);
                }}
                onMouseLeave={() => setHoveredSlug(null)}
                onFocus={() => {
                  setHoveredSlug(service.slug);
                  setAutoIdx(idx);
                }}
                onBlur={() => setHoveredSlug(null)}
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  transform: `translate(-50%, -50%) translateZ(${isHighlighted ? pos.depth + 26 : pos.depth}px)`,
                }}
                className={`group absolute z-20 inline-flex items-center gap-2 rounded-full border-2 px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-300 whitespace-nowrap ${
                  isHighlighted
                    ? 'border-primary-teal bg-primary-navy text-white shadow-[0_16px_32px_rgba(0,38,74,0.30)] scale-110'
                    : 'border-white/95 bg-white/95 text-primary-navy shadow-[0_10px_24px_rgba(0,38,74,0.12)] hover:border-primary-teal'
                }`}
              >
                <DynamicIcon
                  name={service.icon}
                  className={`h-4 w-4 sm:h-[18px] sm:w-[18px] shrink-0 ${
                    isHighlighted ? 'text-teal-bright' : 'text-primary-teal'
                  }`}
                />
                <span className="font-label text-[11.5px] sm:text-[13.5px] font-semibold">
                  {SHORT_LABELS[service.slug] || service.shortTitle}
                </span>
              </Link>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Clean floating tooltip chip showing active node */}
      <div className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap">
        <span className="inline-flex items-center gap-2 rounded-full border border-outline bg-white/95 backdrop-blur-sm px-4 py-1.5 font-label text-[12px] text-text-secondary shadow-sm">
          <span
            className={`h-2 w-2 rounded-full ${paused ? 'bg-primary-navy' : 'bg-primary-teal animate-pulse'}`}
            aria-hidden="true"
          />
          {activeService
            ? `${activeService.shortTitle}${paused ? ' — Paused' : ''}`
            : 'Hover or click any node to explore'}
        </span>
      </div>
    </div>
  );
}
