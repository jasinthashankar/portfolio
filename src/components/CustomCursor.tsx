import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState<'default' | 'link' | 'inspect'>('default');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 360, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    if (!finePointer) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setCursorMode('default');
        return;
      }

      if (target.closest('[data-cursor="inspect"]')) {
        setCursorMode('inspect');
      } else if (target.closest('a, button, [role="button"], input, textarea')) {
        setCursorMode('link');
      } else {
        setCursorMode('default');
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReduced, mouseX, mouseY]);

  if (!enabled || !visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[105]" aria-hidden="true">
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: cursorMode === 'inspect' ? 76 : cursorMode === 'link' ? 40 : 24,
          height: cursorMode === 'inspect' ? 30 : cursorMode === 'link' ? 40 : 24,
          borderRadius: cursorMode === 'inspect' ? 4 : 9999,
          marginLeft: cursorMode === 'inspect' ? -38 : cursorMode === 'link' ? -20 : -12,
          marginTop: cursorMode === 'inspect' ? -15 : cursorMode === 'link' ? -20 : -12,
        }}
        transition={{ duration: 0.16 }}
        className="flex items-center justify-center border border-[#D2F865] bg-[#0B0B0E]/75 mix-blend-difference backdrop-blur-[1px]"
      >
        {cursorMode === 'inspect' && (
          <span className="font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-[#D2F865]">
            INSPECT
          </span>
        )}
      </motion.div>
    </div>
  );
}
