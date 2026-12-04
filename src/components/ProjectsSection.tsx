import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Layers, Lightbulb, Wrench } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ProjectDetailModal } from './ProjectDetailModal';
import { ProjectVisualStage } from './ProjectMockups';
import { SectionSpecHeader } from './MotionPrimitives';

type ArchiveTrack = 'all' | 'ai-research' | 'full-stack';

export function ProjectActionButtons({
  project,
  onOpenDetails,
}: {
  project: ProjectItem;
  onOpenDetails: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={onOpenDetails}
        className="inline-flex min-h-[44px] items-center gap-2 bg-[#D2F865] px-4 py-2.5 text-[13px] font-bold text-[#0B0B0E] transition-colors hover:bg-[#8AF2C9]"
      >
        <span>Case Study</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </button>

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 border border-[#8AF2C9]/50 bg-[#8AF2C9]/10 px-4 py-2.5 text-[13px] font-semibold text-[#8AF2C9] transition-colors hover:bg-[#8AF2C9] hover:text-[#0B0B0E]"
        >
          <span>Live Demo</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      )}

      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 border border-[#F4F0E8]/25 bg-[#131318] px-4 py-2.5 text-[13px] font-semibold text-[#F4F0E8] transition-colors hover:border-[#B6A6FF] hover:text-[#B6A6FF]"
        >
          <Github className="h-3.5 w-3.5 text-[#B6A6FF]" />
          <span>GitHub Repository</span>
        </a>
      )}
    </div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeTrack, setActiveTrack] = useState<ArchiveTrack>('all');
  const prefersReduced = useReducedMotion();

  const filteredProjects = useMemo(
    () =>
      activeTrack === 'all'
        ? PROJECTS
        : PROJECTS.filter((p) => p.track === activeTrack),
    [activeTrack],
  );

  const selectedIndex = selectedProject
    ? PROJECTS.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const handlePrevProject = () => {
    if (selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + PROJECTS.length) % PROJECTS.length;
    setSelectedProject(PROJECTS[prevIdx]);
  };

  const handleNextProject = () => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIdx]);
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#0B0B0E] bg-lab-grid-dark py-20 text-[#F4F0E8] sm:py-28"
    >
      <div className="bg-studio-grain pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSpecHeader
          index="02"
          kicker="Interactive Case Studies"
          title="PROJECT"
          accentWord="archive."
          description="Five real systems presented with live screenshots, research benchmarks, architecture decisions, and verified repository links."
          surface="dark"
        />

        {/* Interactive Archive Track Controls */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#F4F0E8]/14 pb-5">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by engineering track">
            {[
              { id: 'all' as const, label: `All Systems (${PROJECTS.length})` },
              { id: 'ai-research' as const, label: 'AI & Research (03)' },
              { id: 'full-stack' as const, label: 'Full-Stack Web (02)' },
            ].map((tab) => {
              const active = activeTrack === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTrack(tab.id)}
                  className={`inline-flex min-h-[44px] items-center gap-2 border px-4 py-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                    active
                      ? 'border-[#D2F865] bg-[#D2F865] text-[#0B0B0E]'
                      : 'border-[#F4F0E8]/20 bg-[#131318] text-[#C8C4BC] hover:border-[#F4F0E8]'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#C8C4BC]">
            Real App Captures · Click Preview to Inspect
          </span>
        </div>

        {/* Asymmetric Editorial Project Plates */}
        <div className="mt-12 space-y-12">
          {filteredProjects.map((project, idx) => {
            const isFlipped = idx % 2 === 1;

            return (
              <motion.article
                key={project.id}
                initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, delay: idx * 0.04 }}
                className="relative border border-[#F4F0E8]/16 bg-[#131318]/90 p-5 sm:p-8 lg:p-10"
              >
                {/* Top Accent Strip */}
                <div
                  className="absolute inset-x-0 top-0 h-[2px]"
                  style={{ backgroundColor: project.theme.primary }}
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Editorial Case-Study Narrative (6 cols) */}
                  <div className={`lg:col-span-6 ${isFlipped ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F4F0E8]/12 pb-3">
                      <span
                        className="font-mono-tech text-xs font-bold uppercase tracking-[0.16em]"
                        style={{ color: project.theme.secondary }}
                      >
                        ARCHIVE {project.number} // {project.theme.aesthetic}
                      </span>
                      <span className="font-mono-tech text-xs text-[#C8C4BC]">
                        {project.timeframe}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-baseline gap-3">
                      <h3 className="font-display text-3xl font-bold tracking-tight text-[#F4F0E8] sm:text-4xl">
                        {project.title}
                      </h3>
                      <span className="font-mono-tech text-xs font-medium text-[#C4B7FF] sm:text-[13px]">
                        {project.category}
                      </span>
                    </div>

                    {/* Problem -> Contribution -> Engineering Decision */}
                    <div className="mt-5 space-y-4 text-[15px] leading-relaxed">
                      <div>
                        <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#C8C4BC]">
                          Problem Solved
                        </span>
                        <p className="mt-1 text-[#DDD9D0]">{project.problemStatement}</p>
                      </div>

                      <div>
                        <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#D2F865]">
                          <Wrench className="h-3.5 w-3.5" />
                          My Technical Contribution
                        </span>
                        <p className="mt-1 text-[#F4F0E8]">{project.whatIBuilt}</p>
                      </div>

                      <div className="border-l-2 border-[#B6A6FF] bg-[#0B0B0E]/85 p-4">
                        <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#C4B7FF]">
                          <Lightbulb className="h-3.5 w-3.5" />
                          Key Engineering Decision
                        </span>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#EFECE6]">
                          {project.engineeringDecisions[0]}
                        </p>
                      </div>
                    </div>

                    {/* Verified Metrics Row */}
                    {project.metrics && project.metrics.length > 0 && (
                      <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-2.5">
                        {project.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="flex items-baseline justify-between gap-3 border border-[#F4F0E8]/14 bg-[#0B0B0E] px-3 py-2.5 sm:block"
                          >
                            <span className="block font-mono-tech text-xs uppercase tracking-wide text-[#C8C4BC]">
                              {metric.label}
                            </span>
                            <span
                              className="block font-display text-sm font-bold sm:mt-0.5 sm:text-[15px]"
                              style={{ color: project.theme.secondary }}
                            >
                              {metric.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Technology Stack */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#F4F0E8]/16 bg-[#0B0B0E] px-2.5 py-1 font-mono-tech text-xs text-[#EAE6DE]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Case Study, Live Demo, GitHub Repository */}
                    <div className="mt-6 border-t border-[#F4F0E8]/12 pt-5">
                      <ProjectActionButtons
                        project={project}
                        onOpenDetails={() => setSelectedProject(project)}
                      />
                    </div>
                  </div>

                  {/* Real Visual Stage / Gallery / Schematic (6 cols) */}
                  <div className={`lg:col-span-6 ${isFlipped ? 'lg:order-1' : 'lg:order-2'}`}>
                    <ProjectVisualStage
                      project={project}
                      onInspect={() => setSelectedProject(project)}
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Case Study Inspector Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
      />
    </section>
  );
}
