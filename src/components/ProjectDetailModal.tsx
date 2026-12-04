import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Lightbulb,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { TableFlowArchitectureSchematic } from './ProjectMockups';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onPrev,
  onNext,
}: ProjectDetailModalProps) {
  const prefersReduced = useReducedMotion();
  const [activeShotIndex, setActiveShotIndex] = useState(0);

  useEffect(() => {
    setActiveShotIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B0B0E]/88 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            key={project.id}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-[#F4F0E8]/22 bg-[#131318] text-[#F4F0E8] shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#F4F0E8]/14 bg-[#0B0B0E]/96 px-5 py-4 backdrop-blur-md sm:px-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="border border-[#D2F865]/40 bg-[#D2F865]/12 px-2.5 py-1 font-mono-tech text-xs font-bold uppercase tracking-[0.12em] text-[#D2F865]">
                  ARCHIVE {project.number} // {project.timeframe}
                </span>
                <span className="font-mono-tech text-xs text-[#C8C4BC]">
                  {project.category}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#F4F0E8]/20 bg-[#131318] text-[#F4F0E8] transition-colors hover:border-[#D2F865] hover:text-[#D2F865]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-7 p-5 sm:p-7">
              {/* Headline */}
              <div>
                <h2
                  id="modal-project-title"
                  className="font-display text-3xl font-bold tracking-tight text-[#F4F0E8] sm:text-4xl"
                >
                  {project.title}
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#E4E0D8] sm:text-base">
                  {project.whatIBuilt}
                </p>

                {project.metrics && project.metrics.length > 0 && (
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="border border-[#F4F0E8]/14 bg-[#0B0B0E] p-3.5"
                      >
                        <span className="block font-mono-tech text-xs uppercase tracking-wider text-[#C8C4BC]">
                          {metric.label}
                        </span>
                        <span className="mt-1 block font-display text-base font-bold text-[#D2F865]">
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Screenshot Gallery OR Architecture Schematic */}
              {project.screenshots && project.screenshots.length > 0 ? (
                <div className="border border-[#F4F0E8]/16 bg-[#0B0B0E]">
                  {project.screenshots.length > 1 && (
                    <div className="flex flex-wrap gap-1.5 border-b border-[#F4F0E8]/12 p-3">
                      {project.screenshots.map((shot, idx) => (
                        <button
                          key={shot.label}
                          type="button"
                          onClick={() => setActiveShotIndex(idx)}
                          className={`min-h-[44px] border px-3 py-1.5 font-mono-tech text-xs transition-colors ${
                            idx === activeShotIndex
                              ? 'border-[#D2F865] bg-[#D2F865] font-bold text-[#0B0B0E]'
                              : 'border-[#F4F0E8]/18 bg-[#131318] text-[#C8C4BC] hover:border-[#F4F0E8]'
                          }`}
                        >
                          {shot.label}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#0B0B0E]">
                    <img
                      src={
                        (project.screenshots[activeShotIndex] || project.screenshots[0]).src
                      }
                      alt={`${project.title} screenshot`}
                      className={`h-full w-full ${
                        project.id === 'dclc'
                          ? 'bg-[#F9F7F2] object-contain p-2'
                          : 'object-cover object-top'
                      }`}
                    />
                  </div>
                  <div className="border-t border-[#F4F0E8]/12 px-4 py-3">
                    <p className="font-mono-tech text-xs leading-relaxed text-[#D0CCC4]">
                      {(project.screenshots[activeShotIndex] || project.screenshots[0]).caption}
                    </p>
                  </div>
                </div>
              ) : (
                <TableFlowArchitectureSchematic />
              )}

              {/* Problem, Engineering Decisions, Architecture & Capabilities */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="border border-[#F4F0E8]/14 bg-[#0B0B0E] p-5">
                  <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#C4B7FF]">
                    Problem Statement
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[#DDD9D0] sm:text-[15px]">
                    {project.problemStatement}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#8AF2C9]">
                    <Cpu className="h-3.5 w-3.5" />
                    System Architecture
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[#F4F0E8] sm:text-[15px]">
                    {project.architectureSummary}
                  </p>
                </div>

                <div className="border border-[#F4F0E8]/14 bg-[#0B0B0E] p-5">
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#D2F865]">
                    <Lightbulb className="h-3.5 w-3.5" />
                    Engineering Decisions
                  </span>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#DDD9D0] sm:text-[15px]">
                    {project.engineeringDecisions.map((decision) => (
                      <li key={decision} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#D2F865]" />
                        <span>{decision}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Stack & Outcome */}
              <div className="border border-[#F4F0E8]/14 bg-[#0B0B0E] p-5">
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#C4B7FF]">
                  <Layers className="h-3.5 w-3.5" />
                  Technology Stack
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#F4F0E8]/18 bg-[#131318] px-3 py-1 font-mono-tech text-xs text-[#F4F0E8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <p className="mt-5 border-t border-[#F4F0E8]/12 pt-4 text-sm text-[#8AF2C9]">
                  <strong className="font-mono-tech text-xs uppercase tracking-wider">
                    Verified Outcome:{' '}
                  </strong>
                  {project.outcomeSummary}
                </p>
              </div>

              {/* Footer Action Links & Archive Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F0E8]/14 pt-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 bg-[#D2F865] px-4 py-2 text-xs font-bold text-[#0B0B0E] transition-colors hover:bg-[#8AF2C9]"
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
                      className="inline-flex min-h-[44px] items-center gap-2 border border-[#F4F0E8]/25 bg-[#0B0B0E] px-4 py-2 text-xs font-semibold text-[#F4F0E8] transition-colors hover:border-[#B6A6FF] hover:text-[#B6A6FF]"
                    >
                      <Github className="h-3.5 w-3.5 text-[#B6A6FF]" />
                      <span>GitHub Repository</span>
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onPrev}
                    className="inline-flex min-h-[44px] items-center gap-1 border border-[#F4F0E8]/20 bg-[#0B0B0E] px-3 py-2 text-xs font-medium text-[#F4F0E8] transition-colors hover:border-[#D2F865]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    className="inline-flex min-h-[44px] items-center gap-1 border border-[#F4F0E8]/20 bg-[#0B0B0E] px-3 py-2 text-xs font-medium text-[#F4F0E8] transition-colors hover:border-[#D2F865]"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
