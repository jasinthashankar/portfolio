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
        className="inline-flex min-h-[44px] items-center gap-2 bg-[#3D5527] px-4 py-2.5 text-[13px] font-semibold text-[#FAF8F3] transition-colors hover:bg-[#2C3F1B]"
      >
        <span>Case Study</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </button>

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 border border-[#B9CEBD] bg-[#E8EFE0] px-4 py-2.5 text-[13px] font-semibold text-[#2C3F1B] transition-colors hover:border-[#3D5527] hover:bg-[#DCE5C8]"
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
          className="inline-flex min-h-[44px] items-center gap-2 border border-[#C7BFA9] bg-[#FAF8F3] px-4 py-2.5 text-[13px] font-semibold text-[#171717] transition-colors hover:border-[#3D5527] hover:text-[#3D5527]"
        >
          <Github className="h-3.5 w-3.5 text-[#3D5527]" />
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
      className="relative overflow-hidden border-t border-[#DDD6C8] bg-[#F1EDE4] py-18 text-[#171717] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSpecHeader
          index="03"
          kicker="Selected Systems & Case Studies"
          title="PROJECT"
          accentWord="archive."
          description="Five real systems presented with live application screenshots, research benchmarks, architecture decisions, and verified repository links."
        />

        {/* Track Filter Controls */}
        <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD6C8] pb-5">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by engineering track"
          >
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
                  className={`inline-flex min-h-[44px] items-center gap-2 border px-4 py-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                    active
                      ? 'border-[#3D5527] bg-[#3D5527] text-[#FAF8F3]'
                      : 'border-[#C7BFA9] bg-[#FAF8F3] text-[#33322E] hover:border-[#3D5527]'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <span className="font-mono-tech text-xs text-[#5E5B52]">
            Click any preview frame to inspect full case study
          </span>
        </div>

        {/* Asymmetric Editorial Project Plates */}
        <div className="mt-10 space-y-10">
          {filteredProjects.map((project, idx) => {
            const isFlipped = idx % 2 === 1;

            return (
              <motion.article
                key={project.id}
                initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.34, delay: idx * 0.03 }}
                className="border border-[#DDD6C8] bg-[#FAF8F3] p-5 sm:p-8 lg:p-10"
              >
                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Editorial Case-Study Narrative (6 cols) */}
                  <div className={`lg:col-span-6 ${isFlipped ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDD6C8] pb-3">
                      <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#3D5527]">
                        {project.number} // {project.theme.aesthetic}
                      </span>
                      <span className="font-mono-tech text-xs text-[#5E5B52]">
                        {project.timeframe}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-baseline gap-3">
                      <h3 className="font-display text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl">
                        {project.title}
                      </h3>
                      <span className="font-mono-tech text-xs font-medium text-[#5E5B52] sm:text-[13px]">
                        {project.category}
                      </span>
                    </div>

                    <div className="mt-5 space-y-4 text-[15px] leading-relaxed">
                      <div>
                        <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#5E5B52]">
                          Problem Solved
                        </span>
                        <p className="mt-1 text-[#33322E]">{project.problemStatement}</p>
                      </div>

                      <div>
                        <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#3D5527]">
                          <Wrench className="h-3.5 w-3.5" />
                          Technical Contribution
                        </span>
                        <p className="mt-1 text-[#171717]">{project.whatIBuilt}</p>
                      </div>

                      <div className="border-l-2 border-[#3D5527] bg-[#F1EDE4] p-4">
                        <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#2C3F1B]">
                          <Lightbulb className="h-3.5 w-3.5" />
                          Key Engineering Decision
                        </span>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#33322E]">
                          {project.engineeringDecisions[0]}
                        </p>
                      </div>
                    </div>

                    {/* Verified Metrics */}
                    {project.metrics && project.metrics.length > 0 && (
                      <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-2.5">
                        {project.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="flex items-baseline justify-between gap-3 border border-[#DDD6C8] bg-[#F1EDE4] px-3 py-2.5 sm:block"
                          >
                            <span className="block font-mono-tech text-xs uppercase tracking-wide text-[#5E5B52]">
                              {metric.label}
                            </span>
                            <span className="block font-display text-sm font-bold text-[#171717] sm:mt-0.5 sm:text-[15px]">
                              {metric.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Stack */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#DDD6C8] bg-[#FCFBF8] px-2.5 py-1 font-mono-tech text-xs text-[#33322E]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Verified Links */}
                    <div className="mt-6 border-t border-[#DDD6C8] pt-5">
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

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
      />
    </section>
  );
}
