import { motion, useReducedMotion } from 'framer-motion';
import { CREATIVE_SIDE } from '../data/portfolio';
import { SectionDivider } from './MotionPrimitives';

function InterestIllustration({
  id,
  accent,
  prefersReduced,
}: {
  id: string;
  accent: string;
  prefersReduced: boolean | null;
}) {
  switch (id) {
    case 'creativity':
      return (
        <svg viewBox="0 0 120 88" fill="none" className="h-20 w-28" aria-hidden="true">
          <motion.path
            initial={prefersReduced ? undefined : { pathLength: 0.3, opacity: 0.5 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            d="M60 12C72 24 72 44 60 56C48 44 48 24 60 12Z"
            stroke={accent}
            strokeWidth="1.4"
            fill="rgba(185,169,255,0.08)"
          />
          <motion.path
            initial={prefersReduced ? undefined : { pathLength: 0.3 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.15 }}
            d="M34 38C48 36 58 46 60 58C46 60 36 50 34 38Z"
            stroke="#42D9FF"
            strokeWidth="1.2"
          />
          <motion.path
            initial={prefersReduced ? undefined : { pathLength: 0.3 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.25 }}
            d="M86 38C72 36 62 46 60 58C74 60 84 50 86 38Z"
            stroke="#42D9FF"
            strokeWidth="1.2"
          />
          <circle cx="60" cy="64" r="3" fill={accent} />
          <circle cx="60" cy="74" r="1.5" fill="#42D9FF" />
          <path
            d="M24 68C40 76 80 76 96 68"
            stroke={accent}
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
        </svg>
      );
    case 'curiosity':
      return (
        <svg viewBox="0 0 120 88" fill="none" className="h-20 w-28" aria-hidden="true">
          <motion.circle
            cx="60"
            cy="44"
            r="24"
            stroke={accent}
            strokeOpacity="0.4"
            strokeDasharray="4 4"
            animate={prefersReduced ? undefined : { rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '60px 44px' }}
          />
          <circle cx="60" cy="44" r="12" stroke="#695CFF" strokeWidth="1.3" />
          <line x1="22" y1="62" x2="60" y2="44" stroke={accent} strokeWidth="1.2" />
          <line x1="60" y1="44" x2="96" y2="24" stroke="#B9A9FF" strokeWidth="1.2" />
          <circle cx="22" cy="62" r="3.5" fill="#695CFF" />
          <circle cx="60" cy="44" r="4" fill={accent} />
          <circle cx="96" cy="24" r="3.5" fill="#B9A9FF" />
        </svg>
      );
    case 'entertainment':
      return (
        <svg viewBox="0 0 120 88" fill="none" className="h-20 w-28" aria-hidden="true">
          <rect x="16" y="18" width="88" height="52" stroke={accent} strokeOpacity="0.4" strokeWidth="1.2" />
          <rect x="24" y="48" width="5" height="14" fill="#42D9FF" fillOpacity="0.85" />
          <rect x="34" y="36" width="5" height="26" fill={accent} />
          <rect x="44" y="28" width="5" height="34" fill="#B9A9FF" />
          <rect x="54" y="40" width="5" height="22" fill="#42D9FF" fillOpacity="0.7" />
          <circle cx="82" cy="44" r="13" stroke="#B9A9FF" strokeWidth="1.2" />
          <circle cx="82" cy="44" r="4" fill={accent} />
        </svg>
      );
    case 'sports':
    default:
      return (
        <svg viewBox="0 0 120 88" fill="none" className="h-20 w-28" aria-hidden="true">
          <rect x="18" y="20" width="84" height="48" stroke={accent} strokeOpacity="0.4" strokeWidth="1.2" />
          <line x1="60" y1="20" x2="60" y2="68" stroke="#B9A9FF" strokeOpacity="0.45" strokeDasharray="3 3" />
          <motion.path
            initial={prefersReduced ? undefined : { pathLength: 0.2 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            d="M24 58C44 26 74 22 96 42"
            stroke={accent}
            strokeWidth="1.5"
          />
          <circle cx="96" cy="42" r="4.5" fill={accent} />
        </svg>
      );
  }
}

export function CreativeSideSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="creative-side" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionDivider index="02" label="BEYOND THE SCREEN" />

        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#F4F3FF] sm:text-4xl lg:text-[2.95rem]">
              There&apos;s More to Me.
            </h2>
            <p className="mt-2.5 max-w-xl text-sm text-[#8E9BB8] sm:text-base">
              Outside of compilers and architectures, my creative rhythm is shaped by art, curiosity, storytelling, and sport.
            </p>
          </div>
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#B9A9FF]">
            Human Craft &amp; Balance
          </span>
        </div>

        {/* Asymmetric Editorial Grid (7/5 + 5/7 rhythm) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {CREATIVE_SIDE.map((item, idx) => {
            const colSpan =
              idx === 0
                ? 'md:col-span-7'
                : idx === 1
                  ? 'md:col-span-5'
                  : idx === 2
                    ? 'md:col-span-5'
                    : 'md:col-span-7';

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: prefersReduced ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className={`group relative overflow-hidden border border-[#B9A9FF]/16 bg-gradient-to-br from-[#101629]/90 via-[#0B1020] to-[#080B16] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#B9A9FF]/40 sm:p-8 ${colSpan}`}
              >
                {/* Top Accent Line */}
                <div
                  className="absolute inset-x-0 top-0 h-[2px] opacity-70 transition-opacity group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(90deg, ${item.accent}, transparent)`,
                  }}
                  aria-hidden="true"
                />

                <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
                  <div className="flex-1">
                    <span
                      className="inline-block border px-2.5 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em]"
                      style={{
                        borderColor: `${item.accent}55`,
                        backgroundColor: `${item.accent}1A`,
                        color: item.accent === '#695CFF' ? '#B9A9FF' : item.accent,
                      }}
                    >
                      {item.category}
                    </span>

                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#F4F3FF]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#A7B3CE]">
                      {item.description}
                    </p>
                  </div>

                  <div className="shrink-0 self-end transition-transform duration-300 group-hover:scale-105 sm:self-start">
                    <InterestIllustration
                      id={item.id}
                      accent={item.accent}
                      prefersReduced={prefersReduced}
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
