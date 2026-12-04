import { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  y = 12,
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
      transition={{ duration: 0.44, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionSpecHeader({
  index,
  kicker,
  title,
  description,
  surface = 'sand',
}: {
  index: string;
  kicker: string;
  title: string;
  description?: string;
  surface?: 'sand' | 'burgundy';
}) {
  const isBurgundy = surface === 'burgundy';

  return (
    <div
      className={`border-b pb-7 ${
        isBurgundy ? 'border-[#F3EBDD]/20' : 'border-[#D9C9B9]'
      }`}
    >
      <div className="flex flex-wrap items-center gap-3">
        <span
          className={`font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] ${
            isBurgundy ? 'text-[#D9C9B9]' : 'text-[#542333]'
          }`}
        >
          {index}
        </span>
        <span
          className={isBurgundy ? 'text-[#F3EBDD]/30' : 'text-[#D9C9B9]'}
          aria-hidden="true"
        >
          /
        </span>
        <span
          className={`font-mono-tech text-xs uppercase tracking-[0.14em] ${
            isBurgundy ? 'text-[#EAE0D3]' : 'text-[#777B50]'
          }`}
        >
          {kicker}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 items-end gap-4 lg:grid-cols-12">
        <h2
          className={`font-display text-3xl font-bold leading-[1.14] tracking-tight sm:text-4xl lg:col-span-7 lg:text-[2.65rem] ${
            isBurgundy ? 'text-[#F3EBDD]' : 'text-[#292725]'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`text-[15px] leading-relaxed sm:text-base lg:col-span-5 ${
              isBurgundy ? 'text-[#EADFD2]' : 'text-[#57524C]'
            }`}
          >
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
