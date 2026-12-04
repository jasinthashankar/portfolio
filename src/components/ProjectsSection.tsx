import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Layers } from 'lucide-react';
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
        className="inline-flex min-h-[44px] items-center gap-2 bg-[#542333] px-4 py-2.5 text-[13px] font-semibold text-[#F3EBDD] transition-colors hover:bg-[#3F1926]"
      >
        <span>Case Study</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </button>

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 border border-[#777B50] bg-[#E8E6D9] px-4 py-2.5 text-[13px] font-semibold text-[#292725] transition-colors hover:bg-[#777B50] hover:text-[#F3EBDD]"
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
          className="inline-flex min-h-[44px] items-center gap-2 border border-[#D9C9B9] bg-[#FAF6EF] px-4 py-2.5 text-[13px] font-semibold text-[#292725] transition-colors hover:border-[#542333] hover:text-[#542333]"
        >
          <Github className="h-3.5 w-3.5 text-[#542333]" />
          <span>GitHub Repository</span>
        </a>
      )}
    </div>
  );
}

function CaseStudyCopy({
  project,
  onOpenDetails,
  compact = false,
}: {
  project: ProjectItem;
  onOpenDetails: () => void;
  compact?: boolean;
}) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D9C9B9] pb-3">
        <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#542333]">
          {project.number} // {project.category}
        </span>
        <span className="font-mono-tech text-xs text-[#777B50]">
          {project.timeframe}
        </span>
      </div>

      <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#292725] sm:text-4xl">
        {project.title}
      </h3>

      <div className={`mt-5 space-y-4 text-[15px] leading-relaxed ${compact ? '' : 'sm:text-base'}`}>
        <div>
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#777B50]">
            Problem
          </span>
          <p className="mt-1 text-[#57524C]">{project.problemStatement}</p>
        </div>

        <div>
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#542333]">
            My Contribution
          </span>
          <p className="mt-1 text-[#292725]">{project.whatIBuilt}</p>
        </div>

        <div className="border-l-2 border-[#542333] bg-[#F3EBDD] p-4">
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#542333]">
            Technical Approach
          </span>
          <p className="mt-1.5 text-sm leading-relaxed text-[#292725]">
            {project.engineeringDecisions[0]}
          </p>
        </div>
      </div>

      {project.metrics && project.metrics.length > 0 && (
        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-2.5">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="flex items-baseline justify-between gap-3 border border-[#D9C9B9] bg-[#F3EBDD] px-3 py-2.5 sm:block"
            >
              <span className="block font-mono-tech text-xs uppercase tracking-wide text-[#777B50]">
                {metric.label}
              </span>
              <span className="block font-display text-sm font-bold text-[#292725] sm:mt-0.5">
                {metric.value}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="border border-[#D9C9B9] bg-[#FAF6EF] px-2.5 py-1 font-mono-tech text-xs text-[#292725]"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-6 border-t border-[#D9C9B9] pt-5">
        <ProjectActionButtons project={project} onOpenDetails={onOpenDetails} />
      </div>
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
      className="relative overflow-hidden border-t border-[#D9C9B9] bg-[#F3EBDD] py-18 text-[#292725] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSpecHeader
          index="02"
          kicker="Selected Projects"
          title="Engineering case studies."
          description="Five real systems presented with live application screenshots, technical architecture, verified metrics, and repository links."
        />

        {/* Track Filter Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#D9C9B9] pb-5">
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
                      ? 'border-[#542333] bg-[#542333] text-[#F3EBDD]'
                      : 'border-[#D9C9B9] bg-[#FAF6EF] text-[#292725] hover:border-[#542333]'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <span className="font-mono-tech text-xs text-[#777B50]">
            Click preview frames for full technical dossier
          </span>
        </div>

        {/* Varying Editorial Case-Study Compositions */}
        <div className="mt-10 space-y-12">
          {filteredProjects.map((project, idx) => {
            // Varying compositions instead of identical repeated cards:
            // 0 (LOOP): 5/7 asymmetric split (copy left, wide portal right)
            // 1 (DevFinder): 7/5 reversed gallery split (wide gallery left, copy right)
            // 2 (DCLC): Research Monograph header + 2-col benchmark chart & engineering breakdown
            // 3 (VaultShare): 6/6 split with charcoal system-header framing
            // 4 (TableFlow): 5/7 architecture schematic feature
            const isDclc = project.id === 'dclc';
            const isDevfinder = project.id === 'devfinder';

            if (isDclc) {
              return (
                <motion.article
                  key={project.id}
                  initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.06 }}
                  transition={{ duration: 0.36 }}
                  className="border border-[#D9C9B9] bg-[#FAF6EF] p-5 sm:p-8 lg:p-10"
                >
                  {/* Full-width Research Monograph Header */}
                  <div className="grid grid-cols-1 gap-6 border-b border-[#D9C9B9] pb-7 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-7">
                      <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#542333]">
                        {project.number} // {project.category} · {project.timeframe}
                      </span>
                      <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#292725] sm:text-4xl">
                        {project.title} — Deep Contrastive Learning for Cloud Storage
                      </h3>
                    </div>
                    <div className="lg:col-span-5">
                      <p className="text-sm leading-relaxed text-[#57524C] sm:text-[15px]">
                        {project.problemStatement}
                      </p>
                    </div>
                  </div>

                  {/* Benchmark Chart + Technical Details */}
                  <div className="mt-7 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-7">
                      <ProjectVisualStage
                        project={project}
                        onInspect={() => setSelectedProject(project)}
                      />
                    </div>

                    <div className="lg:col-span-5">
                      <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#542333]">
                        Research Approach &amp; Contribution
                      </span>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-[#292725]">
                        {project.whatIBuilt}
                      </p>

                      <div className="mt-5 border-l-2 border-[#777B50] bg-[#F3EBDD] p-4">
                        <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#777B50]">
                          Architecture Pipeline
                        </span>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#292725]">
                          {project.architectureSummary}
                        </p>
                      </div>

                      {project.metrics && (
                        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                          {project.metrics.map((metric) => (
                            <div
                              key={metric.label}
                              className="border border-[#D9C9B9] bg-[#F3EBDD] px-3 py-2.5"
                            >
                              <span className="block font-mono-tech text-xs uppercase text-[#777B50]">
                                {metric.label}
                              </span>
                              <span className="mt-0.5 block font-display text-sm font-bold text-[#542333]">
                                {metric.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-[#D9C9B9] bg-[#F3EBDD] px-2.5 py-1 font-mono-tech text-xs text-[#292725]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6 border-t border-[#D9C9B9] pt-5">
                        <ProjectActionButtons
                          project={project}
                          onOpenDetails={() => setSelectedProject(project)}
                        />
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            }

            const visualColSpan = isDevfinder ? 'lg:col-span-7 lg:order-1' : 'lg:col-span-6 lg:order-2';
            const copyColSpan = isDevfinder ? 'lg:col-span-5 lg:order-2' : 'lg:col-span-6 lg:order-1';

            return (
              <motion.article
                key={project.id}
                initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.06 }}
                transition={{ duration: 0.36, delay: Math.min(idx, 2) * 0.04 }}
                className="border border-[#D9C9B9] bg-[#FAF6EF] p-5 sm:p-8 lg:p-10"
              >
                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
                  <div className={copyColSpan}>
                    <CaseStudyCopy
                      project={project}
                      onOpenDetails={() => setSelectedProject(project)}
                      compact={isDevfinder}
                    />
                  </div>

                  <div className={visualColSpan}>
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
