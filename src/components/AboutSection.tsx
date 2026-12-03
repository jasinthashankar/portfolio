import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Compass, MapPin, Sparkles } from 'lucide-react';
import portraitImg from '../assets/profile-jasintha.jpg';
import { ABOUT, JOURNEY_MILESTONES } from '../data/portfolio';
import { SectionDivider } from './MotionPrimitives';

export function AboutSection() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeMilestone = JOURNEY_MILESTONES[activeIndex];

  return (
    <section id="about" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionDivider index="01" label="MORE THAN JUST CODE" />

        {/* Asymmetric Editorial Story + Portrait Detail & Personal Dossier */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Oversized Heading + Asymmetric Visual Composition */}
          <motion.div
            initial={{ opacity: 0, y: prefersReduced ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <h2 className="font-display text-4xl font-bold leading-[1.03] tracking-[-0.035em] text-[#F4F3FF] sm:text-5xl">
                {ABOUT.heading}
              </h2>

              <p className="mt-4 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#42D9FF]">
                Curiosity · Craft · Continuous Growth
              </p>

              {/* Asymmetric Natural Portrait & Manifesto Composition */}
              <div className="mt-8 grid grid-cols-12 items-end gap-4">
                <div className="relative col-span-5 overflow-hidden border border-[#B9A9FF]/22 bg-[#101629] p-1.5">
                  <div className="aspect-[312/408] w-full overflow-hidden bg-[#080B16]">
                    <img
                      src={portraitImg}
                      alt="Jasintha S — Computer Science & Engineering student"
                      className="h-full w-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="col-span-7 border-l border-[#695CFF]/45 pl-4">
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#B9A9FF]">
                    <Sparkles className="h-3 w-3 text-[#42D9FF]" />
                    Philosophy
                  </span>
                  <p className="mt-2 font-display text-base font-semibold leading-snug text-[#F4F3FF]">
                    &ldquo;Development is not just writing code—it&apos;s turning curiosity into experiences people actually use.&rdquo;
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 font-mono-tech text-[10px] text-[#8E9BB8]">
                    <MapPin className="h-3 w-3 text-[#42D9FF]" />
                    Chennai, India
                  </p>
                </div>
              </div>
            </div>

            {/* Personal Details Hairline Ledger */}
            <div className="mt-8 border-t border-[#B9A9FF]/15">
              {ABOUT.personalDetails.map((detail) => (
                <div
                  key={detail.label}
                  className="flex items-baseline justify-between gap-4 border-b border-[#B9A9FF]/12 py-3"
                >
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8E9BB8]">
                    {detail.label}
                  </span>
                  <span className="text-right text-xs font-medium text-[#F4F3FF] sm:text-sm">
                    {detail.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Editorial Narrative Paragraphs with Staggered Reveal */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="space-y-6 border border-[#B9A9FF]/16 bg-[#0B1020]/75 p-6 sm:p-10">
              {ABOUT.paragraphs.map((paragraph, idx) => (
                <motion.p
                  key={paragraph}
                  initial={{ opacity: 0, y: prefersReduced ? 0 : 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: idx * 0.09 }}
                  className={
                    idx === 0
                      ? 'border-l-2 border-[#42D9FF] pl-5 font-display text-xl font-semibold leading-relaxed text-[#F4F3FF] sm:text-2xl'
                      : idx === 3
                        ? 'border-t border-[#B9A9FF]/15 pt-5 text-base font-medium leading-relaxed text-[#B9A9FF] sm:text-lg'
                        : 'text-sm leading-relaxed text-[#A7B3CE] sm:text-base'
                  }
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Developer Journey Timeline */}
        <div id="journey" className="mt-20 border-t border-[#B9A9FF]/15 pt-14">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#42D9FF]">
                <Compass className="h-3.5 w-3.5 text-[#695CFF]" />
                MY DEVELOPER JOURNEY
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F4F3FF] sm:text-3xl">
                From First Lines of Code to AI &amp; Production Systems.
              </h3>
            </div>
            <span className="font-mono-tech text-xs text-[#8E9BB8]">
              Select a milestone ({activeIndex + 1} / {JOURNEY_MILESTONES.length})
            </span>
          </div>

          <div className="grid grid-cols-1 border border-[#B9A9FF]/16 bg-[#0B1020]/85 lg:grid-cols-12">
            {/* Mobile Compact Horizontal Chapter Pill Bar (44px+ hit targets) */}
            <div className="flex gap-2 overflow-x-auto border-b border-[#B9A9FF]/15 bg-[#090D1A] p-3 lg:hidden">
              {JOURNEY_MILESTONES.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center gap-1.5 border px-3 py-2 text-left transition-colors ${
                      isActive
                        ? 'border-[#42D9FF] bg-[#5245E5]/35 text-[#F4F3FF]'
                        : 'border-[#B9A9FF]/20 bg-[#101629]/80 text-[#A7B3CE]'
                    }`}
                  >
                    <span className="font-mono-tech text-[10px] font-semibold text-[#42D9FF]">
                      {step.phase}
                    </span>
                    <span className="font-display text-xs font-semibold">
                      {step.title.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Vertical Stepper Selector */}
            <div
              className="hidden divide-y divide-[#B9A9FF]/10 border-b border-[#B9A9FF]/15 bg-[#090D1A] lg:col-span-5 lg:block lg:border-b-0 lg:border-r"
              role="tablist"
              aria-label="Developer journey milestones"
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
                    className={`relative flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors sm:px-5 ${
                      isActive ? 'text-[#F4F3FF]' : 'text-[#A7B3CE] hover:text-[#F4F3FF]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="journey-active-rail"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-0 border-l-2 border-[#42D9FF] bg-gradient-to-r from-[#5245E5]/28 to-transparent"
                      />
                    )}
                    <div className="relative z-10 flex items-center gap-3">
                      <span
                        className={`font-mono-tech text-[11px] font-semibold ${
                          isActive ? 'text-[#42D9FF]' : 'text-[#B9A9FF]'
                        }`}
                      >
                        {step.phase}
                      </span>
                      <span className="font-display text-xs font-semibold sm:text-sm">
                        {step.title}
                      </span>
                    </div>
                    <span className="relative z-10 hidden font-mono-tech text-[10px] text-[#8E9BB8] sm:inline">
                      {step.period}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Milestone Stage */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMilestone.id}
                  initial={{ opacity: 0, y: prefersReduced ? 0 : 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: prefersReduced ? 0 : -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="border border-[#695CFF]/45 bg-[#695CFF]/20 px-2.5 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B9A9FF]">
                      Chapter {activeMilestone.phase}
                    </span>
                    <span className="font-mono-tech text-xs text-[#42D9FF]">
                      {activeMilestone.period}
                    </span>
                  </div>

                  <h4 className="mt-4 font-display text-2xl font-bold text-[#F4F3FF] sm:text-3xl">
                    {activeMilestone.title}
                  </h4>
                  <p className="mt-1 font-mono-tech text-xs text-[#8E9BB8]">
                    {activeMilestone.subtitle}
                  </p>

                  <p className="mt-5 text-sm leading-relaxed text-[#D5D3EE] sm:text-base">
                    {activeMilestone.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {activeMilestone.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#B9A9FF]/18 bg-[#101629] px-2.5 py-1 font-mono-tech text-[10px] text-[#B9A9FF]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Next Chapter Control + Progress Dots (44x44px accessible hit areas) */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#B9A9FF]/12 pt-4">
                <div className="flex flex-wrap items-center">
                  {JOURNEY_MILESTONES.map((step, idx) => (
                    <button
                      key={step.id}
                      type="button"
                      aria-label={`Jump to chapter ${step.phase}`}
                      aria-current={idx === activeIndex ? 'step' : undefined}
                      onClick={() => setActiveIndex(idx)}
                      className="group/dot inline-flex h-11 min-w-[44px] items-center justify-center focus:outline-none focus-visible:ring-1 focus-visible:ring-[#42D9FF]"
                    >
                      <span
                        className={`block h-1.5 transition-all duration-300 ${
                          idx === activeIndex
                            ? 'w-7 bg-[#42D9FF]'
                            : 'w-2.5 bg-[#B9A9FF]/30 group-hover/dot:bg-[#B9A9FF]'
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
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-3 font-mono-tech text-xs text-[#42D9FF] transition-colors hover:text-[#F4F3FF]"
                >
                  <span>Next Chapter</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
