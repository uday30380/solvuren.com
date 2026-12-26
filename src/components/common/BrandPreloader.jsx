import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { COMPANY_INFO } from '../../data/company';

import { useSiteContent } from '../../context/SiteContentContext';

export function BrandPreloader({ onComplete }) {
  const { content } = useSiteContent();
  const settings = content.settings || {};
  const brandWord = settings.brandShort || 'Solvuren';
  const letters = brandWord.split('');
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = prefersReducedMotion ? 420 : 1550;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, duration);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!visible && onComplete) {
      const doneTimer = window.setTimeout(onComplete, 420);
      return () => window.clearTimeout(doneTimer);
    }
    return undefined;
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="brand-preloader"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-surface-white px-6"
        >
          {/* Subtle top brand rule */}
          <div className="fixed top-0 left-0 right-0 h-[3px] bg-surface-subtle overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: prefersReducedMotion ? 0.25 : 1.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformOrigin: 'left center' }}
              className="h-full w-full bg-primary-navy"
            />
          </div>

          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-4 sm:gap-5">
              {/* Official Solvuren emblem mark — subtle 2D settle */}
              <motion.img
                src={settings.markLightUrl || COMPANY_INFO.markLightUrl}
                alt=""
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="h-14 w-14 sm:h-[68px] sm:w-[68px] object-contain shrink-0"
              />

              {/* Letter-by-letter masked wordmark reveal */}
              <div className="flex flex-col">
                <div
                  className="flex items-baseline overflow-hidden pb-0.5"
                  style={{ lineHeight: 1.05 }}
                >
                  {letters.map((char, index) => (
                    <motion.span
                      key={`${char}-${index}`}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, y: 0 }
                          : { opacity: 0, y: '100%' }
                      }
                      animate={{ opacity: 1, y: '0%' }}
                      transition={{
                        duration: prefersReducedMotion ? 0.15 : 0.46,
                        delay: prefersReducedMotion ? 0 : 0.14 + index * 0.055,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block font-display text-[36px] sm:text-[48px] font-extrabold tracking-[-0.03em] text-primary-navy"
                    >
                      {char}
                    </motion.span>
                  ))}
                </div>

                {/* Subtitle fades & settles calmly beneath */}
                <motion.span
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.15 : 0.45,
                    delay: prefersReducedMotion ? 0 : 0.68,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-1 font-label text-[10.5px] sm:text-[12.5px] font-semibold tracking-[0.26em] text-primary-teal uppercase"
                >
                  {settings.brandSubtitle || 'Healthcare Solutions'}
                </motion.span>
              </div>
            </div>

            {/* Whisper-thin horizontal progress rule */}
            <div className="h-[1.5px] w-48 sm:w-64 bg-outline overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0.25 : 1.28,
                  delay: prefersReducedMotion ? 0 : 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full bg-primary-teal"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
