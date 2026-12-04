import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, FileText, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Toolkit', href: '#toolkit' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Credentials', href: '#credentials' },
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
      { rootMargin: '-28% 0px -58% 0px' },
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
          ? 'border-b border-[#D9C9B9] bg-[#F3EBDD]/95 backdrop-blur-md'
          : 'border-b border-[#D9C9B9]/70 bg-[#F3EBDD]/88 backdrop-blur-sm'
      }`}
    >
      <motion.div
        style={{ scaleX: prefersReduced ? 0 : scaleX, transformOrigin: '0% 50%' }}
        className="h-[2px] w-full bg-[#542333]"
        aria-hidden="true"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group inline-flex min-h-[44px] items-center gap-3 pr-2"
          aria-label="Jasintha S. — Back to top"
        >
          <span className="flex h-9 w-9 items-center justify-center border border-[#542333] bg-[#542333] font-display text-sm font-bold text-[#F3EBDD] transition-colors group-hover:bg-[#3F1926]">
            JS
          </span>
          <div className="hidden sm:block">
            <span className="block font-display text-sm font-bold tracking-tight text-[#292725]">
              Jasintha S.
            </span>
            <span className="block font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#777B50]">
              Software Engineer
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
                    ? 'font-semibold text-[#542333] underline decoration-[#542333] decoration-2 underline-offset-8'
                    : 'text-[#57524C] hover:text-[#292725]'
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
            className="hidden min-h-[44px] items-center gap-1.5 border border-[#D9C9B9] bg-[#FAF6EF] px-3.5 py-2 text-[13px] font-medium text-[#292725] transition-colors hover:border-[#542333] hover:text-[#542333] sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5 text-[#542333]" />
            <span>Resume</span>
          </a>

          <a
            href="#contact"
            className="hidden min-h-[44px] items-center gap-1.5 bg-[#542333] px-4 py-2 text-[13px] font-semibold text-[#F3EBDD] transition-colors hover:bg-[#3F1926] md:inline-flex"
          >
            <span>Contact</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#D9C9B9] bg-[#FAF6EF] text-[#292725] transition-colors hover:border-[#542333] lg:hidden"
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
            className="overflow-hidden border-t border-[#D9C9B9] bg-[#F3EBDD] lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col px-4 py-4">
              {NAV_LINKS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className="flex min-h-[44px] items-center justify-between border-b border-[#D9C9B9]/75 px-1 py-2.5 text-sm font-medium text-[#292725] transition-colors hover:text-[#542333]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono-tech text-xs text-[#777B50]">
                    0{idx + 1}
                  </span>
                </a>
              ))}

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFilename}
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#D9C9B9] bg-[#FAF6EF] px-3 py-2 text-xs font-semibold text-[#292725]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#542333]" />
                  <span>Resume PDF</span>
                </a>
                <a
                  href="#contact"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 bg-[#542333] px-3 py-2 text-xs font-semibold text-[#F3EBDD]"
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
