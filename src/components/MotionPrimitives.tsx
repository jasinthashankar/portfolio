import { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  y = 14,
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
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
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
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function SectionSpecHeader({
  index,
  kicker,
  title,
  accentWord,
  description,
  surface = 'light',
}: {
  index: string;
  kicker: string;
  title: string;
  accentWord?: string;
  description?: string;
  surface?: 'light' | 'dark';
}) {
  const isDark = surface === 'dark';

  return (
    <div
      className={`border-b pb-8 ${
        isDark ? 'border-[#FAF8F3]/14' : 'border-[#DDD6C8]'
      }`}
    >
      <div className="flex flex-wrap items-center gap-3">
        <span
          className={`font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] ${
            isDark ? 'text-[#B9CE8B]' : 'text-[#3D5527]'
          }`}
        >
          {index}
        </span>
        <span
          className={isDark ? 'text-[#FAF8F3]/30' : 'text-[#B8B0A0]'}
          aria-hidden="true"
        >
          /
        </span>
        <span
          className={`font-mono-tech text-xs uppercase tracking-[0.16em] ${
            isDark ? 'text-[#C9C4B8]' : 'text-[#5E5B52]'
          }`}
        >
          {kicker}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 items-end gap-5 lg:grid-cols-12">
        <h2
          className={`font-display text-3xl font-bold leading-[1.14] tracking-tight sm:text-5xl sm:leading-[1.12] lg:col-span-7 lg:text-[3.15rem] ${
            isDark ? 'text-[#FAF8F3]' : 'text-[#171717]'
          }`}
        >
          {title}{' '}
          {accentWord && (
            <span
              className={`font-editorial font-normal italic ${
                isDark ? 'text-[#B9CE8B]' : 'text-[#3D5527]'
              }`}
            >
              {accentWord}
            </span>
          )}
        </h2>
        {description && (
          <p
            className={`text-[15px] leading-relaxed sm:text-base lg:col-span-5 ${
              isDark ? 'text-[#D6D1C6]' : 'text-[#4A473F]'
            }`}
          >
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
