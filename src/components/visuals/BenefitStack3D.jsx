import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Lock, ShieldCheck, TrendingUp } from 'lucide-react';

const DEFAULT_CARDS = [
  {
    title: 'Steady cash flow with clean, error-free bills.',
    sub: 'Clean claims sent daily',
    bg: 'from-[#029688] to-[#006B60]',
    rim: '#004A42',
    text: 'text-white',
    subText: 'text-white/85',
    iconBg: 'bg-white/15 text-white',
    Icon: TrendingUp,
  },
  {
    title: 'Fewer claim rejections through careful coding.',
    sub: 'Checked before sending',
    bg: 'from-[#0B3E6D] to-[#00264A]',
    rim: '#00152B',
    text: 'text-white',
    subText: 'text-white/85',
    iconBg: 'bg-white/15 text-white',
    Icon: Check,
  },
  {
    title: 'Updated with HIPAA, Medicare, and insurer rules.',
    sub: 'Private & latest rules',
    bg: 'from-white to-[#EAF0F4]',
    rim: '#B7C6D2',
    text: 'text-primary-navy',
    subText: 'text-text-secondary',
    iconBg: 'bg-teal-tint text-teal-deep',
    Icon: ShieldCheck,
  },
];

/**
 * Large 3D shuffling card deck.
 * Smoothly sends the front card backward and underneath the stack while the
 * second card glides forward to the top. Pauses immediately on hover or focus.
 */
export function BenefitStack3D({ items = [] }) {
  const prefersReduced = useReducedMotion();
  const cards = DEFAULT_CARDS.map((base, idx) => ({
    ...base,
    title: items[idx]?.title || base.title,
    sub: items[idx]?.description?.trim() || base.sub,
    Icon: idx === 2 && !items[2] ? Lock : base.Icon,
  }));

  const count = cards.length;
  const [frontIdx, setFrontIdx] = useState(0);
  const [leavingIdx, setLeavingIdx] = useState(null);
  const [paused, setPaused] = useState(false);
  const leavingTimerRef = useRef(null);

  const shuffleNext = useCallback(() => {
    setFrontIdx((prev) => {
      setLeavingIdx(prev);
      if (leavingTimerRef.current) window.clearTimeout(leavingTimerRef.current);
      leavingTimerRef.current = window.setTimeout(() => {
        setLeavingIdx(null);
      }, 720);
      return (prev + 1) % count;
    });
  }, [count]);

  useEffect(() => {
    return () => {
      if (leavingTimerRef.current) window.clearTimeout(leavingTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (prefersReduced || paused || count <= 1) return undefined;
    const timer = window.setInterval(shuffleNext, 2200);
    return () => window.clearInterval(timer);
  }, [prefersReduced, paused, count, shuffleNext]);

  const jumpTo = (targetIdx) => {
    if (targetIdx === frontIdx) return;
    setLeavingIdx(frontIdx);
    setFrontIdx(targetIdx);
    if (leavingTimerRef.current) window.clearTimeout(leavingTimerRef.current);
    leavingTimerRef.current = window.setTimeout(() => {
      setLeavingIdx(null);
    }, 720);
  };

  return (
    <div
      className="flex flex-col items-center gap-5 select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        className="relative flex h-[300px] sm:h-[330px] w-full max-w-[440px] items-start justify-center pt-5"
        style={{ perspective: '1200px' }}
      >
        {cards.map((card, idx) => {
          const Icon = card.Icon;
          const pos = (idx - frontIdx + count) % count;
          const isLeaving = idx === leavingIdx;

          // Front (0), Middle (1), Bottom/Back (2)
          const restingY = pos === 0 ? 0 : pos === 1 ? 46 : 92;
          const restingScale = pos === 0 ? 1 : pos === 1 ? 0.945 : 0.89;
          const restingOpacity = pos === 0 ? 1 : pos === 1 ? 0.94 : 0.86;
          const zIndex = isLeaving ? 5 : pos === 0 ? 30 : pos === 1 ? 20 : 10;

          const animateTarget = isLeaving && !prefersReduced
            ? {
                y: [0, -34, 92],
                x: [0, 38, 0],
                scale: [1, 0.94, 0.89],
                rotateX: [16, 26, 16],
                rotateZ: [-5, 4, -5],
                opacity: [1, 0.92, 0.86],
              }
            : {
                y: restingY,
                x: 0,
                scale: restingScale,
                rotateX: 16,
                rotateZ: pos === 0 ? -4 : pos === 1 ? -2 : -5,
                opacity: restingOpacity,
              };

          return (
            <motion.button
              key={`card-${idx}`}
              type="button"
              onClick={shuffleNext}
              aria-label={`Shuffle card deck (${card.title})`}
              initial={false}
              animate={animateTarget}
              transition={
                isLeaving && !prefersReduced
                  ? { duration: 0.72, times: [0, 0.42, 1], ease: [0.42, 0, 0.2, 1] }
                  : { duration: 0.62, ease: [0.22, 1, 0.36, 1] }
              }
              style={{
                zIndex,
                transformStyle: 'preserve-3d',
                boxShadow: `0 9px 0 ${card.rim}, 0 24px 40px rgba(0,38,74,0.18)`,
              }}
              className={`absolute w-[276px] sm:w-[376px] min-h-[144px] sm:min-h-[164px] rounded-lg border border-white/35 bg-gradient-to-br ${card.bg} px-5 sm:px-6 py-5 flex items-center gap-4 text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-navy ${card.text}`}
            >
              <div
                className={`inline-flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-md ${card.iconBg}`}
              >
                <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.2} aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1 flex flex-col gap-1.5">
                <span
                  className={`font-label text-[11px] font-bold uppercase tracking-[0.12em] ${card.subText}`}
                >
                  {String(idx + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                </span>
                <div className="font-display text-[17px] sm:text-[19px] font-bold leading-snug text-pretty">
                  {card.title}
                </div>
                <div className={`font-body text-[13px] sm:text-[14px] leading-snug ${card.subText}`}>
                  {card.sub}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Shuffle indicators + hover status */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <div className="flex items-center gap-2">
          {cards.map((_, idx) => (
            <button
              key={`deck-dot-${idx}`}
              type="button"
              aria-label={`Show card ${idx + 1}`}
              onClick={() => jumpTo(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === frontIdx ? 'w-8 bg-primary-teal' : 'w-2.5 bg-outline hover:bg-primary-navy/45'
              }`}
            />
          ))}
        </div>
        <span className="font-label text-[11.5px] text-text-secondary">
          {paused ? 'Paused — hover off to continue' : 'Shuffles smoothly — click or hover'}
        </span>
      </div>
    </div>
  );
}
