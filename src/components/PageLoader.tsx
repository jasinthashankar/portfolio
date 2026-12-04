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
    const timer = window.setTimeout(() => setVisible(false), 320);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#F3EBDD] px-6 text-[#292725]"
          aria-hidden="true"
        >
          <div className="border-b-2 border-[#542333] pb-2">
            <span className="font-mono-tech text-xs font-medium tracking-[0.2em] text-[#542333]">
              JASINTHA S.
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
