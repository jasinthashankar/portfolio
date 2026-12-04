import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin } from 'lucide-react';
import portraitImg from '../assets/profile-jasintha.jpg';
import { PROFILE } from '../data/portfolio';
import { KineticLineMask } from './MotionPrimitives';

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FAF8F3] pb-14 pt-24 text-[#171717] sm:pb-20 sm:pt-28 lg:pb-24 lg:pt-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Spec Strip */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#DDD6C8] pb-4"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center border border-[#B9CEBD] bg-[#E8EFE0] px-3 py-1 font-mono-tech text-xs font-medium text-[#2C3F1B]">
              Open to Software &amp; AI Engineering Roles
            </span>
            <span className="font-mono-tech text-xs text-[#5E5B52]">
              {PROFILE.location}
            </span>
          </div>

          <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#5E5B52]">
            B.E. CSE ’27 · CGPA 8.14
          </span>
        </motion.div>

        {/* Asymmetric 12-Column Editorial Composition */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Statement (7 cols) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1"
            >
              <span className="font-display text-lg font-bold tracking-tight text-[#171717] sm:text-xl">
                {PROFILE.name}
              </span>
              <span className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[#3D5527]">
                {PROFILE.professionalTitle}
              </span>
            </motion.div>

            <h1 className="flex flex-col gap-1.5 font-display text-[2.4rem] font-bold leading-[1.12] tracking-[-0.025em] text-[#171717] sm:gap-2 sm:text-6xl sm:leading-[1.1] lg:text-[4.25rem] lg:leading-[1.1] xl:text-[4.65rem] xl:leading-[1.1]">
              <KineticLineMask delay={0.08}>Curiosity is my</KineticLineMask>
              <KineticLineMask delay={0.18}>
                <span className="font-editorial font-normal italic leading-[1.12] tracking-normal text-[#3D5527]">
                  creative engine.
                </span>
              </KineticLineMask>
            </h1>

            <motion.p
              initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-6 max-w-2xl font-display text-lg font-medium leading-relaxed text-[#262522] sm:text-xl"
            >
              {PROFILE.supportingHeadline}
            </motion.p>

            <motion.p
              initial={prefersReduced ? undefined : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#4A473F] sm:text-base"
            >
              {PROFILE.description}
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="inline-flex min-h-[46px] items-center gap-2 bg-[#3D5527] px-6 py-3 text-sm font-semibold text-[#FAF8F3] transition-colors hover:bg-[#2C3F1B]"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="inline-flex min-h-[46px] items-center gap-2 border border-[#C7BFA9] bg-[#F1EDE4] px-5 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#3D5527] hover:text-[#3D5527]"
              >
                <Download className="h-4 w-4 text-[#3D5527]" />
                <span>Download Resume</span>
              </a>

              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 border border-[#DDD6C8] bg-[#FCFBF8] px-4 py-3 text-sm font-medium text-[#33322E] transition-colors hover:border-[#171717] hover:text-[#171717]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 border border-[#DDD6C8] bg-[#FCFBF8] px-4 py-3 text-sm font-medium text-[#33322E] transition-colors hover:border-[#171717] hover:text-[#171717]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </motion.div>

            {/* Compact Studio Summary Strip */}
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.48 }}
              className="mt-10 grid grid-cols-1 gap-px border border-[#DDD6C8] bg-[#DDD6C8] sm:grid-cols-3"
            >
              <div className="bg-[#F1EDE4] px-4 py-3.5">
                <p className="font-mono-tech text-xs uppercase tracking-[0.1em] text-[#5E5B52]">
                  Internships
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[#171717]">
                  02 Remote
                </p>
              </div>
              <div className="bg-[#F1EDE4] px-4 py-3.5">
                <p className="font-mono-tech text-xs uppercase tracking-[0.1em] text-[#5E5B52]">
                  Shipped Archive
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[#3D5527]">
                  05 Systems
                </p>
              </div>
              <div className="bg-[#F1EDE4] px-4 py-3.5">
                <p className="font-mono-tech text-xs uppercase tracking-[0.1em] text-[#5E5B52]">
                  Focus
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[#171717]">
                  Full-Stack + AI
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Archival Portrait Frame (5 cols) */}
          <div className="lg:col-span-5">
            <motion.figure
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-[390px] border border-[#DDD6C8] bg-[#F1EDE4] p-3.5 lg:ml-auto lg:mr-0"
            >
              <div className="aspect-[312/408] w-full overflow-hidden bg-[#E7E1D5]">
                <img
                  src={portraitImg}
                  alt="Jasintha S. — Software Developer portrait"
                  className="h-full w-full object-cover object-top"
                  loading="eager"
                />
              </div>

              <figcaption className="mt-3 flex items-center justify-between gap-3 border-t border-[#DDD6C8] pt-3">
                <div>
                  <p className="font-display text-sm font-bold text-[#171717]">
                    Jasintha S.
                  </p>
                  <p className="font-mono-tech text-xs text-[#5E5B52]">
                    Full-Stack &amp; AI Systems
                  </p>
                </div>
                <span className="border border-[#C7BFA9] bg-[#FAF8F3] px-2.5 py-1 font-mono-tech text-xs font-medium text-[#3D5527]">
                  AIHT ’27
                </span>
              </figcaption>
            </motion.figure>
          </div>
        </div>

        {/* Section Anchor */}
        <div className="mt-12 flex justify-start border-t border-[#DDD6C8] pt-5">
          <a
            href="#story"
            className="group inline-flex min-h-[44px] items-center gap-2.5 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#5E5B52] transition-colors hover:text-[#3D5527]"
          >
            <ArrowDown className="h-4 w-4 text-[#3D5527] transition-transform group-hover:translate-y-0.5" />
            <span>Read Story &amp; Journey</span>
          </a>
        </div>
      </div>
    </section>
  );
}
