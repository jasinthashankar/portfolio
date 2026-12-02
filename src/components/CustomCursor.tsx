import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hoverVariant, setHoverVariant] = useState<'default' | 'pointer' | 'card'>('default');
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const springX = useSpring(rawX, { stiffness: 460, damping: 30, mass: 0.38 });
  const springY = useSpring(rawY, { stiffness: 460, damping: 30, mass: 0.38 });

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia('(pointer: fine)');
    if (!finePointer.matches) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('[data-cursor="card"]')) {
        setHoverVariant('card');
      } else if (target.closest('a, button, input, textarea, [role="button"], [role="tab"]')) {
        setHoverVariant('pointer');
      } else {
        setHoverVariant('default');
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [prefersReduced, rawX, rawY, visible]);

  if (!enabled) return null;

  const isCard = hoverVariant === 'card';
  const isPointer = hoverVariant === 'pointer';

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[90] hidden lg:block"
      aria-hidden="true"
    >
      <motion.div
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isCard ? 66 : isPointer ? 38 : 26,
          height: isCard ? 28 : isPointer ? 38 : 26,
          borderRadius: isCard ? 9999 : 9999,
          opacity: visible ? 1 : 0,
          borderColor: isCard
            ? 'rgba(66, 217, 255, 0.85)'
            : isPointer
              ? 'rgba(105, 92, 255, 0.95)'
              : 'rgba(185, 169, 255, 0.45)',
          backgroundColor: isCard
            ? 'rgba(16, 22, 41, 0.82)'
            : isPointer
              ? 'rgba(105, 92, 255, 0.14)'
              : 'rgba(105, 92, 255, 0)',
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="fixed left-0 top-0 flex items-center justify-center border backdrop-blur-sm"
      >
        {isCard && (
          <span className="font-mono-tech text-[9px] font-semibold tracking-[0.2em] text-[#42D9FF]">
            INSPECT
          </span>
        )}
      </motion.div>

      <motion.div
        style={{
          x: rawX,
          y: rawY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && !isCard ? 1 : 0,
          scale: isPointer ? 0.65 : 1,
        }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#42D9FF] shadow-[0_0_10px_#42D9FF]"
      />
    </div>
  );
}
