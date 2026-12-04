import { motion, useReducedMotion } from 'framer-motion';
import { CREATIVE_SIDE } from '../data/portfolio';
import { SectionSpecHeader } from './MotionPrimitives';

export function CreativeSideSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="journal"
      className="relative overflow-hidden border-t border-[#DDD6C8] bg-[#FAF8F3] py-18 text-[#171717] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSpecHeader
          index="06"
          kicker="Personal Journal & Culture"
          title="BEYOND"
          accentWord="technology."
          description="Software takes shape at the intersection of craft, rhythm, and observation. Six disciplines outside code that sharpen how I think and design."
        />

        {/* Clean Typographic Journal Grid — zero decorative filler shapes */}
        <div className="mt-10 grid grid-cols-1 gap-px border border-[#DDD6C8] bg-[#DDD6C8] md:grid-cols-2 lg:grid-cols-3">
          {CREATIVE_SIDE.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.36, delay: Math.min(idx, 5) * 0.04 }}
              className="flex flex-col justify-between bg-[#FCFBF8] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[#DDD6C8] pb-3">
                  <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#3D5527]">
                    {item.issueNo}
                  </span>
                  <span className="font-mono-tech text-xs text-[#5E5B52]">
                    {item.category}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-[#171717]">
                  {item.title}
                </h3>
                <p className="mt-1 font-editorial text-lg italic text-[#3D5527]">
                  {item.subtitle}
                </p>

                <p className="mt-4 text-[15px] leading-relaxed text-[#33322E]">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 border-t border-[#DDD6C8] pt-3.5">
                <p className="font-mono-tech text-xs leading-relaxed text-[#5E5B52]">
                  {item.studioNote}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
