import { ReactNode, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  y = 18,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function KineticLineMask({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={`block py-[0.06em] ${className}`}>{children}</span>;
  }

  return (
    <span className={`block overflow-hidden py-[0.06em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '108%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function MagneticWrap({
  children,
  className = '',
  strength = 0.2,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setPos({
      x: (e.clientX - cx) * strength,
      y: (e.clientY - cy) * strength,
    });
  };

  const reset = () => setPos({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={prefersReduced ? undefined : { x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 300, damping: 24, mass: 0.45 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function SectionSpecHeader({
  index,
  kicker,
  title,
  accentWord,
  description,
  surface = 'dark',
}: {
  index: string;
  kicker: string;
  title: string;
  accentWord?: string;
  description?: string;
  surface?: 'dark' | 'light';
}) {
  const isLight = surface === 'light';

  return (
    <div
      className={`border-b pb-8 ${
        isLight ? 'border-[#0B0B0E]/16' : 'border-[#F4F0E8]/14'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span
            className={`inline-flex shrink-0 whitespace-nowrap items-center border px-2.5 py-1 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] ${
              isLight
                ? 'border-[#5235CE]/35 bg-[#5235CE]/10 text-[#5235CE]'
                : 'border-[#D2F865]/40 bg-[#D2F865]/10 text-[#D2F865]'
            }`}
          >
            SPEC // {index}
          </span>
          <span
            className={`font-mono-tech text-xs uppercase tracking-[0.18em] ${
              isLight ? 'text-[#3B3934]' : 'text-[#C8C4BC]'
            }`}
          >
            {kicker}
          </span>
        </div>

        <span
          className={`hidden font-mono-tech text-xs uppercase tracking-[0.16em] sm:inline ${
            isLight ? 'text-[#0B6E4B]' : 'text-[#8AF2C9]'
          }`}
        >
          CREATIVE DEVELOPER LAB
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 items-end gap-5 lg:grid-cols-12">
        <h2
          className={`font-display text-3xl font-bold leading-[1.14] tracking-tight sm:text-5xl sm:leading-[1.12] lg:col-span-8 lg:text-[3.25rem] ${
            isLight ? 'text-[#0B0B0E]' : 'text-[#F4F0E8]'
          }`}
        >
          {title}{' '}
          {accentWord && (
            <span
              className={`font-editorial font-normal italic ${
                isLight ? 'text-[#5235CE]' : 'text-[#B6A6FF]'
              }`}
            >
              {accentWord}
            </span>
          )}
        </h2>
        {description && (
          <p
            className={`text-[15px] leading-relaxed sm:text-base lg:col-span-4 ${
              isLight ? 'text-[#2B2925]' : 'text-[#D6D2C9]'
            }`}
          >
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
