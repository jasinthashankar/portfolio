import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { Download, Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticWrap } from './MotionPrimitives';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'creative-side', label: 'Beyond Code' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Creations' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const MOBILE_EXTRA_ITEMS = [
  { id: 'journey', label: 'Developer Journey' },
  { id: 'certifications', label: 'Credentials' },
];

export function Navbar() {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string>('hero');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = ['hero', ...NAV_ITEMS.map((item) => item.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-32% 0px -48% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`relative border-b transition-all duration-300 ${
          scrolled
            ? 'border-[#B9A9FF]/15 bg-[#080B16]/88 shadow-[0_14px_45px_rgba(3,5,14,0.75)] backdrop-blur-xl'
            : 'border-[#B9A9FF]/8 bg-[#080B16]/60 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          {/* Brand Monogram (44x44 min touch target) */}
          <a
            href="#hero"
            className="group inline-flex min-h-[44px] min-w-[44px] items-center gap-3 focus:outline-none"
            aria-label="Jasintha S home"
          >
            <span className="relative flex h-8 w-8 shrink-0 items-center justify-center border border-[#695CFF]/60 bg-[#101629] font-display text-sm font-bold text-[#F4F3FF] transition-colors group-hover:border-[#42D9FF]">
              JS
              <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 bg-[#42D9FF]" />
            </span>
            <div className="hidden sm:block">
              <span className="block font-display text-xs font-bold tracking-[0.2em] text-[#F4F3FF]">
                JASINTHA S.
              </span>
              <span className="block font-mono-tech text-[9px] uppercase tracking-[0.16em] text-[#A7B3CE]">
                Full-Stack &amp; AI Enthusiast
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative inline-flex min-h-[44px] items-center px-3.5 py-2 text-xs font-medium tracking-wide transition-colors ${
                    isActive ? 'text-[#F4F3FF]' : 'text-[#A7B3CE] hover:text-[#F4F3FF]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 -z-10 border border-[#695CFF]/45 bg-gradient-to-r from-[#695CFF]/25 to-[#42D9FF]/15"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action */}
          <div className="flex items-center gap-2.5">
            <MagneticWrap strength={0.2}>
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="hidden min-h-[44px] items-center gap-2 border border-[#695CFF]/50 bg-[#101629] px-4 py-2 text-xs font-medium text-[#F4F3FF] transition-all hover:border-[#42D9FF] hover:text-[#42D9FF] sm:inline-flex"
              >
                <Download className="h-3.5 w-3.5 text-[#42D9FF]" />
                <span>Resume</span>
              </a>
            </MagneticWrap>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#B9A9FF]/25 bg-[#101629] text-[#F4F3FF] transition-colors hover:border-[#42D9FF] hover:text-[#42D9FF] md:hidden"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Continuous Scroll Progress Bar */}
        <motion.div
          style={prefersReduced ? undefined : { scaleX, transformOrigin: '0%' }}
          className="h-[2px] w-full bg-gradient-to-r from-[#695CFF] via-[#B9A9FF] to-[#42D9FF]"
          aria-hidden="true"
        />
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-[62px] z-40 bg-[#04060E]/70 backdrop-blur-sm md:hidden"
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="relative z-50 mx-4 mt-2 max-h-[82vh] overflow-y-auto border border-[#B9A9FF]/25 bg-[#0D1224]/98 p-4 shadow-2xl backdrop-blur-xl md:hidden"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {[...NAV_ITEMS, ...MOBILE_EXTRA_ITEMS].map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={handleNavClick}
                      className={`flex min-h-[44px] items-center justify-between px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border-l-2 border-[#42D9FF] bg-[#695CFF]/20 text-[#F4F3FF]'
                          : 'text-[#A7B3CE] hover:bg-white/[0.04] hover:text-[#F4F3FF]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono-tech text-[10px] text-[#B9A9FF]/80">
                        #{item.id}
                      </span>
                    </a>
                  );
                })}
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFilename}
                  onClick={handleNavClick}
                  className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#42D9FF]/45 bg-gradient-to-r from-[#5245E5]/40 to-[#42D9FF]/20 px-4 py-2.5 text-sm font-semibold text-[#F4F3FF]"
                >
                  <Download className="h-4 w-4 text-[#42D9FF]" />
                  <span>Download Resume</span>
                </a>

                <div className="mt-3 flex items-center justify-between border-t border-[#B9A9FF]/15 pt-3">
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#A7B3CE]">
                    Recruiter Quick Links
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={PROFILE.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="flex h-11 w-11 items-center justify-center border border-[#B9A9FF]/25 bg-[#101629] text-[#F4F3FF]"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                    <a
                      href={PROFILE.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="flex h-11 w-11 items-center justify-center border border-[#B9A9FF]/25 bg-[#101629] text-[#F4F3FF]"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                    <a
                      href={`mailto:${PROFILE.socials.email}`}
                      aria-label="Email"
                      className="flex h-11 w-11 items-center justify-center border border-[#B9A9FF]/25 bg-[#101629] text-[#F4F3FF]"
                    >
                      <Mail className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
