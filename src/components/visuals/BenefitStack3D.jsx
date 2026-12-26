import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Check, Lock, ShieldCheck, TrendingUp } from 'lucide-react';

/**
 * Scroll-triggered 3D exploded isometric layer stack.
 * As the user scrolls past, the 3 solid plates smoothly separate vertically
 * to communicate speed, accuracy, and privacy with minimal words.
 */
export function BenefitStack3D({ items = [] }) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const topY = useTransform(scrollYProgress, [0.1, 0.55], [0, -34]);
  const midY = useTransform(scrollYProgress, [0.1, 0.55], [0, 0]);
  const botY = useTransform(scrollYProgress, [0.1, 0.55], [0, 34]);

  const layers = [
    {
      label: items[0]?.title || 'Faster Payments',
      sub: 'Clean claims sent daily',
      bg: 'from-[#029688] to-[#006B60]',
      rim: '#004A42',
      text: 'text-white',
      Icon: TrendingUp,
      y: topY,
      z: 30,
    },
    {
      label: items[1]?.title || 'Fewer Rejections',
      sub: 'Careful coding checks',
      bg: 'from-[#0B3E6D] to-[#00264A]',
      rim: '#00152B',
      text: 'text-white',
      Icon: Check,
      y: midY,
      z: 20,
    },
    {
      label: items[2]?.title || 'Safe & Updated',
      sub: 'Private & latest rules',
      bg: 'from-white to-[#EAF0F4]',
      rim: '#B7C6D2',
      text: 'text-primary-navy',
      Icon: items[2] ? ShieldCheck : Lock,
      y: botY,
      z: 10,
    },
  ];

  return (
    <div
      ref={ref}
      className="relative flex h-[310px] sm:h-[340px] w-full items-center justify-center select-none"
      style={{ perspective: '1000px' }}
    >
      <div className="relative h-[220px] w-[260px] sm:w-[300px] flex items-center justify-center">
        {layers.map((layer, idx) => {
          const Icon = layer.Icon;
          return (
            <motion.div
              key={layer.label}
              style={{
                y: prefersReduced ? (idx - 1) * 44 : layer.y,
                zIndex: layer.z,
                rotateX: 48,
                rotateZ: -26,
                transformStyle: 'preserve-3d',
                boxShadow: `0 8px 0 ${layer.rim}, 0 22px 34px rgba(0,38,74,0.18)`,
              }}
              className={`absolute h-[112px] w-[230px] sm:w-[270px] rounded-md border border-white/30 bg-gradient-to-br ${layer.bg} px-5 py-4 flex items-center gap-3.5 ${layer.text}`}
            >
              <div
                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm ${
                  idx === 2 ? 'bg-teal-tint text-teal-deep' : 'bg-white/15 text-white'
                }`}
              >
                <Icon className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="font-display text-[15px] font-bold leading-tight truncate">
                  {layer.label}
                </div>
                <div
                  className={`font-body text-[12px] mt-0.5 truncate ${
                    idx === 2 ? 'text-text-secondary' : 'text-white/80'
                  }`}
                >
                  {layer.sub}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
