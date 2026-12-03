import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Cpu, Database, Layers } from 'lucide-react';
import { COURSEWORK, TOOLKIT_NODES, type ToolkitNode } from '../data/portfolio';
import { SectionSpecHeader } from './MotionPrimitives';

type LayerFilter = 'All' | ToolkitNode['layer'];

const LAYERS: LayerFilter[] = [
  'All',
  'Languages',
  'Frameworks',
  'Data & Storage',
  'AI / ML',
  'Platforms & Auth',
];

export function SkillsSection() {
  const [selectedLayer, setSelectedLayer] = useState<LayerFilter>('All');
  const [selectedNode, setSelectedNode] = useState<ToolkitNode>(TOOLKIT_NODES[0]);
  const prefersReduced = useReducedMotion();

  const visibleNodes = useMemo(
    () =>
      selectedLayer === 'All'
        ? TOOLKIT_NODES
        : TOOLKIT_NODES.filter((item) => item.layer === selectedLayer),
    [selectedLayer],
  );

  const handleSelectLayer = (layer: LayerFilter) => {
    setSelectedLayer(layer);
    const matches =
      layer === 'All'
        ? TOOLKIT_NODES
        : TOOLKIT_NODES.filter((item) => item.layer === layer);
    if (matches.length && !matches.some((m) => m.id === selectedNode.id)) {
      setSelectedNode(matches[0]);
    }
  };

  return (
    <section
      id="toolkit"
      className="relative overflow-hidden bg-[#F4F0E8] bg-lab-grid-light py-20 text-[#0B0B0E] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSpecHeader
          index="03"
          kicker="Engineering Matrix"
          title="TECHNICAL"
          accentWord="toolkit."
          description="Select any layer or technology to inspect how it powers shipped applications and research pipelines—zero synthetic proficiency percentages."
          surface="light"
        />

        {/* Layer Filter Tabs (>=44px tap targets) */}
        <div
          className="mt-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter toolkit by architecture layer"
        >
          {LAYERS.map((layer) => {
            const active = selectedLayer === layer;
            return (
              <button
                key={layer}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectLayer(layer)}
                className={`inline-flex min-h-[44px] items-center gap-2 border px-4 py-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                  active
                    ? 'border-[#0B0B0E] bg-[#0B0B0E] text-[#D2F865]'
                    : 'border-[#0B0B0E]/20 bg-[#EAE4D6] text-[#2B2925] hover:border-[#0B0B0E]'
                }`}
              >
                <span>{layer}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Split Matrix: Left Selectable Stack Tokens + Right Inspector */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Nodes Grid (7 cols) */}
          <div className="border border-[#0B0B0E]/18 bg-[#F9F7F2] p-5 sm:p-6 lg:col-span-7">
            <div className="mb-4 flex items-center justify-between border-b border-[#0B0B0E]/12 pb-3">
              <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5235CE]">
                <Layers className="h-3.5 w-3.5" />
                Active Production Technologies ({visibleNodes.length})
              </span>
              <span className="font-mono-tech text-[11px] text-[#4A4843]">
                Click node to inspect
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {visibleNodes.map((node) => {
                const isSelected = node.id === selectedNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNode(node)}
                    className={`inline-flex min-h-[44px] items-center gap-2.5 border px-3.5 py-2 text-left transition-all ${
                      isSelected
                        ? 'border-[#0B0B0E] bg-[#0B0B0E] text-[#F4F0E8] shadow-sm'
                        : 'border-[#0B0B0E]/18 bg-[#F4F0E8] text-[#0B0B0E] hover:border-[#5235CE] hover:bg-[#EAE4D6]'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 shrink-0 ${
                        isSelected ? 'bg-[#D2F865]' : 'bg-[#5235CE]'
                      }`}
                    />
                    <span className="font-display text-xs font-bold sm:text-sm">
                      {node.name}
                    </span>
                    <span
                      className={`font-mono-tech text-[11px] ${
                        isSelected ? 'text-[#8AF2C9]' : 'text-[#4A4843]'
                      }`}
                    >
                      [{node.projects.length}]
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live System Mapping Inspector (5 cols) */}
          <div className="border border-[#0B0B0E] bg-[#0B0B0E] p-6 text-[#F4F0E8] sm:p-7 lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNode.id}
                initial={prefersReduced ? undefined : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center justify-between gap-2 border-b border-[#F4F0E8]/14 pb-3">
                  <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D2F865]">
                    <Cpu className="h-3.5 w-3.5" />
                    {selectedNode.layer}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#8AF2C9]">
                    STACK INSPECTOR
                  </span>
                </div>

                <h3 className="mt-5 font-display text-3xl font-bold text-[#F4F0E8]">
                  {selectedNode.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#D6D2C9]">
                  {selectedNode.role}
                </p>

                <div className="mt-6 border-t border-[#F4F0E8]/14 pt-4">
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#B6A6FF]">
                    Applied In Real Builds
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedNode.projects.map((proj) => (
                      <a
                        key={proj}
                        href="#projects"
                        className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#D2F865]/40 bg-[#D2F865]/10 px-3 py-1.5 font-mono-tech text-xs font-semibold text-[#D2F865] transition-colors hover:bg-[#D2F865] hover:text-[#0B0B0E]"
                      >
                        <Database className="h-3 w-3" />
                        <span>{proj}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Core Computer Science Coursework Strip */}
        <div className="mt-6 border border-[#0B0B0E]/18 bg-[#EAE4D6] p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-4 w-4 text-[#5235CE]" />
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0E]">
                Core CS Coursework
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {COURSEWORK.map((subject) => (
                <span
                  key={subject}
                  className="border border-[#0B0B0E]/20 bg-[#F4F0E8] px-3 py-1.5 font-mono-tech text-xs font-medium text-[#0B0B0E]"
                >
                  {subject}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
