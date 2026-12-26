import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { DynamicIcon } from '../common/IconMap';
import { useSiteContent } from '../../context/SiteContentContext';
import { getAllDisplayServices } from '../../utils/serviceDisplay';

const SHORT_LABELS = {
  'medical-billing-coding': 'Billing',
  'revenue-cycle-management': 'RCM',
  'insurance-verification': 'Verification',
  'denial-management': 'Appeals',
  'patient-representative': 'Patient Help',
  'medical-scribe': 'Scribe',
  'medical-coding-staffing': 'Staffing',
};

/**
 * Razor-sharp interactive 3D orbital showcase centered on the official Solvuren emblem.
 * Keeps generous spacing around every node, crisp orbital connector tracks,
 * zero overlapping caption chip, and sharp text rendering with 2s auto-cycling.
 */
export function HeroLogoShowcase3D() {
  const { content } = useSiteContent();
  const markUrl = content.settings?.markLightUrl || '/images/solvuren-mark.png';
  const services = getAllDisplayServices(content).slice(0, 7);
  const total = Math.max(services.length, 1);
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
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 180,
    damping: 24,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 24,
  });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, -20]);

  const handleMouseMove = (e) => {
    if (prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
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
      onMouseEnter={() => setPaused(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative mx-auto flex w-full max-w-[540px] flex-col items-center gap-10 sm:gap-12 pt-5 sm:pt-6 select-none"
    >
      {/* Orbital Stage */}
      <div
        className="relative flex h-[300px] w-[300px] sm:h-[430px] sm:w-[430px] items-center justify-center"
        style={{ perspective: '1400px' }}
      >
        {/* Subtle clean brand radial backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-full blur-3xl opacity-30"
          style={{
            background:
              'radial-gradient(circle at 38% 32%, rgba(2,150,136,0.42), transparent 56%), radial-gradient(circle at 68% 68%, rgba(0,38,74,0.28), transparent 60%)',
          }}
        />

        {/* Gently tilted 3D background rings (kept strictly behind nodes & text for 100% sharpness) */}
        <motion.div
          aria-hidden="true"
          style={{
            rotateX: prefersReduced ? 0 : rotateX,
            rotateY: prefersReduced ? 0 : rotateY,
            y: prefersReduced ? 0 : scrollY,
            transformStyle: 'preserve-3d',
          }}
          className="pointer-events-none absolute inset-0"
        >
          {/* Crisp flat node track circle */}
          <div className="absolute inset-[4%] rounded-full border border-primary-navy/15" />

          {/* Tilted architectural ellipse ring */}
          <div
            className="absolute inset-[-2%]"
            style={{
              transform: 'rotateX(62deg) rotateZ(-14deg)',
              transformStyle: 'preserve-3d',
            }}
          >
            <div className="h-full w-full rounded-full border-[1.5px] border-primary-navy/20 shadow-[inset_0_0_24px_rgba(2,150,136,0.08)]" />
          </div>

          {/* Tilted spinning dashed teal ring */}
          <div
            className="absolute inset-[6%]"
            style={{
              transform: 'rotateX(66deg) rotateY(14deg)',
              transformStyle: 'preserve-3d',
            }}
          >
            <motion.div
              animate={prefersReduced ? undefined : { rotateZ: 360 }}
              transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
              className="h-full w-full rounded-full border-[1.5px] border-dashed border-primary-teal/65"
            />
          </div>

          {/* Crisp SVG spoke connectors from center out to all 6 nodes */}
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full overflow-visible"
          >
            {services.map((service, idx) => {
              const angle = -90 + (idx * 360) / total;
              const rad = (angle * Math.PI) / 180;
              const x2 = 50 + Math.cos(rad) * 46;
              const y2 = 50 + Math.sin(rad) * 46;
              const isHighlighted = activeService?.slug === service.slug;
              return (
                <line
                  key={`spoke-${service.id || idx}`}
                  x1="50"
                  y1="50"
                  x2={x2}
                  y2={y2}
                  stroke={isHighlighted ? '#029688' : 'rgba(0,38,74,0.14)'}
                  strokeWidth={isHighlighted ? 0.65 : 0.35}
                  strokeDasharray={isHighlighted ? 'none' : '1.4 1.4'}
                />
              );
            })}
          </svg>
        </motion.div>

        {/* Center Solvuren Emblem Medallion — razor-sharp, clean margin */}
        <div
          className="relative z-10 flex h-28 w-28 sm:h-[154px] sm:w-[154px] flex-col items-center justify-center rounded-full border border-outline/90 bg-white"
          style={{
            boxShadow:
              '0 18px 40px rgba(0,38,74,0.15), 0 4px 0 #E1E8EE, inset 0 2px 4px rgba(255,255,255,1)',
          }}
        >
          <img
            src={markUrl}
            alt="Solvuren emblem"
            className="h-14 w-14 sm:h-[82px] sm:w-[82px] object-contain"
          />
          <span className="mt-1 font-display text-[10px] sm:text-[12px] font-bold tracking-[0.16em] text-primary-navy uppercase">
            Solvuren
          </span>
        </div>

        {/* Crisp Interactive Service Pills — evenly spaced around emblem, zero bitmap blur */}
        {services.map((service, idx) => {
          const angle = -90 + (idx * 360) / total;
          const rad = (angle * Math.PI) / 180;
          // Slightly wider horizontal ellipse on desktop keeps side labels well clear of the center emblem
          const rx = 49;
          const ry = 46;
          const left = 50 + Math.cos(rad) * rx;
          const top = 50 + Math.sin(rad) * ry;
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
                transform: 'translate(-50%, -50%)',
              }}
              className={`group absolute z-20 inline-flex items-center gap-1.5 sm:gap-2 rounded-full border px-2.5 sm:px-4 py-1.5 sm:py-2 whitespace-nowrap transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-navy ${
                isHighlighted
                  ? 'border-primary-teal bg-primary-navy text-white ring-4 ring-primary-teal/20 shadow-[0_12px_28px_rgba(0,38,74,0.28)]'
                  : 'border-outline bg-white text-primary-navy shadow-[0_8px_20px_rgba(0,38,74,0.09)] hover:border-primary-teal'
              }`}
            >
              <DynamicIcon
                name={service.icon}
                className={`h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 ${
                  isHighlighted ? 'text-teal-bright' : 'text-primary-teal'
                }`}
                strokeWidth={2.1}
              />
              <span className="font-label text-[11px] sm:text-[13px] font-semibold tracking-[-0.005em]">
                {SHORT_LABELS[service.slug] || service.shortTitle}
              </span>
            </Link>
          );
        })}
      </div>

      {/* Caption Chip in normal layout flow — guaranteed clean gap below "Appeals" */}
      {activeService && (
        <Link
          to={activeService.path || `/services/${activeService.slug}`}
          className="inline-flex items-center gap-2.5 rounded-full border border-outline bg-white px-4 py-2 font-label text-[12.5px] font-medium text-primary-navy shadow-[0_8px_20px_rgba(0,38,74,0.06)] hover:border-primary-teal transition-colors"
        >
          <span
            className={`h-2 w-2 rounded-full shrink-0 ${
              paused ? 'bg-primary-navy' : 'bg-primary-teal animate-pulse'
            }`}
            aria-hidden="true"
          />
          <span>{activeService.title}</span>
          <ArrowRight className="h-3.5 w-3.5 text-primary-teal shrink-0" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
