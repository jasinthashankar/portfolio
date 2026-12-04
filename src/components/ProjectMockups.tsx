import { useState } from 'react';
import { ArrowRight, Camera, Cpu, Lock, ShieldCheck, Table2 } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

export function TableFlowArchitectureSchematic() {
  return (
    <div className="border border-[#F4F0E8]/16 bg-[#131318] p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#F4F0E8]/12 pb-3">
        <span className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#C4B7FF]">
          <Cpu className="h-3.5 w-3.5 text-[#D2F865]" />
          Architectural Schematic · No Live UI Screenshot Yet
        </span>
        <span className="border border-[#D2F865]/35 bg-[#D2F865]/10 px-2.5 py-0.5 font-mono-tech text-xs font-semibold text-[#D2F865]">
          MERN RBAC
        </span>
      </div>

      {/* Request & Auth Flow Pipeline */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <div className="border border-[#F4F0E8]/14 bg-[#0B0B0E] p-3">
          <span className="font-mono-tech text-xs text-[#8AF2C9]">LAYER 01</span>
          <p className="mt-1 font-display text-sm font-bold text-[#F4F0E8]">
            React Role Dashboards
          </p>
          <p className="mt-1 font-mono-tech text-xs leading-relaxed text-[#C8C4BC]">
            Floor Manager · Host · Kitchen
          </p>
        </div>

        <div className="border border-[#B6A6FF]/35 bg-[#0B0B0E] p-3">
          <span className="font-mono-tech text-xs text-[#C4B7FF]">LAYER 02</span>
          <p className="mt-1 font-display text-sm font-bold text-[#F4F0E8]">
            Security Gate
          </p>
          <p className="mt-1 flex items-center gap-1 font-mono-tech text-xs leading-relaxed text-[#D2F865]">
            <Lock className="h-3 w-3 shrink-0" />
            HTTP-Only Cookie JWT + Zod
          </p>
        </div>

        <div className="border border-[#8AF2C9]/35 bg-[#0B0B0E] p-3">
          <span className="font-mono-tech text-xs text-[#8AF2C9]">LAYER 03</span>
          <p className="mt-1 font-display text-sm font-bold text-[#F4F0E8]">
            MongoDB Operations
          </p>
          <p className="mt-1 flex items-center gap-1 font-mono-tech text-xs leading-relaxed text-[#C8C4BC]">
            <Table2 className="h-3 w-3 shrink-0" />
            Tables · Waitlists · Tickets
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#F4F0E8]/12 pt-3 font-mono-tech text-xs text-[#C8C4BC]">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-[#8AF2C9]" />
          Server-side role verification before every state mutation
        </span>
        <span className="inline-flex items-center gap-1 text-[#C4B7FF]">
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
    return (
      <div>
        <TableFlowArchitectureSchematic />
      </div>
    );
  }

  const currentShot = project.screenshots[activeShot] || project.screenshots[0];

  return (
    <div className="border border-[#F4F0E8]/16 bg-[#131318]">
      {/* Browser / Lab Frame Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F4F0E8]/12 bg-[#0B0B0E] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <Camera className="h-3.5 w-3.5 text-[#D2F865]" />
          <span className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[#F4F0E8]">
            {currentShot.label}
          </span>
        </div>

        {project.screenshots.length > 1 && (
          <div className="flex flex-wrap gap-1" role="tablist" aria-label={`${project.title} screenshots`}>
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
                    ? 'border-[#D2F865] bg-[#D2F865] font-bold text-[#0B0B0E]'
                    : 'border-[#F4F0E8]/18 bg-[#131318] text-[#D6D2C9] hover:border-[#F4F0E8]'
                }`}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Real Application Screenshot / Research Chart */}
      <button
        type="button"
        onClick={onInspect}
        data-cursor="inspect"
        aria-label={`Inspect ${project.title} full case study and screenshots`}
        className="group relative block w-full overflow-hidden bg-[#0B0B0E] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D2F865]"
      >
        <div className="aspect-[16/10] w-full overflow-hidden bg-[#0B0B0E]">
          <img
            src={currentShot.src}
            alt={`${project.title} — ${currentShot.label}`}
            loading="lazy"
            className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.02] ${
              project.id === 'dclc' ? 'bg-[#F9F7F2] object-contain p-1.5' : 'object-cover object-top'
            }`}
          />
        </div>
      </button>

      <div className="border-t border-[#F4F0E8]/12 bg-[#131318] px-3.5 py-3">
        <p className="font-mono-tech text-xs leading-relaxed text-[#D0CCC4]">
          {currentShot.caption}
        </p>
      </div>
    </div>
  );
}
