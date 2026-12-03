import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Eye,
  Github,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import {
  PerspectiveCaseStudyCard,
  SectionDivider,
} from './MotionPrimitives';
import {
  DclcMockup,
  DevFinderMockup,
  LoopMockup,
  TableFlowMockup,
  VaultShareMockup,
} from './ProjectMockups';
import { ProjectDetailModal } from './ProjectDetailModal';

function renderMockup(projectId: string) {
  switch (projectId) {
    case 'loop':
      return <LoopMockup />;
    case 'devfinder':
      return <DevFinderMockup />;
    case 'dclc':
      return <DclcMockup />;
    case 'vaultshare':
      return <VaultShareMockup />;
    case 'tableflow':
      return <TableFlowMockup />;
    default:
      return null;
  }
}

function ProjectActionButtons({
  project,
  onOpenDetails,
  darkDetailsText,
}: {
  project: ProjectItem;
  onOpenDetails: () => void;
  darkDetailsText: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={onOpenDetails}
        className="inline-flex min-h-[44px] items-center gap-2 px-4 py-2.5 text-xs font-semibold transition-all hover:-translate-y-0.5"
        style={{
          backgroundColor: project.theme.primary,
          color: darkDetailsText ? '#080B16' : '#F4F3FF',
        }}
      >
        <Eye className="h-3.5 w-3.5" />
        <span>View Details</span>
      </button>

      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link inline-flex min-h-[44px] items-center gap-1.5 border border-[#42D9FF]/45 bg-[#101629] px-4 py-2.5 text-xs font-semibold text-[#42D9FF] transition-all hover:bg-[#42D9FF] hover:text-[#080B16]"
        >
          <span>Live Demo</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
        </a>
      ) : (
        <span
          aria-disabled="true"
          title="No deployed web demo — source code available on GitHub"
          className="inline-flex min-h-[44px] cursor-not-allowed items-center gap-1.5 border border-[#B9A9FF]/15 bg-[#080B16]/70 px-3.5 py-2.5 font-mono-tech text-[11px] text-[#8E9BB8]"
        >
          <span>Live Demo Unavailable</span>
        </span>
      )}

      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#B9A9FF]/25 bg-[#101629] px-4 py-2.5 text-xs font-semibold text-[#F4F3FF] transition-colors hover:border-[#42D9FF] hover:text-[#42D9FF]"
        >
          <Github className="h-3.5 w-3.5" />
          <span>GitHub Repository</span>
        </a>
      )}
    </div>
  );
}

export function ProjectsSection() {
  const prefersReduced = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const flagshipProjects = PROJECTS.filter((p) => p.featured);
  const additionalProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionDivider index="05" label="MY CREATIONS" />

        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#F4F3FF] sm:text-4xl lg:text-[2.75rem]">
              My Creations.
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#A7B3CE] sm:text-base">
              Three flagship AI &amp; full-stack engineering case studies—followed by two production file-sharing &amp; operations builds—presented with problem statements, architecture, and verified outcomes.
            </p>
          </div>
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#42D9FF]">
            01 — 03 FLAGSHIP · 04 — 05 CORE
          </span>
        </div>

        {/* Tier 1: Flagship Case Studies (LOOP, DevFinder, DCLC) */}
        <div className="space-y-8 sm:space-y-10">
          {flagshipProjects.map((project, index) => {
            const isReversed = index % 2 === 1;
            const splitPattern =
              index === 0
                ? { info: 'lg:col-span-6', preview: 'lg:col-span-6' }
                : index === 1
                  ? { info: 'lg:col-span-5', preview: 'lg:col-span-7' }
                  : { info: 'lg:col-span-7', preview: 'lg:col-span-5' };

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: prefersReduced ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.06 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <PerspectiveCaseStudyCard
                  accentGlow={project.theme.glow}
                  className="group border border-[#B9A9FF]/22 bg-gradient-to-br from-[#11182E] via-[#0B1020] to-[#080B16] p-5 shadow-[0_24px_65px_rgba(3,5,14,0.65)] transition-colors duration-300 hover:border-[#B9A9FF]/45 sm:p-8 lg:p-10"
                >
                  {/* Top Project-Specific Color Accent Line */}
                  <div
                    className="absolute inset-x-0 top-0 h-[3px] opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background: `linear-gradient(90deg, ${project.theme.primary}, ${project.theme.secondary}, transparent)`,
                    }}
                    aria-hidden="true"
                  />

                  {/* Subtle Project-Specific Corner Bloom */}
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-35"
                    style={{ backgroundColor: project.theme.primary }}
                    aria-hidden="true"
                  />

                  {/* Oversized Editorial Watermark Index */}
                  <span
                    className="pointer-events-none absolute -bottom-6 right-6 select-none font-display text-[6.5rem] font-bold leading-none opacity-[0.05] transition-opacity duration-300 group-hover:opacity-[0.1] sm:text-[10rem]"
                    style={{ color: project.theme.primary }}
                    aria-hidden="true"
                  >
                    {project.number}
                  </span>

                  <div
                    data-cursor="card"
                    className="relative z-10 grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10"
                  >
                    {/* Narrative & Recruiter Case-Study Specs */}
                    <div
                      className={`order-2 flex flex-col ${splitPattern.info} ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className="inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em]"
                          style={{
                            borderColor: `${project.theme.primary}66`,
                            backgroundColor: `${project.theme.primary}20`,
                            color: project.theme.secondary,
                          }}
                        >
                          <Sparkles className="h-3 w-3" />
                          FLAGSHIP {project.number} // {project.theme.aesthetic}
                        </span>
                        <span className="font-mono-tech text-[11px] text-[#8E9BB8]">
                          {project.category} · {project.timeframe}
                        </span>
                      </div>

                      {/* Animated Title on Hover */}
                      <div className="mt-3.5 flex items-center gap-3">
                        <h3 className="font-display text-3xl font-bold tracking-tight text-[#F4F3FF] transition-transform duration-300 group-hover:translate-x-1 sm:text-4xl">
                          {project.title}
                        </h3>
                        <ArrowRight
                          className="h-5 w-5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                          style={{ color: project.theme.secondary }}
                        />
                      </div>

                      {/* Structured Case Study Blocks: Problem -> Contribution -> Architecture -> Outcome */}
                      <div className="mt-4 space-y-2.5 text-xs leading-relaxed sm:text-[13px]">
                        <p className="text-[#A7B3CE]">
                          <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#B9A9FF]">
                            Problem:{' '}
                          </span>
                          {project.problemStatement}
                        </p>
                        <p className="text-[#F4F3FF]">
                          <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#42D9FF]">
                            My Contribution:{' '}
                          </span>
                          {project.whatIBuilt}
                        </p>
                        <p className="text-[#A7B3CE]">
                          <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-wider text-[#B9A9FF]">
                            <Cpu className="h-3 w-3 text-[#695CFF]" />
                            Architecture:{' '}
                          </span>
                          {project.architectureSummary}
                        </p>
                        <p
                          className="border-l-2 pl-3 text-[#E7E5FF]"
                          style={{ borderColor: project.theme.primary }}
                        >
                          <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-wider text-[#42D9FF]">
                            <TrendingUp className="h-3 w-3" />
                            Outcome:{' '}
                          </span>
                          {project.outcomeSummary}
                        </p>
                      </div>

                      {/* Verified Metrics Strip */}
                      {project.metrics && project.metrics.length > 0 && (
                        <div className="mt-4 grid grid-cols-3 gap-2">
                          {project.metrics.map((m) => (
                            <div
                              key={m.label}
                              className="border border-[#B9A9FF]/15 bg-[#080B16]/85 px-2.5 py-2"
                            >
                              <span className="block font-mono-tech text-[9px] uppercase tracking-wider text-[#8E9BB8]">
                                {m.label}
                              </span>
                              <span
                                className="mt-0.5 block font-display text-xs font-bold sm:text-sm"
                                style={{ color: project.theme.secondary }}
                              >
                                {m.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Stack Tokens */}
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-[#B9A9FF]/16 bg-[#080B16]/90 px-2.5 py-1 font-mono-tech text-[10px] text-[#D7D5F0]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Actions (44px min tap targets + WCAG AA button contrast) */}
                      <div className="mt-6 border-t border-[#B9A9FF]/12 pt-4">
                        <ProjectActionButtons
                          project={project}
                          onOpenDetails={() => setSelectedProject(project)}
                          darkDetailsText={project.id === 'devfinder' || project.id === 'dclc'}
                        />
                      </div>
                    </div>

                    {/* Visual Case-Study Preview Column (Appears first on mobile for crisp scannability) */}
                    <div
                      className={`relative order-1 ${splitPattern.preview} ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div
                        onClick={() => setSelectedProject(project)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedProject(project);
                          }
                        }}
                        aria-label={`Inspect ${project.title} architecture details`}
                        className="relative cursor-pointer overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]"
                      >
                        {renderMockup(project.id)}

                        <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#080B16]/75 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          <span
                            className="inline-flex items-center gap-1.5 border bg-[#080B16]/90 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.16em] backdrop-blur-md"
                            style={{
                              borderColor: `${project.theme.secondary}66`,
                              color: project.theme.secondary,
                            }}
                          >
                            Inspect Case Study
                            <ArrowUpRight className="h-3 w-3" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </PerspectiveCaseStudyCard>
              </motion.article>
            );
          })}
        </div>

        {/* Tier 2: Core Engineering Builds (VaultShare & TableFlow) */}
        <div className="mt-10">
          <div className="mb-5 flex items-center justify-between">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#B9A9FF]">
              Additional Full-Stack Builds
            </span>
            <span className="font-mono-tech text-[10px] text-[#8E9BB8]">
              Security &amp; Operations Systems
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {additionalProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: prefersReduced ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.06 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="flex"
              >
                <PerspectiveCaseStudyCard
                  accentGlow={project.theme.glow}
                  className="group flex w-full flex-col justify-between border border-[#B9A9FF]/16 bg-gradient-to-br from-[#101629]/90 via-[#0B1020] to-[#080B16] p-5 transition-colors hover:border-[#B9A9FF]/35 sm:p-7"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-[2px] opacity-80"
                    style={{
                      background: `linear-gradient(90deg, ${project.theme.primary}, ${project.theme.secondary}, transparent)`,
                    }}
                    aria-hidden="true"
                  />

                  <div data-cursor="card" className="relative z-10 flex flex-1 flex-col justify-between">
                    <div>
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="border px-2.5 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em]"
                          style={{
                            borderColor: `${project.theme.primary}55`,
                            backgroundColor: `${project.theme.primary}18`,
                            color: project.theme.secondary,
                          }}
                        >
                          {project.number} // {project.theme.aesthetic}
                        </span>
                        <span className="font-mono-tech text-[10px] text-[#8E9BB8]">
                          {project.category} · {project.timeframe}
                        </span>
                      </div>

                      {/* Product Preview */}
                      <div
                        onClick={() => setSelectedProject(project)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedProject(project);
                          }
                        }}
                        aria-label={`Inspect ${project.title} architecture details`}
                        className="mb-5 cursor-pointer overflow-hidden transition-transform duration-500 group-hover:scale-[1.015]"
                      >
                        {renderMockup(project.id)}
                      </div>

                      <h3 className="font-display text-2xl font-bold text-[#F4F3FF] sm:text-[1.75rem]">
                        {project.title}
                      </h3>

                      <div className="mt-3 space-y-2 text-xs leading-relaxed">
                        <p className="text-[#A7B3CE]">
                          <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#B9A9FF]">
                            Problem:{' '}
                          </span>
                          {project.problemStatement}
                        </p>
                        <p className="text-[#F4F3FF]">
                          <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#42D9FF]">
                            Contribution:{' '}
                          </span>
                          {project.whatIBuilt}
                        </p>
                        <p className="text-[#A7B3CE]">
                          <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#B9A9FF]">
                            Outcome:{' '}
                          </span>
                          {project.outcomeSummary}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-[#B9A9FF]/15 bg-[#080B16]/90 px-2 py-1 font-mono-tech text-[10px] text-[#D7D5F0]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 border-t border-[#B9A9FF]/12 pt-4">
                        <ProjectActionButtons
                          project={project}
                          onOpenDetails={() => setSelectedProject(project)}
                          darkDetailsText
                        />
                      </div>
                    </div>
                  </div>
                </PerspectiveCaseStudyCard>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Project Inspection Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(proj) => setSelectedProject(proj)}
      />
    </section>
  );
}
