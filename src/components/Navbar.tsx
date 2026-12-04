import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, FileText, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'Story', href: '#story', index: '01' },
  { label: 'Archive', href: '#projects', index: '02' },
  { label: 'Toolkit', href: '#toolkit', index: '03' },
  { label: 'Journal', href: '#journal', index: '04' },
  { label: 'Credentials', href: '#credentials', index: '05' },
  { label: 'Contact', href: '#contact', index: '06' },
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
    const onScroll = () => setScrolled(window.scrollY > 24);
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
          ? 'border-b border-[#F4F0E8]/14 bg-[#0B0B0E]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-[#0B0B0E]/65 backdrop-blur-sm'
      }`}
    >
      {/* Acid lime reading progress bar */}
      <motion.div
        style={{ scaleX: prefersReduced ? 0 : scaleX, transformOrigin: '0% 50%' }}
        className="h-[2px] w-full bg-gradient-to-r from-[#D2F865] via-[#B6A6FF] to-[#8AF2C9]"
        aria-hidden="true"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Studio Brand Monogram */}
        <a
          href="#top"
          className="group inline-flex min-h-[44px] items-center gap-3 pr-2"
          aria-label="Jasintha S. — Back to top"
        >
          <span className="flex h-9 w-9 items-center justify-center border border-[#D2F865] bg-[#131318] font-display text-sm font-bold text-[#F4F0E8] transition-colors group-hover:bg-[#D2F865] group-hover:text-[#0B0B0E]">
            JS
          </span>
          <div className="hidden sm:block">
            <span className="block font-display text-sm font-bold tracking-wide text-[#F4F0E8]">
              JASINTHA S.
            </span>
            <span className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#C8C4BC]">
              Creative Developer Lab
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 font-mono-tech text-xs uppercase tracking-[0.12em] transition-colors ${
                  isActive
                    ? 'text-[#D2F865]'
                    : 'text-[#C8C4BC] hover:text-[#F4F0E8]'
                }`}
              >
                <span className="text-[11px] text-[#B6A6FF]">{item.index}</span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            className="hidden min-h-[44px] items-center gap-1.5 border border-[#F4F0E8]/25 bg-[#131318] px-3.5 py-2 text-xs font-semibold text-[#F4F0E8] transition-colors hover:border-[#D2F865] hover:text-[#D2F865] sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5 text-[#D2F865]" />
            <span>Resume</span>
          </a>

          <a
            href="#contact"
            className="hidden min-h-[44px] items-center gap-1 bg-[#D2F865] px-4 py-2 text-xs font-bold text-[#0B0B0E] transition-colors hover:bg-[#8AF2C9] md:inline-flex"
          >
            <span>Connect</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#F4F0E8]/20 bg-[#131318] text-[#F4F0E8] transition-colors hover:border-[#D2F865] lg:hidden"
          >
            {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-[#F4F0E8]/14 bg-[#0B0B0E] lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className="flex min-h-[44px] items-center justify-between border-b border-[#F4F0E8]/10 px-2 py-2.5 text-sm font-medium text-[#F4F0E8] transition-colors hover:text-[#D2F865]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono-tech text-xs text-[#B6A6FF]">{item.index}</span>
                </a>
              ))}

              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFilename}
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#F4F0E8]/25 bg-[#131318] px-3 py-2 text-xs font-semibold text-[#F4F0E8]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#D2F865]" />
                  <span>Resume PDF</span>
                </a>
                <a
                  href="#contact"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 bg-[#D2F865] px-3 py-2 text-xs font-bold text-[#0B0B0E]"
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
