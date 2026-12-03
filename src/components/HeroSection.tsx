import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import portraitImg from '../assets/profile-jasintha.jpg';
import { PROFILE } from '../data/portfolio';
import { MagneticWrap, RevealLetters, RevealWords } from './MotionPrimitives';

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const [statusExpanded, setStatusExpanded] = useState(false);

  const { scrollY } = useScroll();
  const geoParallaxSlow = useTransform(scrollY, [0, 600], [0, -55]);
  const geoParallaxFast = useTransform(scrollY, [0, 600], [0, 70]);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-32"
    >
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Oversized Editorial Identity */}
          <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
            {/* Interactive Availability Indicator */}
            <motion.div
              initial={{ opacity: 0, y: prefersReduced ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-6 w-full max-w-md"
            >
              <button
                type="button"
                onClick={() => setStatusExpanded((prev) => !prev)}
                aria-expanded={statusExpanded}
                className="group inline-flex min-h-[44px] items-center gap-2.5 border border-[#695CFF]/40 bg-[#101629]/90 px-3.5 py-2 text-left transition-colors hover:border-[#42D9FF]"
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#42D9FF] opacity-80" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#42D9FF]" />
                </span>
                <span className="font-mono-tech text-[10px] font-medium tracking-[0.16em] text-[#B9A9FF] sm:text-[11px]">
                  {PROFILE.availability}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#42D9FF] transition-transform duration-200 ${
                    statusExpanded ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {statusExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden border-x border-b border-[#695CFF]/25 bg-[#0D1222]/95"
                  >
                    <div className="grid grid-cols-3 gap-2 px-3.5 py-2.5 font-mono-tech text-[10px]">
                      <div>
                        <span className="block text-[#8E9BB8]">COHORT</span>
                        <span className="text-[#F4F3FF]">B.E. CSE &apos;27</span>
                      </div>
                      <div>
                        <span className="block text-[#8E9BB8]">FOCUS</span>
                        <span className="text-[#42D9FF]">Full-Stack + AI</span>
                      </div>
                      <div>
                        <span className="block text-[#8E9BB8]">MODE</span>
                        <span className="text-[#B9A9FF]">Remote / Hybrid</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Creative Name Treatment + Professional Title */}
            <div className="mb-4 space-y-2">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <div className="flex items-baseline gap-2">
                  <RevealLetters
                    text={PROFILE.firstName}
                    delayOffset={0.14}
                    className="font-display text-2xl font-bold tracking-[0.18em] text-[#F4F3FF] sm:text-3xl"
                  />
                  <RevealLetters
                    text={PROFILE.lastInitial}
                    delayOffset={0.38}
                    className="font-display text-2xl font-bold tracking-[0.12em] text-stroke-lavender sm:text-3xl"
                  />
                </div>
                <span className="hidden h-4 w-px bg-[#B9A9FF]/25 sm:inline-block" aria-hidden="true" />
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.48 }}
                  className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#A7B3CE]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#42D9FF]" />
                  {PROFILE.location}
                </motion.span>
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.42 }}
                className="font-mono-tech text-xs font-medium tracking-[0.12em] text-[#B9A9FF] sm:text-sm"
              >
                {PROFILE.professionalTitle}
              </motion.p>
            </div>

            {/* Oversized Cinematic Tagline & Supporting Headline */}
            <h1 className="font-display text-[2.4rem] font-bold leading-[1.02] tracking-[-0.035em] text-[#F4F3FF] sm:text-[3.35rem] lg:text-[3.85rem] xl:text-[4.3rem]">
              <span className="block text-gradient-indigo-cyan">
                <RevealWords text={PROFILE.tagline} delayOffset={0.22} />
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: prefersReduced ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.5 }}
              className="mt-4 font-display text-xl font-semibold leading-snug tracking-tight text-[#F4F3FF]/95 sm:text-2xl"
            >
              {PROFILE.supportingHeadline}
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: prefersReduced ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-[#A7B3CE] sm:text-base"
            >
              {PROFILE.description}
            </motion.p>

            {/* Magnetic CTAs */}
            <motion.div
              initial={{ opacity: 0, y: prefersReduced ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.78 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticWrap strength={0.26}>
                <a
                  href="#about"
                  className="group relative inline-flex min-h-[44px] items-center gap-2.5 overflow-hidden border border-[#42D9FF]/50 bg-[#5245E5] px-6 py-3 text-sm font-semibold text-[#F4F3FF] shadow-[0_14px_40px_rgba(82,69,229,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_50px_rgba(66,217,255,0.3)]"
                >
                  <span
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                    aria-hidden="true"
                  />
                  <span className="relative">Explore My World</span>
                  <ArrowUpRight className="relative h-4 w-4 text-[#42D9FF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </MagneticWrap>

              <MagneticWrap strength={0.22}>
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFilename}
                  className="group inline-flex min-h-[44px] items-center gap-2 border border-[#B9A9FF]/25 bg-[#101629]/90 px-6 py-3 text-sm font-semibold text-[#F4F3FF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#42D9FF] hover:text-[#42D9FF]"
                >
                  <Download className="h-4 w-4 text-[#B9A9FF] transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-[#42D9FF]" />
                  <span>Download Resume</span>
                </a>
              </MagneticWrap>

              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#42D9FF]/40 px-1 py-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#42D9FF] transition-colors hover:border-[#F4F3FF] hover:text-[#F4F3FF]"
              >
                <span>View Flagship Projects</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </motion.div>

            {/* Editorial Social Bar (44px min tap height) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.92 }}
              className="mt-10 flex flex-wrap items-center gap-2.5 border-t border-[#B9A9FF]/12 pt-6"
            >
              <span className="mr-1 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#A7B3CE]">
                Profiles
              </span>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#B9A9FF]/20 bg-[#101629]/75 px-3.5 py-2 text-xs font-medium text-[#E5E3FA] transition-colors hover:border-[#42D9FF]/60 hover:text-[#42D9FF]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#B9A9FF]/20 bg-[#101629]/75 px-3.5 py-2 text-xs font-medium text-[#E5E3FA] transition-colors hover:border-[#42D9FF]/60 hover:text-[#42D9FF]"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.socials.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#B9A9FF]/20 bg-[#101629]/75 px-3.5 py-2 text-xs font-medium text-[#E5E3FA] transition-colors hover:border-[#42D9FF]/60 hover:text-[#42D9FF]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{PROFILE.socials.email}</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Distinctive Asymmetric Portrait & 3D Geometric Composition */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-[310px] sm:max-w-[335px]">
              {/* Animated Gradient Halo Behind Portrait */}
              <motion.div
                animate={
                  prefersReduced
                    ? undefined
                    : {
                        scale: [0.95, 1.07, 0.95],
                        rotate: [0, 12, 0],
                      }
                }
                transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -inset-8 rounded-full bg-gradient-to-tr from-[#695CFF]/40 via-[#B9A9FF]/20 to-[#42D9FF]/35 blur-3xl"
                aria-hidden="true"
              />

              {/* Floating 3D-Inspired Wireframe Octahedron (Top-Right Parallax) */}
              <motion.div
                style={prefersReduced ? undefined : { y: geoParallaxSlow }}
                animate={
                  prefersReduced
                    ? undefined
                    : { y: [0, -10, 0], rotate: [0, 8, 0] }
                }
                transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -right-7 -top-8 z-20 hidden sm:block"
                aria-hidden="true"
              >
                <svg
                  width="74"
                  height="74"
                  viewBox="0 0 80 80"
                  fill="none"
                  className="drop-shadow-[0_0_24px_rgba(66,217,255,0.35)]"
                >
                  <polygon
                    points="40,4 74,40 40,76 6,40"
                    stroke="url(#prismGrad)"
                    strokeWidth="1.2"
                    fill="rgba(105,92,255,0.08)"
                  />
                  <line x1="40" y1="4" x2="40" y2="76" stroke="#42D9FF" strokeOpacity="0.45" strokeWidth="1" />
                  <line x1="6" y1="40" x2="74" y2="40" stroke="#B9A9FF" strokeOpacity="0.45" strokeWidth="1" />
                  <defs>
                    <linearGradient id="prismGrad" x1="6" y1="4" x2="74" y2="76" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#42D9FF" />
                      <stop offset="1" stopColor="#695CFF" />
                    </linearGradient>
                  </defs>
                </svg>
              </motion.div>

              {/* Floating 3D-Inspired Glass Prism Shard (Bottom-Left Parallax) */}
              <motion.div
                style={prefersReduced ? undefined : { y: geoParallaxFast }}
                animate={
                  prefersReduced
                    ? undefined
                    : { y: [0, 9, 0], rotate: [-4, 4, -4] }
                }
                transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -bottom-6 -left-8 z-20 hidden border border-[#42D9FF]/35 bg-[#101629]/85 px-3.5 py-2.5 shadow-[0_18px_40px_rgba(0,0,0,0.65)] backdrop-blur-md sm:block"
                aria-hidden="true"
              >
                <span className="block font-mono-tech text-[9px] uppercase tracking-[0.2em] text-[#42D9FF]">
                  Architecture
                </span>
                <span className="mt-0.5 block font-display text-xs font-semibold text-[#F4F3FF]">
                  MERN · FastAPI · RAG
                </span>
              </motion.div>

              {/* Offset Geometric Backdrop Rail */}
              <div
                className="pointer-events-none absolute -bottom-3.5 -right-3.5 h-full w-full border border-[#695CFF]/40 bg-gradient-to-br from-[#695CFF]/10 to-[#42D9FF]/5"
                aria-hidden="true"
              />

              {/* Main Portrait Composition with Clip-Path Reveal */}
              <motion.div
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 }
                }
                animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                transition={{ duration: 0.95, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="relative border border-[#B9A9FF]/22 bg-[#101629] p-3 shadow-[0_32px_80px_rgba(3,5,14,0.85)]"
              >
                {/* Top Editorial Telemetry Row */}
                <div className="mb-2.5 flex items-center justify-between px-1">
                  <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#8E9BB8]">
                    00 // ENGINEER
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[#42D9FF]">
                    <span className="h-1.5 w-1.5 bg-[#42D9FF]" />
                    B.E. CSE &apos;27
                  </span>
                </div>

                {/* Natural 312x408 Portrait Frame */}
                <div className="relative aspect-[312/408] w-full overflow-hidden bg-[#080B16]">
                  {/* Crisp internal architectural ticks */}
                  <span
                    className="pointer-events-none absolute left-3 top-3 z-20 h-3.5 w-3.5 border-l-2 border-t-2 border-[#42D9FF]"
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute right-3 top-3 z-20 h-3.5 w-3.5 border-r-2 border-t-2 border-[#695CFF]"
                    aria-hidden="true"
                  />

                  <img
                    src={portraitImg}
                    alt="Jasintha S — Software Developer portrait"
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                    loading="eager"
                  />

                  {/* Subtle Bottom Midnight Vignette */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#080B16]/90 via-[#080B16]/35 to-transparent"
                    aria-hidden="true"
                  />

                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between border border-[#B9A9FF]/20 bg-[#080B16]/82 px-3 py-2 backdrop-blur-md">
                    <div>
                      <p className="font-display text-xs font-bold tracking-wide text-[#F4F3FF]">
                        JASINTHA S.
                      </p>
                      <p className="font-mono-tech text-[10px] text-[#A7B3CE]">
                        Full-Stack &amp; AI Enthusiast
                      </p>
                    </div>
                    <span className="border border-[#695CFF]/40 bg-[#695CFF]/20 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[#B9A9FF]">
                      8.14 CGPA
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-14 flex justify-center lg:mt-16"
        >
          <a
            href="#about"
            className="group inline-flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-2 px-3 py-1 text-xs text-[#A7B3CE] transition-colors hover:text-[#42D9FF]"
            aria-label="Scroll to About section"
          >
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.26em]">
              Scroll to explore
            </span>
            <span className="flex h-8 w-5 items-start justify-center border border-[#B9A9FF]/25 p-1 transition-colors group-hover:border-[#42D9FF]">
              <ArrowDown className="h-3 w-3 animate-bounce text-[#42D9FF]" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
