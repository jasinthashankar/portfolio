import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { ABOUT, JOURNEY_MILESTONES } from '../data/portfolio';
import { EditorialReveal, SectionSpecHeader } from './MotionPrimitives';

const CHAPTER_LABELS: Record<string, string> = {
  'cse-foundation': 'CSE Core',
  'web-exploration': 'Web Stack',
  'fullstack-builds': 'Full-Stack',
  'techno-versatile': 'Techno Intern',
  'zidio-development': 'Zidio Intern',
  'ai-research': 'AI Research',
  'continuous-growth': 'Open Source & Credly',
};

export function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeMilestone = JOURNEY_MILESTONES[activeIndex];

  const handlePrev = () =>
    setActiveIndex(
      (prev) => (prev - 1 + JOURNEY_MILESTONES.length) % JOURNEY_MILESTONES.length,
    );
  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % JOURNEY_MILESTONES.length);

  return (
    <section
      id="story"
      className="relative overflow-hidden border-t border-[#DDD6C8] bg-[#F1EDE4] py-18 text-[#171717] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSpecHeader
          index="01"
          kicker="Identity & Story"
          title="THE MIND"
          accentWord="behind the code."
          description={ABOUT.subheading}
        />

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative + Academic Dossier (6 cols) */}
          <EditorialReveal className="lg:col-span-6">
            <div className="space-y-4 border-l-2 border-[#3D5527] pl-5">
              {ABOUT.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[15px] leading-relaxed text-[#33322E] sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 border border-[#DDD6C8] bg-[#FAF8F3] p-5 sm:p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#DDD6C8] pb-3">
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#3D5527]">
                  Academic Dossier
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#5E5B52]">
                  <MapPin className="h-3.5 w-3.5 text-[#3D5527]" />
                  Chennai, India
                </span>
              </div>

              <dl className="divide-y divide-[#DDD6C8]">
                {ABOUT.personalDetails.map((detail) => (
                  <div
                    key={detail.label}
                    className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-baseline sm:gap-4"
                  >
                    <dt className="font-mono-tech text-xs uppercase tracking-[0.1em] text-[#5E5B52]">
                      {detail.label}
                    </dt>
                    <dd className="text-sm font-semibold text-[#171717] sm:text-right">
                      {detail.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </EditorialReveal>

          {/* Right Interactive Journey Workbench (6 cols) */}
          <div className="lg:col-span-6">
            <div className="border border-[#DDD6C8] bg-[#FAF8F3]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDD6C8] bg-[#FCFBF8] px-5 py-4 sm:px-6">
                <div>
                  <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#3D5527]">
                    Engineering Journey
                  </p>
                  <p className="font-display text-sm font-bold text-[#171717]">
                    Education · Internships · Independent Systems
                  </p>
                </div>

                <span className="border border-[#C7BFA9] bg-[#F1EDE4] px-2.5 py-1 font-mono-tech text-xs font-semibold text-[#171717]">
                  {activeMilestone.phase} / 0{JOURNEY_MILESTONES.length}
                </span>
              </div>

              {/* Clean Chapter Index List */}
              <div
                className="grid grid-cols-2 gap-px border-b border-[#DDD6C8] bg-[#DDD6C8] sm:grid-cols-4"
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
                      className={`flex min-h-[46px] items-center gap-2 px-3.5 py-2.5 text-left transition-colors ${
                        isActive
                          ? 'bg-[#3D5527] text-[#FAF8F3]'
                          : 'bg-[#FCFBF8] text-[#33322E] hover:bg-[#F1EDE4]'
                      } ${idx === JOURNEY_MILESTONES.length - 1 ? 'col-span-2 sm:col-span-2' : ''}`}
                    >
                      <span
                        className={`font-mono-tech text-xs font-semibold ${
                          isActive ? 'text-[#DCE5C8]' : 'text-[#3D5527]'
                        }`}
                      >
                        {step.phase}
                      </span>
                      <span className="truncate font-display text-xs font-semibold sm:text-[13px]">
                        {CHAPTER_LABELS[step.id] ?? step.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Milestone Content */}
              <div className="p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMilestone.id}
                    initial={prefersReduced ? undefined : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="border border-[#B9CEBD] bg-[#E8EFE0] px-2.5 py-1 font-mono-tech text-xs font-semibold text-[#2C3F1B]">
                        {activeMilestone.period}
                      </span>
                      <span className="font-mono-tech text-xs font-medium text-[#5E5B52]">
                        {activeMilestone.subtitle}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-[#171717] sm:text-3xl">
                      {activeMilestone.title}
                    </h3>

                    <p className="mt-4 text-[15px] leading-relaxed text-[#33322E] sm:text-base">
                      {activeMilestone.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {activeMilestone.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-[#DDD6C8] bg-[#F1EDE4] px-2.5 py-1 font-mono-tech text-xs font-medium text-[#33322E]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 flex items-center justify-between gap-3 border-t border-[#DDD6C8] pt-4">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#C7BFA9] bg-[#F1EDE4] px-3.5 py-2 font-mono-tech text-xs font-medium text-[#171717] transition-colors hover:border-[#3D5527] hover:text-[#3D5527]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Previous</span>
                  </button>

                  <span className="font-mono-tech text-xs text-[#5E5B52]">
                    Chapter {activeMilestone.phase} of 0{JOURNEY_MILESTONES.length}
                  </span>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex min-h-[44px] items-center gap-1.5 bg-[#3D5527] px-4 py-2 font-mono-tech text-xs font-semibold text-[#FAF8F3] transition-colors hover:bg-[#2C3F1B]"
                  >
                    <span>Next Chapter</span>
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
