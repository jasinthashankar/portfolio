import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin } from 'lucide-react';
import portraitImg from '../assets/profile-jasintha.jpg';
import { PROFILE } from '../data/portfolio';
import { KineticLineMask, MagneticWrap } from './MotionPrimitives';

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0B0B0E] bg-lab-grid-dark pb-16 pt-28 text-[#F4F0E8] sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36"
    >
      <div className="bg-studio-grain pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Lab Specimen Bar */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#F4F0E8]/14 pb-4"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 border border-[#D2F865]/40 bg-[#D2F865]/10 px-2.5 py-1 font-mono-tech text-xs font-semibold uppercase tracking-[0.04em] text-[#D2F865] sm:px-3 sm:tracking-[0.14em]">
              <span className="h-2 w-2 bg-[#D2F865]" aria-hidden="true" />
              {PROFILE.availability}
            </span>
            <span className="font-mono-tech text-xs text-[#C8C4BC]">
              {PROFILE.location}
            </span>
          </div>

          <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#8AF2C9]">
            B.E. CSE ’27 · CGPA 8.14
          </span>
        </motion.div>

        {/* Asymmetric 12-Column Studio Composition */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Statement Column (7 cols) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1"
            >
              <span className="font-display text-xl font-bold tracking-tight text-[#F4F0E8] sm:text-2xl">
                {PROFILE.name}
              </span>
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#B6A6FF]">
                {PROFILE.professionalTitle}
              </span>
            </motion.div>

            <h1 className="flex flex-col gap-2 font-display text-[2.35rem] font-bold leading-[1.15] tracking-[-0.025em] text-[#F4F0E8] sm:gap-2.5 sm:text-6xl sm:leading-[1.12] lg:text-[4.25rem] lg:leading-[1.12] xl:text-[4.75rem] xl:leading-[1.12]">
              <KineticLineMask delay={0.1}>Curiosity is my</KineticLineMask>
              <KineticLineMask delay={0.22}>
                <span className="font-editorial font-normal italic leading-[1.15] tracking-normal text-[#D2F865]">
                  creative engine.
                </span>
              </KineticLineMask>
            </h1>

            <motion.p
              initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="mt-7 max-w-2xl font-display text-lg font-medium leading-relaxed text-[#E4E0D8] sm:text-xl"
            >
              {PROFILE.supportingHeadline}
            </motion.p>

            <motion.p
              initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42 }}
              className="mt-3.5 max-w-xl text-[15px] leading-relaxed text-[#D0CCC4] sm:text-base"
            >
              {PROFILE.description}
            </motion.p>

            {/* Primary & Secondary Action Bar (>=44px tap targets) */}
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <MagneticWrap>
                <a
                  href="#projects"
                  className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#D2F865] px-6 py-3 text-sm font-bold text-[#0B0B0E] transition-colors hover:bg-[#8AF2C9]"
                >
                  <span>Explore My Work</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </MagneticWrap>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="inline-flex min-h-[48px] items-center gap-2 border border-[#F4F0E8]/30 bg-[#131318] px-5 py-3 text-sm font-semibold text-[#F4F0E8] transition-colors hover:border-[#D2F865] hover:text-[#D2F865]"
              >
                <Download className="h-4 w-4 text-[#D2F865]" />
                <span>Download Resume</span>
              </a>

              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 border border-[#F4F0E8]/20 bg-[#131318]/80 px-4 py-3 text-sm font-medium text-[#E4E0D8] transition-colors hover:border-[#B6A6FF] hover:text-[#B6A6FF]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 border border-[#F4F0E8]/20 bg-[#131318]/80 px-4 py-3 text-sm font-medium text-[#E4E0D8] transition-colors hover:border-[#8AF2C9] hover:text-[#8AF2C9]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </motion.div>

            {/* Studio Spec Telemetry Row */}
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.62 }}
              className="mt-12 grid grid-cols-3 gap-4 border-t border-[#F4F0E8]/14 pt-6"
            >
              <div>
                <p className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[#C8C4BC] sm:tracking-[0.14em]">
                  Internships
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[#F4F0E8] sm:text-xl">
                  02 Remote
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[#C8C4BC] sm:tracking-[0.14em]">
                  Archive
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[#B6A6FF] sm:text-xl">
                  05 Systems
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[#C8C4BC] sm:tracking-[0.14em]">
                  Focus
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[#8AF2C9] sm:text-xl">
                  Web + AI
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Architectural Portrait Specimen (5 cols) */}
          <div className="lg:col-span-5">
            <motion.div
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, y: 18 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto max-w-[390px] lg:ml-auto lg:mr-0"
            >
              {/* Asymmetric structural backdrop border */}
              <div
                className="pointer-events-none absolute -bottom-3 -right-3 h-full w-full border border-[#B6A6FF]/50"
                aria-hidden="true"
              />

              <div className="relative border border-[#F4F0E8]/20 bg-[#131318] p-3.5 shadow-2xl">
                <div className="mb-3 flex items-center justify-between border-b border-[#F4F0E8]/12 pb-2.5">
                  <span className="font-mono-tech text-xs tracking-[0.14em] text-[#C8C4BC]">
                    SPECIMEN // 00
                  </span>
                  <span className="font-mono-tech text-xs font-medium text-[#D2F865]">
                    BUILDER PROFILE
                  </span>
                </div>

                {/* Natural portrait frame (312/408), untouched photo */}
                <div className="relative aspect-[312/408] w-full overflow-hidden bg-[#0B0B0E]">
                  <span
                    className="pointer-events-none absolute left-3 top-3 z-10 h-3.5 w-3.5 border-l-2 border-t-2 border-[#D2F865]"
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute bottom-3 right-3 z-10 h-3.5 w-3.5 border-b-2 border-r-2 border-[#8AF2C9]"
                    aria-hidden="true"
                  />

                  <img
                    src={portraitImg}
                    alt="Jasintha S. — Software Developer portrait"
                    className="h-full w-full object-cover object-top"
                    loading="eager"
                  />
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-[#F4F0E8]/12 pt-2.5">
                  <div>
                    <p className="font-display text-sm font-bold text-[#F4F0E8]">
                      JASINTHA S.
                    </p>
                    <p className="font-mono-tech text-xs text-[#C8C4BC]">
                      Full-Stack &amp; AI Systems
                    </p>
                  </div>
                  <span className="border border-[#B6A6FF]/40 bg-[#B6A6FF]/12 px-2.5 py-1 font-mono-tech text-xs font-semibold text-[#B6A6FF]">
                    AIHT ’27
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Anchor */}
        <div className="mt-12 flex justify-start border-t border-[#F4F0E8]/12 pt-5">
          <a
            href="#story"
            className="group inline-flex min-h-[44px] items-center gap-3 px-1 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#C8C4BC] transition-colors hover:text-[#D2F865]"
          >
            <ArrowDown className="h-4 w-4 text-[#D2F865] transition-transform group-hover:translate-y-0.5" />
            <span>Enter Chapter 01 — The Mind Behind the Code</span>
          </a>
        </div>
      </div>
    </section>
  );
}
