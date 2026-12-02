import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  Github,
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

export function ProjectsSection() {
  const prefersReduced = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionDivider index="05" label="MY CREATIONS" />

        <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#F4F3FF] sm:text-4xl lg:text-[2.95rem]">
              My Creations.
            </h2>
            <p className="mt-2.5 max-w-xl text-sm text-[#8E9BB8] sm:text-base">
              Five distinct engineering case studies spanning hybrid RAG analytics, developer intelligence, neural deduplication, encrypted file systems, and live operations consoles.
            </p>
          </div>
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#42D9FF]">
            01 — 05 // PRODUCTION &amp; RESEARCH
          </span>
        </div>

        {/* Large Asymmetric Case-Study Gallery */}
        <div className="space-y-10">
          {PROJECTS.map((project, index) => {
            const isReversed = index % 2 === 1;
            const splitPattern =
              index % 3 === 0
                ? { info: 'lg:col-span-6', preview: 'lg:col-span-6' }
                : index % 3 === 1
                  ? { info: 'lg:col-span-5', preview: 'lg:col-span-7' }
                  : { info: 'lg:col-span-7', preview: 'lg:col-span-5' };

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: prefersReduced ? 0 : 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <PerspectiveCaseStudyCard
                  accentGlow={project.theme.glow}
                  className="group border border-[#B9A9FF]/16 bg-gradient-to-br from-[#101629]/95 via-[#0B1020] to-[#080B16] p-6 transition-colors duration-300 hover:border-[#B9A9FF]/35 sm:p-8 lg:p-10"
                >
                  {/* Top Project-Specific Color Accent Line */}
                  <div
                    className="absolute inset-x-0 top-0 h-[2px] opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background: `linear-gradient(90deg, ${project.theme.primary}, ${project.theme.secondary}, transparent)`,
                    }}
                    aria-hidden="true"
                  />

                  {/* Subtle Project-Specific Corner Bloom */}
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-15 blur-3xl transition-opacity duration-500 group-hover:opacity-30"
                    style={{ backgroundColor: project.theme.primary }}
                    aria-hidden="true"
                  />

                  {/* Oversized Editorial Watermark Index */}
                  <span
                    className="pointer-events-none absolute -bottom-6 right-6 select-none font-display text-[7.5rem] font-bold leading-none opacity-[0.045] transition-opacity duration-300 group-hover:opacity-[0.09] sm:text-[10rem]"
                    style={{ color: project.theme.primary }}
                    aria-hidden="true"
                  >
                    {project.number}
                  </span>

                  <div
                    data-cursor="card"
                    className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10"
                  >
                    {/* Narrative & Specs Column */}
                    <div
                      className={`flex flex-col ${splitPattern.info} ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className="border px-2.5 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em]"
                          style={{
                            borderColor: `${project.theme.primary}55`,
                            backgroundColor: `${project.theme.primary}18`,
                            color: project.theme.secondary,
                          }}
                        >
                          {project.number} // {project.theme.aesthetic}
                        </span>
                        <span className="font-mono-tech text-[11px] text-[#8E9BB8]">
                          {project.category}
                        </span>
                      </div>

                      {/* Animated Title on Hover */}
                      <div className="mt-4 flex items-center gap-3">
                        <h3 className="font-display text-3xl font-bold tracking-tight text-[#F4F3FF] transition-transform duration-300 group-hover:translate-x-1.5 sm:text-4xl">
                          {project.title}
                        </h3>
                        <ArrowRight
                          className="h-5 w-5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                          style={{ color: project.theme.secondary }}
                        />
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-[#8E9BB8]">
                        <span className="font-mono-tech uppercase tracking-wider text-[#B9A9FF]">
                          Problem:{' '}
                        </span>
                        {project.problemStatement}
                      </p>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#D9D7F2] sm:text-[15px]">
                        {project.whatIBuilt}
                      </p>

                      {/* Key Features */}
                      <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {project.features.slice(0, 4).map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#A7B3CE]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0"
                              style={{ color: project.theme.primary }}
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Stack Tokens */}
                      <div className="mt-6 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-[#B9A9FF]/15 bg-[#080B16]/90 px-2.5 py-1 font-mono-tech text-[10px] text-[#D7D5F0]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#B9A9FF]/12 pt-5">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="group/btn inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#F4F3FF] transition-all hover:-translate-y-0.5"
                          style={{
                            backgroundColor: project.theme.primary,
                            color:
                              project.id === 'devfinder' || project.id === 'vaultshare'
                                ? '#080B16'
                                : '#F4F3FF',
                          }}
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>View Details</span>
                        </button>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link inline-flex items-center gap-1.5 border border-[#42D9FF]/45 bg-[#101629] px-4 py-2.5 text-xs font-semibold text-[#42D9FF] transition-all hover:bg-[#42D9FF] hover:text-[#080B16]"
                          >
                            <span>View Project</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                          </a>
                        )}

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 border border-[#B9A9FF]/20 bg-[#101629] px-4 py-2.5 text-xs font-semibold text-[#F4F3FF] transition-colors hover:border-[#42D9FF] hover:text-[#42D9FF]"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Visual Case-Study Preview Column with Hover Zoom & Overlay Reveal */}
                    <div
                      className={`relative ${splitPattern.preview} ${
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
                        className="relative cursor-pointer overflow-hidden transition-transform duration-500 group-hover:scale-[1.03]"
                      >
                        {renderMockup(project.id)}

                        {/* Smooth Hover Overlay Reveal Pill */}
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
      </div>

      {/* Project Inspection Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
