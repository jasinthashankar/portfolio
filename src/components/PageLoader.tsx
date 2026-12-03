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
    const timer = window.setTimeout(() => setVisible(false), 520);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#0B0B0E] px-6 text-[#F4F0E8]"
          aria-hidden="true"
        >
          <div className="flex items-center gap-3 border border-[#F4F0E8]/20 bg-[#131318] px-4 py-2.5">
            <span className="h-2.5 w-2.5 bg-[#D2F865]" />
            <span className="font-mono-tech text-xs font-medium tracking-[0.22em] text-[#F4F0E8]">
              LAB // JASINTHA S.
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
