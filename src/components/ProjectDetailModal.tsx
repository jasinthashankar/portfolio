import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onSelectProject,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#04060E]/85 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key="project-modal-panel"
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-[#B9A9FF]/25 bg-[#0D1224] p-6 shadow-[0_32px_96px_rgba(0,0,0,0.9)] sm:p-8"
          >
            {/* Top accent gradient stripe */}
            <div
              className="absolute inset-x-0 top-0 h-[3px]"
              style={{
                background: `linear-gradient(90deg, ${project.theme.primary}, ${project.theme.secondary})`,
              }}
              aria-hidden="true"
            />

            {/* Close Button (44x44 min touch target) */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center border border-[#B9A9FF]/25 bg-[#101629] text-[#F4F3FF] transition-colors hover:border-[#42D9FF] hover:text-[#42D9FF]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Header */}
            <div className="pr-14">
              <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.18em]">
                <span style={{ color: project.theme.secondary }}>
                  CASE STUDY {project.number}
                </span>
                <span className="text-[#B9A9FF]/30">•</span>
                <span className="text-[#8E9BB8]">{project.category}</span>
                <span className="text-[#B9A9FF]/30">•</span>
                <span className="text-[#8E9BB8]">{project.timeframe}</span>
              </div>
              <h3
                id="project-modal-title"
                className="mt-2 font-display text-3xl font-bold text-[#F4F3FF]"
              >
                {project.title}
              </h3>
            </div>

            {/* Problem & What I Built */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border border-[#B9A9FF]/15 bg-[#080B16] p-4">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8E9BB8]">
                  Problem Statement
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#A7B3CE]">
                  {project.problemStatement}
                </p>
              </div>
              <div className="border border-[#695CFF]/35 bg-[#101629] p-4">
                <p
                  className="font-mono-tech text-[10px] uppercase tracking-[0.18em]"
                  style={{ color: project.theme.secondary }}
                >
                  What I Built
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#F4F3FF]">
                  {project.whatIBuilt}
                </p>
              </div>
            </div>

            {/* Reported Metrics */}
            {project.metrics && project.metrics.length > 0 && (
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="border border-[#B9A9FF]/15 bg-[#101629] px-3.5 py-2.5"
                  >
                    <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#8E9BB8]">
                      {metric.label}
                    </p>
                    <p
                      className="mt-0.5 font-display text-base font-bold"
                      style={{ color: project.theme.secondary }}
                    >
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Engineering Architecture Highlights */}
            <div className="mt-6">
              <h4 className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#B9A9FF]">
                <Layers className="h-3.5 w-3.5 text-[#42D9FF]" />
                <span>Engineering Architecture</span>
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.architectureHighlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D5D3EE]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0"
                      style={{ backgroundColor: project.theme.primary }}
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Key Features */}
            <div className="mt-6">
              <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#B9A9FF]">
                Key Features
              </h4>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {project.features.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-start gap-2 border border-[#B9A9FF]/12 bg-[#080B16] px-3 py-2 text-xs leading-relaxed text-[#C7C5E3]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      style={{ color: project.theme.secondary }}
                    />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div className="mt-6">
              <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#B9A9FF]">
                Technology Stack
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#B9A9FF]/15 bg-[#101629] px-2.5 py-1 font-mono-tech text-[11px] text-[#F4F3FF]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links & Case-Study Navigation */}
            <div className="mt-7 flex flex-col gap-4 border-t border-[#B9A9FF]/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 bg-[#5245E5] px-4 py-2.5 text-xs font-semibold text-[#F4F3FF] transition-colors hover:bg-[#42D9FF] hover:text-[#080B16]"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    title="No deployed web demo — source code available on GitHub"
                    className="inline-flex min-h-[44px] cursor-not-allowed items-center gap-2 border border-[#B9A9FF]/18 bg-[#080B16] px-4 py-2.5 font-mono-tech text-[11px] text-[#8E9BB8]"
                  >
                    <span>Live Demo Unavailable</span>
                  </span>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 border border-[#B9A9FF]/25 bg-[#101629] px-4 py-2.5 text-xs font-semibold text-[#F4F3FF] transition-colors hover:border-[#42D9FF] hover:text-[#42D9FF]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub Repository</span>
                  </a>
                )}
              </div>

              {/* Prev / Next Case Study Switcher */}
              {(() => {
                const idx = PROJECTS.findIndex((p) => p.id === project.id);
                const prevProj = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
                const nextProj = PROJECTS[(idx + 1) % PROJECTS.length];
                return (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProject(prevProj)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#B9A9FF]/20 bg-[#101629] px-3 py-2 font-mono-tech text-[11px] text-[#E5E3FA] transition-colors hover:border-[#42D9FF] hover:text-[#42D9FF]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>{prevProj.number}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectProject(nextProj)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#B9A9FF]/20 bg-[#101629] px-3 py-2 font-mono-tech text-[11px] text-[#E5E3FA] transition-colors hover:border-[#42D9FF] hover:text-[#42D9FF]"
                    >
                      <span>{nextProj.number}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })()}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
