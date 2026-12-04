import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, FileText, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'About', href: '#story' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#toolkit' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Journal', href: '#journal' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-32% 0px -55% 0px' },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#DDD6C8] bg-[#FAF8F3]/95 backdrop-blur-md'
          : 'border-b border-[#DDD6C8]/60 bg-[#FAF8F3]/85 backdrop-blur-sm'
      }`}
    >
      <motion.div
        style={{ scaleX: prefersReduced ? 0 : scaleX, transformOrigin: '0% 50%' }}
        className="h-[2px] w-full bg-[#3D5527]"
        aria-hidden="true"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group inline-flex min-h-[44px] items-center gap-3 pr-2"
          aria-label="Jasintha S. — Back to top"
        >
          <span className="flex h-9 w-9 items-center justify-center border border-[#171717] bg-[#FAF8F3] font-display text-sm font-bold text-[#171717] transition-colors group-hover:bg-[#3D5527] group-hover:border-[#3D5527] group-hover:text-[#FAF8F3]">
            JS
          </span>
          <div className="hidden sm:block">
            <span className="block font-display text-sm font-bold tracking-tight text-[#171717]">
              Jasintha S.
            </span>
            <span className="block font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#5E5B52]">
              Software Developer
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`inline-flex min-h-[44px] items-center px-3 py-2 text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'font-semibold text-[#3D5527]'
                    : 'text-[#4A473F] hover:text-[#171717]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            className="hidden min-h-[44px] items-center gap-1.5 border border-[#C7BFA9] bg-[#FAF8F3] px-3.5 py-2 text-[13px] font-medium text-[#171717] transition-colors hover:border-[#3D5527] hover:text-[#3D5527] sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5 text-[#3D5527]" />
            <span>Resume</span>
          </a>

          <a
            href="#contact"
            className="hidden min-h-[44px] items-center gap-1.5 bg-[#3D5527] px-4 py-2 text-[13px] font-semibold text-[#FAF8F3] transition-colors hover:bg-[#2C3F1B] md:inline-flex"
          >
            <span>Connect</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#C7BFA9] bg-[#FAF8F3] text-[#171717] transition-colors hover:border-[#3D5527] lg:hidden"
          >
            {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {drawerOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-[#DDD6C8] bg-[#FAF8F3] lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col px-4 py-4">
              {NAV_LINKS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className="flex min-h-[44px] items-center justify-between border-b border-[#DDD6C8]/70 px-1 py-2.5 text-sm font-medium text-[#171717] transition-colors hover:text-[#3D5527]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono-tech text-xs text-[#5E5B52]">
                    0{idx + 1}
                  </span>
                </a>
              ))}

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFilename}
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#C7BFA9] bg-[#F1EDE4] px-3 py-2 text-xs font-semibold text-[#171717]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#3D5527]" />
                  <span>Resume PDF</span>
                </a>
                <a
                  href="#contact"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 bg-[#3D5527] px-3 py-2 text-xs font-semibold text-[#FAF8F3]"
                >
                  <span>Contact</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
