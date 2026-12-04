import { useState } from 'react';
import { ArrowRight, Camera, Cpu, Lock, ShieldCheck, Table2 } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

export function TableFlowArchitectureSchematic() {
  return (
    <div className="border border-[#DDD6C8] bg-[#F1EDE4] p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#DDD6C8] pb-3">
        <span className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#3D5527]">
          <Cpu className="h-3.5 w-3.5" />
          Architectural Schematic · Local Repository Build
        </span>
        <span className="border border-[#B9CEBD] bg-[#E8EFE0] px-2.5 py-0.5 font-mono-tech text-xs font-semibold text-[#2C3F1B]">
          MERN RBAC
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <div className="border border-[#DDD6C8] bg-[#FAF8F3] p-3.5">
          <span className="font-mono-tech text-xs font-semibold text-[#3D5527]">
            LAYER 01
          </span>
          <p className="mt-1 font-display text-sm font-bold text-[#171717]">
            React Role Dashboards
          </p>
          <p className="mt-1 font-mono-tech text-xs leading-relaxed text-[#5E5B52]">
            Floor Manager · Host · Kitchen
          </p>
        </div>

        <div className="border border-[#B9CEBD] bg-[#FAF8F3] p-3.5">
          <span className="font-mono-tech text-xs font-semibold text-[#3D5527]">
            LAYER 02
          </span>
          <p className="mt-1 font-display text-sm font-bold text-[#171717]">
            Security Gate
          </p>
          <p className="mt-1 flex items-center gap-1 font-mono-tech text-xs leading-relaxed text-[#2C3F1B]">
            <Lock className="h-3 w-3 shrink-0" />
            HTTP-Only Cookie JWT + Zod
          </p>
        </div>

        <div className="border border-[#DDD6C8] bg-[#FAF8F3] p-3.5">
          <span className="font-mono-tech text-xs font-semibold text-[#3D5527]">
            LAYER 03
          </span>
          <p className="mt-1 font-display text-sm font-bold text-[#171717]">
            MongoDB Operations
          </p>
          <p className="mt-1 flex items-center gap-1 font-mono-tech text-xs leading-relaxed text-[#5E5B52]">
            <Table2 className="h-3 w-3 shrink-0" />
            Tables · Waitlists · Tickets
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#DDD6C8] pt-3 font-mono-tech text-xs text-[#4A473F]">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-[#3D5527]" />
          Server-side role verification before every state mutation
        </span>
        <span className="inline-flex items-center gap-1 font-medium text-[#3D5527]">
          <span>Schema Validated</span>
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
    <div className="border border-[#DDD6C8] bg-[#F1EDE4]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDD6C8] bg-[#FCFBF8] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Camera className="h-3.5 w-3.5 text-[#3D5527]" />
          <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.1em] text-[#171717]">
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
                    ? 'border-[#3D5527] bg-[#3D5527] font-semibold text-[#FAF8F3]'
                    : 'border-[#C7BFA9] bg-[#FAF8F3] text-[#33322E] hover:border-[#3D5527]'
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
        className="group relative block w-full overflow-hidden bg-[#E7E1D5] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3D5527]"
      >
        <div className="aspect-[16/10] w-full overflow-hidden bg-[#E7E1D5]">
          <img
            src={currentShot.src}
            alt={`${project.title} — ${currentShot.label}`}
            loading="lazy"
            className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.015] ${
              project.id === 'dclc'
                ? 'bg-[#FCFBF8] object-contain p-2'
                : 'object-cover object-top'
            }`}
          />
        </div>
      </button>

      <div className="border-t border-[#DDD6C8] bg-[#FCFBF8] px-4 py-3">
        <p className="font-mono-tech text-xs leading-relaxed text-[#4A473F]">
          {currentShot.caption}
        </p>
      </div>
    </div>
  );
}
