import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const ARCHITECTURE_LAYERS = [
  {
    id: 'interface',
    step: '01',
    title: 'Client & Identity Boundary',
    summary: 'React, TypeScript & Tailwind interfaces backed by OAuth, HTTP-only cookies & JWT RBAC.',
    systems: ['LOOP Admin/Analyst/Viewer', 'DevFinder GitHub OAuth', 'TableFlow Cookie Auth'],
  },
  {
    id: 'services',
    step: '02',
    title: 'API Services & AI Pipelines',
    summary: 'Express & FastAPI routing orchestrating hybrid RAG retrieval, Groq inference, and contrastive embeddings.',
    systems: ['384-d + TF-IDF Hybrid RAG', 'Groq + APScheduler Sync', 'PyTorch FastCDC + BallTree'],
  },
  {
    id: 'storage',
    step: '03',
    title: 'Persistence & Audit Telemetry',
    summary: 'PostgreSQL RLS, MongoDB multi-tenant collections, Supabase Storage, and access analytics.',
    systems: ['Supabase PG + RLS + Storage', 'MongoDB Multi-Tenant', 'Chart.js & Recharts Audit'],
  },
];

function EngineeringArchitectureDiagram() {
  const [activeLayer, setActiveLayer] = useState(0);

  return (
    <div className="border border-[#D9C9B9] bg-[#FAF6EF]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D9C9B9] bg-[#292725] px-5 py-3.5 text-[#F3EBDD]">
        <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.14em]">
          System Architecture // Stack Topology
        </span>
        <span className="font-mono-tech text-xs text-[#D9C9B9]">
          5 Shipped Builds
        </span>
      </div>

      <div className="p-5 sm:p-6">
        {/* System Connection Diagram */}
        <div className="space-y-3">
          {ARCHITECTURE_LAYERS.map((layer, idx) => {
            const isActive = idx === activeLayer;
            return (
              <div key={layer.id}>
                <button
                  type="button"
                  onClick={() => setActiveLayer(idx)}
                  aria-pressed={isActive}
                  className={`w-full border p-4 text-left transition-colors ${
                    isActive
                      ? 'border-[#542333] bg-[#F3EBDD]'
                      : 'border-[#D9C9B9] bg-[#FAF6EF] hover:border-[#777B50]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] ${
                        isActive ? 'text-[#542333]' : 'text-[#777B50]'
                      }`}
                    >
                      Layer {layer.step}
                    </span>
                    <span className="font-mono-tech text-xs text-[#57524C]">
                      {isActive ? 'Inspecting' : 'Select'}
                    </span>
                  </div>
                  <p className="mt-1.5 font-display text-base font-bold text-[#292725]">
                    {layer.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#57524C]">
                    {layer.summary}
                  </p>
                </button>

                {idx < ARCHITECTURE_LAYERS.length - 1 && (
                  <div className="flex justify-center py-0.5" aria-hidden="true">
                    <svg width="20" height="18" viewBox="0 0 20 18" fill="none">
                      <line x1="10" y1="0" x2="10" y2="14" stroke="#777B50" strokeWidth="1.5" />
                      <polyline points="5,10 10,15 15,10" stroke="#542333" strokeWidth="1.5" fill="none" />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Active Layer Mapping */}
        <div className="mt-5 border-t border-[#D9C9B9] pt-4">
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#777B50]">
            Verified Implementations in Layer {ARCHITECTURE_LAYERS[activeLayer].step}
          </p>
          <ul className="mt-2.5 space-y-1.5">
            {ARCHITECTURE_LAYERS[activeLayer].systems.map((sys) => (
              <li
                key={sys}
                className="flex items-center justify-between border-b border-[#D9C9B9]/60 pb-1.5 font-mono-tech text-xs text-[#292725] last:border-b-0 last:pb-0"
              >
                <span>{sys}</span>
                <span className="text-[#542333]">Active</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#F3EBDD] pb-14 pt-24 text-[#292725] sm:pb-20 sm:pt-28 lg:pb-24 lg:pt-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Engineering Header Bar */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36 }}
          className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#D9C9B9] pb-4"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono-tech text-xs">
            <span className="font-semibold uppercase tracking-[0.12em] text-[#542333]">
              {PROFILE.name}
            </span>
            <span className="text-[#777B50]" aria-hidden="true">
              /
            </span>
            <span className="text-[#57524C]">{PROFILE.location}</span>
          </div>

          <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.12em] text-[#777B50]">
            B.E. CSE · {PROFILE.graduation} · CGPA 8.14
          </span>
        </motion.div>

        {/* Asymmetric 12-Column Engineering Hero */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative & Actions (7 cols) */}
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#777B50]">
              {PROFILE.professionalTitle}
            </p>

            <motion.h1
              initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06 }}
              className="mt-4 font-display text-[2.35rem] font-bold leading-[1.12] tracking-[-0.025em] text-[#292725] sm:text-5xl sm:leading-[1.1] lg:text-[3.75rem] lg:leading-[1.08]"
            >
              Engineering ideas into{' '}
              <span className="text-[#542333]">useful experiences.</span>
            </motion.h1>

            <motion.p
              initial={prefersReduced ? undefined : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-[#292725] sm:text-xl"
            >
              {PROFILE.supportingHeadline}
            </motion.p>

            <motion.p
              initial={prefersReduced ? undefined : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#57524C] sm:text-base"
            >
              {PROFILE.description}
            </motion.p>

            {/* Primary & Secondary Links */}
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.26 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="inline-flex min-h-[46px] items-center gap-2 bg-[#542333] px-6 py-3 text-sm font-semibold text-[#F3EBDD] transition-colors hover:bg-[#3F1926]"
              >
                <span>View Projects</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="inline-flex min-h-[46px] items-center gap-2 border border-[#D9C9B9] bg-[#FAF6EF] px-5 py-3 text-sm font-semibold text-[#292725] transition-colors hover:border-[#542333] hover:text-[#542333]"
              >
                <Download className="h-4 w-4 text-[#542333]" />
                <span>Download Resume</span>
              </a>

              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 border border-[#D9C9B9] bg-[#F3EBDD] px-4 py-3 text-sm font-medium text-[#292725] transition-colors hover:border-[#542333] hover:text-[#542333]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 border border-[#D9C9B9] bg-[#F3EBDD] px-4 py-3 text-sm font-medium text-[#292725] transition-colors hover:border-[#542333] hover:text-[#542333]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </motion.div>

            {/* Engineering Metrics Bar */}
            <div className="mt-10 grid grid-cols-1 gap-px border border-[#D9C9B9] bg-[#D9C9B9] sm:grid-cols-3">
              <div className="bg-[#FAF6EF] px-4 py-3.5">
                <p className="font-mono-tech text-xs uppercase tracking-[0.1em] text-[#777B50]">
                  Internships
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[#292725]">
                  02 Remote
                </p>
              </div>
              <div className="bg-[#FAF6EF] px-4 py-3.5">
                <p className="font-mono-tech text-xs uppercase tracking-[0.1em] text-[#777B50]">
                  Projects Shipped
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[#542333]">
                  05 Systems
                </p>
              </div>
              <div className="bg-[#FAF6EF] px-4 py-3.5">
                <p className="font-mono-tech text-xs uppercase tracking-[0.1em] text-[#777B50]">
                  Graduation
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[#292725]">
                  2027 · 8.14 CGPA
                </p>
              </div>
            </div>
          </div>

          {/* Right Engineering Systems Visual (5 cols) */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <EngineeringArchitectureDiagram />
          </motion.div>
        </div>

        {/* Scroll Anchor */}
        <div className="mt-12 flex justify-start border-t border-[#D9C9B9] pt-5">
          <a
            href="#about"
            className="group inline-flex min-h-[44px] items-center gap-2.5 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#57524C] transition-colors hover:text-[#542333]"
          >
            <ArrowDown className="h-4 w-4 text-[#542333] transition-transform group-hover:translate-y-0.5" />
            <span>Explore Engineering Philosophy &amp; Projects</span>
          </a>
        </div>
      </div>
    </section>
  );
}
