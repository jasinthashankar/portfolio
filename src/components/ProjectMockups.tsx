import { useState } from 'react';
import { ArrowRight, Camera, Cpu, Lock, ShieldCheck, Table2 } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

export function TableFlowArchitectureSchematic() {
  return (
    <div className="border border-[#D9C9B9] bg-[#FAF6EF] p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#D9C9B9] pb-3">
        <span className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#542333]">
          <Cpu className="h-3.5 w-3.5" />
          Technical Architecture Diagram
        </span>
        <span className="border border-[#D9C9B9] bg-[#F3EBDD] px-2.5 py-0.5 font-mono-tech text-xs font-semibold text-[#777B50]">
          MERN RBAC
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="border border-[#D9C9B9] bg-[#F3EBDD] p-3.5">
          <span className="font-mono-tech text-xs font-semibold text-[#777B50]">
            01 / CLIENT
          </span>
          <p className="mt-1 font-display text-sm font-bold text-[#292725]">
            Role Dashboards
          </p>
          <p className="mt-1 font-mono-tech text-xs leading-relaxed text-[#57524C]">
            Tables · Waitlist · Tickets
          </p>
        </div>

        <div className="border border-[#542333]/40 bg-[#F3EBDD] p-3.5">
          <span className="font-mono-tech text-xs font-semibold text-[#542333]">
            02 / AUTH &amp; API
          </span>
          <p className="mt-1 font-display text-sm font-bold text-[#292725]">
            Express Security Gate
          </p>
          <p className="mt-1 flex items-center gap-1 font-mono-tech text-xs leading-relaxed text-[#542333]">
            <Lock className="h-3 w-3 shrink-0" />
            HTTP-Only JWT + Zod
          </p>
        </div>

        <div className="border border-[#D9C9B9] bg-[#F3EBDD] p-3.5">
          <span className="font-mono-tech text-xs font-semibold text-[#777B50]">
            03 / STORE
          </span>
          <p className="mt-1 font-display text-sm font-bold text-[#292725]">
            MongoDB Operations
          </p>
          <p className="mt-1 flex items-center gap-1 font-mono-tech text-xs leading-relaxed text-[#57524C]">
            <Table2 className="h-3 w-3 shrink-0" />
            State &amp; Queue Models
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#D9C9B9] pt-3 font-mono-tech text-xs text-[#57524C]">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-[#542333]" />
          Server-side role verification &amp; schema validation on every mutation
        </span>
        <span className="inline-flex items-center gap-1 font-medium text-[#542333]">
          <span>Local Repository Build</span>
          <ArrowRight className="h-3 w-3" />
        </span>
      </div>
    </div>
  );
}

export function ProjectVisualStage({
  project,
  onInspect,
}: {
  project: ProjectItem;
  onInspect: () => void;
}) {
  const [activeShot, setActiveShot] = useState(0);

  if (project.visualMode === 'schematic' || !project.screenshots?.length) {
    return <TableFlowArchitectureSchematic />;
  }

  const currentShot = project.screenshots[activeShot] || project.screenshots[0];

  return (
    <div className="border border-[#D9C9B9] bg-[#FAF6EF]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D9C9B9] bg-[#F3EBDD] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Camera className="h-3.5 w-3.5 text-[#542333]" />
          <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.1em] text-[#292725]">
            {currentShot.label}
          </span>
        </div>

        {project.screenshots.length > 1 && (
          <div
            className="flex flex-wrap gap-1"
            role="tablist"
            aria-label={`${project.title} screenshots`}
          >
            {project.screenshots.map((shot, idx) => (
              <button
                key={shot.label}
                type="button"
                role="tab"
                aria-selected={idx === activeShot}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveShot(idx);
                }}
                className={`min-h-[44px] min-w-[44px] border px-2.5 py-1 font-mono-tech text-xs transition-colors ${
                  idx === activeShot
                    ? 'border-[#542333] bg-[#542333] font-semibold text-[#F3EBDD]'
                    : 'border-[#D9C9B9] bg-[#FAF6EF] text-[#292725] hover:border-[#542333]'
                }`}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={onInspect}
        aria-label={`Inspect ${project.title} full case study and screenshots`}
        className="group relative block w-full overflow-hidden bg-[#EADFD2] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#542333]"
      >
        <div className="aspect-[16/10] w-full overflow-hidden bg-[#EADFD2]">
          <img
            src={currentShot.src}
            alt={`${project.title} — ${currentShot.label}`}
            loading="lazy"
            className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.015] ${
              project.id === 'dclc'
                ? 'bg-[#FAF6EF] object-contain p-2'
                : 'object-cover object-top'
            }`}
          />
        </div>
      </button>

      <div className="border-t border-[#D9C9B9] bg-[#FAF6EF] px-4 py-3">
        <p className="font-mono-tech text-xs leading-relaxed text-[#57524C]">
          {currentShot.caption}
        </p>
      </div>
    </div>
  );
}
