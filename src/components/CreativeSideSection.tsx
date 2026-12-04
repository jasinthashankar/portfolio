import { motion, useReducedMotion } from 'framer-motion';
import { CREATIVE_SIDE } from '../data/portfolio';
import { SectionSpecHeader } from './MotionPrimitives';

function JournalMotif({ id, accent }: { id: string; accent: string }) {
  if (id === 'drawing') {
    return (
      <svg viewBox="0 0 120 72" className="h-16 w-28" fill="none" aria-hidden="true">
        <path d="M12 56 C30 18, 54 14, 72 42 T108 20" stroke={accent} strokeWidth="1.6" />
        <path d="M12 60 L108 60" stroke="#F4F0E8" strokeOpacity="0.25" strokeDasharray="3 3" />
        <circle cx="72" cy="42" r="4" fill={accent} />
      </svg>
    );
  }
  if (id === 'mehndi') {
    return (
      <svg viewBox="0 0 120 72" className="h-16 w-28" fill="none" aria-hidden="true">
        <circle cx="60" cy="36" r="24" stroke={accent} strokeWidth="1.3" strokeOpacity="0.85" />
        <circle cx="60" cy="36" r="14" stroke="#F4F0E8" strokeWidth="1" strokeOpacity="0.45" />
        <path d="M60 8 L66 24 L60 36 L54 24 Z" fill={accent} fillOpacity="0.45" />
        <path d="M60 64 L66 48 L60 36 L54 48 Z" fill={accent} fillOpacity="0.45" />
        <path d="M32 36 L48 30 L60 36 L48 42 Z" fill={accent} fillOpacity="0.45" />
        <path d="M88 36 L72 30 L60 36 L72 42 Z" fill={accent} fillOpacity="0.45" />
      </svg>
    );
  }
  if (id === 'music') {
    return (
      <svg viewBox="0 0 120 72" className="h-16 w-28" fill="none" aria-hidden="true">
        {[18, 30, 42, 54, 66, 78, 90, 102].map((x, idx) => {
          const h = [18, 34, 24, 46, 30, 42, 22, 16][idx];
          return (
            <rect
              key={x}
              x={x - 2}
              y={36 - h / 2}
              width="4"
              height={h}
              fill={idx % 2 === 0 ? accent : '#F4F0E8'}
              fillOpacity={idx % 2 === 0 ? 0.9 : 0.35}
            />
          );
        })}
      </svg>
    );
  }
  if (id === 'movies') {
    return (
      <svg viewBox="0 0 120 72" className="h-16 w-28" fill="none" aria-hidden="true">
        <rect x="14" y="14" width="92" height="44" stroke={accent} strokeWidth="1.4" />
        <line x1="14" y1="24" x2="106" y2="24" stroke="#F4F0E8" strokeOpacity="0.25" />
        <line x1="14" y1="48" x2="106" y2="48" stroke="#F4F0E8" strokeOpacity="0.25" />
        <polygon points="55,30 70,36 55,42" fill={accent} />
      </svg>
    );
  }
  if (id === 'cricket') {
    return (
      <svg viewBox="0 0 120 72" className="h-16 w-28" fill="none" aria-hidden="true">
        <line x1="20" y1="54" x2="100" y2="54" stroke="#F4F0E8" strokeOpacity="0.35" />
        <line x1="48" y1="22" x2="48" y2="54" stroke={accent} strokeWidth="1.8" />
        <line x1="56" y1="22" x2="56" y2="54" stroke={accent} strokeWidth="1.8" />
        <line x1="64" y1="22" x2="64" y2="54" stroke={accent} strokeWidth="1.8" />
        <line x1="46" y1="22" x2="66" y2="22" stroke="#F4F0E8" strokeWidth="2" />
        <circle cx="88" cy="24" r="6" fill={accent} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 72" className="h-16 w-28" fill="none" aria-hidden="true">
      <rect x="18" y="14" width="84" height="44" stroke="#F4F0E8" strokeOpacity="0.3" />
      <line x1="60" y1="14" x2="60" y2="58" stroke="#F4F0E8" strokeOpacity="0.45" strokeDasharray="3 3" />
      <path d="M24 48 Q60 10 96 36" stroke={accent} strokeWidth="1.6" />
      <circle cx="96" cy="36" r="5" fill={accent} />
    </svg>
  );
}

export function CreativeSideSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="journal"
      className="relative overflow-hidden bg-[#131318] py-20 text-[#F4F0E8] sm:py-28"
    >
      <div className="bg-studio-grain pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSpecHeader
          index="04"
          kicker="Personal Journal & Culture"
          title="BEYOND"
          accentWord="technology."
          description="Software takes shape at the intersection of craft, rhythm, and observation. Six disciplines outside code that sharpen how I think and design."
          surface="dark"
        />

        {/* Editorial 6-Spread Journal Grid (asymmetric widths) */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-12">
          {CREATIVE_SIDE.map((item, idx) => {
            const spanClass =
              idx === 0 || idx === 3 || idx === 4
                ? 'md:col-span-7'
                : 'md:col-span-5';

            return (
              <motion.article
                key={item.id}
                initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.45, delay: Math.min(idx, 3) * 0.06 }}
                className={`group relative flex flex-col justify-between border border-[#F4F0E8]/14 bg-[#0B0B0E] p-6 transition-colors hover:border-[#F4F0E8]/40 sm:p-8 ${spanClass}`}
              >
                <div
                  className="absolute inset-x-0 top-0 h-[2px] transition-opacity"
                  style={{ backgroundColor: item.accent }}
                  aria-hidden="true"
                />

                <div>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span
                        className="inline-block font-mono-tech text-xs font-semibold uppercase tracking-[0.16em]"
                        style={{ color: item.accent }}
                      >
                        {item.issueNo} // {item.category}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-bold text-[#F4F0E8] sm:text-3xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-editorial text-lg italic text-[#C8C4BC]">
                        {item.subtitle}
                      </p>
                    </div>

                    <div className="shrink-0 border border-[#F4F0E8]/12 bg-[#131318] p-2">
                      <JournalMotif id={item.id} accent={item.accent} />
                    </div>
                  </div>

                  <p className="mt-5 text-[15px] leading-relaxed text-[#DDD9D0] sm:text-base">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#F4F0E8]/12 pt-3.5">
                  <p className="font-mono-tech text-xs leading-relaxed text-[#C8C4BC]">
                    {item.studioNote}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
