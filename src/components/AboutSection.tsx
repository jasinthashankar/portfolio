import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronRight, MapPin } from 'lucide-react';
import { ABOUT, JOURNEY_MILESTONES } from '../data/portfolio';
import { EditorialReveal, SectionSpecHeader } from './MotionPrimitives';

export function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeMilestone = JOURNEY_MILESTONES[activeIndex];

  return (
    <section
      id="story"
      className="relative overflow-hidden bg-[#F4F0E8] bg-lab-grid-light py-20 text-[#0B0B0E] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSpecHeader
          index="01"
          kicker="Identity & Story"
          title="THE MIND"
          accentWord="behind the code."
          description={ABOUT.subheading}
          surface="light"
        />

        {/* Editorial Story Grid */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Narrative + Academic Dossier (5 cols) */}
          <EditorialReveal className="lg:col-span-5">
            <div className="space-y-5 border-l-2 border-[#5235CE] pl-5">
              {ABOUT.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[15px] leading-relaxed text-[#22211E] sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Academic & Background Facts Ledger */}
            <div className="mt-10 border border-[#0B0B0E]/16 bg-[#EAE4D6] p-5">
              <div className="mb-3 flex items-center justify-between border-b border-[#0B0B0E]/14 pb-2.5">
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#5235CE]">
                  ACADEMIC DOSSIER
                </span>
                <span className="inline-flex items-center gap-1 font-mono-tech text-xs text-[#0B6E4B]">
                  <MapPin className="h-3.5 w-3.5" />
                  Chennai, India
                </span>
              </div>

              <div className="divide-y divide-[#0B0B0E]/12">
                {ABOUT.personalDetails.map((detail) => (
                  <div
                    key={detail.label}
                    className="flex items-baseline justify-between gap-4 py-2.5"
                  >
                    <span className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[#3B3934]">
                      {detail.label}
                    </span>
                    <span className="text-right text-sm font-semibold text-[#0B0B0E]">
                      {detail.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </EditorialReveal>

          {/* Right Interactive Journey Timeline Workbench (7 cols) */}
          <div className="lg:col-span-7">
            <div className="border border-[#0B0B0E]/18 bg-[#F9F7F2] shadow-sm">
              {/* Top Timeline Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0B0B0E]/14 bg-[#EAE4D6] px-5 py-3.5 sm:px-6">
                <div>
                  <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#5235CE]">
                    VISUAL JOURNEY TIMELINE
                  </p>
                  <p className="font-display text-sm font-bold text-[#0B0B0E]">
                    Education · Internships · Independent Systems
                  </p>
                </div>

                <span className="border border-[#0B0B0E]/20 bg-[#0B0B0E] px-2.5 py-1 font-mono-tech text-xs font-semibold text-[#D2F865]">
                  CHAPTER {activeMilestone.phase} / 0{JOURNEY_MILESTONES.length}
                </span>
              </div>

              {/* Phase Selector Strip (Mobile & Tablet + Desktop Horizontal Rail, >=44px tap targets) */}
              <div
                className="flex gap-1.5 overflow-x-auto border-b border-[#0B0B0E]/14 bg-[#F4F0E8] px-4 py-3 sm:px-6"
                role="tablist"
                aria-label="Developer journey timeline chapters"
              >
                {JOURNEY_MILESTONES.map((step, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(idx)}
                      className={`inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center gap-2 border px-3.5 py-2 text-left transition-colors ${
                        isActive
                          ? 'border-[#0B0B0E] bg-[#0B0B0E] text-[#F4F0E8]'
                          : 'border-[#0B0B0E]/16 bg-[#F9F7F2] text-[#2B2925] hover:border-[#0B0B0E]'
                      }`}
                    >
                      <span
                        className={`font-mono-tech text-xs font-bold ${
                          isActive ? 'text-[#D2F865]' : 'text-[#5235CE]'
                        }`}
                      >
                        {step.phase}
                      </span>
                      <span className="font-display text-xs font-semibold sm:text-[13px]">
                        {step.title.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Milestone Editorial Plate */}
              <div className="p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMilestone.id}
                    initial={prefersReduced ? undefined : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="border border-[#5235CE]/35 bg-[#5235CE]/10 px-2.5 py-1 font-mono-tech text-xs font-semibold text-[#5235CE]">
                        {activeMilestone.period}
                      </span>
                      <span className="font-mono-tech text-xs font-medium text-[#0B6E4B] sm:text-[13px]">
                        {activeMilestone.subtitle}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-[#0B0B0E] sm:text-3xl">
                      {activeMilestone.title}
                    </h3>

                    <p className="mt-4 text-[15px] leading-relaxed text-[#22211E] sm:text-base">
                      {activeMilestone.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {activeMilestone.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-[#0B0B0E]/18 bg-[#EAE4D6] px-2.5 py-1 font-mono-tech text-xs font-medium text-[#0B0B0E]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Stepped Navigation Footer */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#0B0B0E]/14 pt-4">
                  <div className="flex flex-wrap items-center">
                    {JOURNEY_MILESTONES.map((step, idx) => (
                      <button
                        key={step.id}
                        type="button"
                        aria-label={`Jump to chapter ${step.phase}`}
                        aria-current={idx === activeIndex ? 'step' : undefined}
                        onClick={() => setActiveIndex(idx)}
                        className="group flex min-h-[44px] min-w-[44px] items-center justify-center"
                      >
                        <span
                          className={`block h-2 transition-all duration-200 ${
                            idx === activeIndex
                              ? 'w-7 bg-[#0B0B0E]'
                              : 'w-2.5 bg-[#0B0B0E]/25 group-hover:bg-[#5235CE]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % JOURNEY_MILESTONES.length)
                    }
                    className="inline-flex min-h-[44px] items-center gap-1.5 bg-[#0B0B0E] px-4 py-2 font-mono-tech text-xs font-semibold text-[#D2F865] transition-colors hover:bg-[#5235CE] hover:text-[#F4F0E8]"
                  >
                    <span>Next Milestone</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
