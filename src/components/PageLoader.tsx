import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export function PageLoader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), 1050);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="page-loader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060913] px-6"
          aria-hidden="true"
        >
          <div className="relative flex flex-col items-center gap-6">
            {/* Geometric rotating prism frame */}
            <div className="relative flex h-20 w-20 items-center justify-center">
              <motion.div
                animate={{ rotate: 90 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 border border-[#695CFF]/50 bg-[#101629]/80 shadow-[0_0_50px_rgba(105,92,255,0.28)]"
              />
              <motion.div
                animate={{ rotate: -45 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-2 border border-[#42D9FF]/45"
              />
              <span className="relative font-display text-2xl font-bold tracking-tight text-[#F4F3FF]">
                JS
              </span>
            </div>

            <div className="flex flex-col items-center gap-2.5">
              <div className="overflow-hidden">
                <motion.p
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="font-mono-tech text-[11px] uppercase tracking-[0.34em] text-[#B9A9FF]"
                >
                  JASINTHA S // PORTFOLIO
                </motion.p>
              </div>
              <div className="h-[2px] w-48 overflow-hidden bg-[#101629]">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full bg-gradient-to-r from-[#695CFF] via-[#B9A9FF] to-[#42D9FF]"
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
