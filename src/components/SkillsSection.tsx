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
      className="relative overflow-hidden border-t border-[#DDD6C8] bg-[#FAF8F3] py-18 text-[#171717] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSpecHeader
          index="04"
          kicker="Engineering Matrix"
          title="TECHNICAL"
          accentWord="skills."
          description="Select any architecture layer or technology to inspect how it powers shipped applications and research pipelines."
        />

        {/* Layer Filter Tabs */}
        <div
          className="mt-9 flex flex-wrap gap-2"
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
                className={`inline-flex min-h-[44px] items-center border px-4 py-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                  active
                    ? 'border-[#3D5527] bg-[#3D5527] text-[#FAF8F3]'
                    : 'border-[#C7BFA9] bg-[#F1EDE4] text-[#33322E] hover:border-[#3D5527]'
                }`}
              >
                {layer}
              </button>
            );
          })}
        </div>

        {/* Balanced Split Matrix */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Uniform Technology Grid (7 cols) */}
          <div className="flex flex-col border border-[#DDD6C8] bg-[#FCFBF8] p-5 sm:p-6 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#DDD6C8] pb-3">
              <span className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#3D5527]">
                <Layers className="h-3.5 w-3.5" />
                Production Technologies ({visibleNodes.length})
              </span>
              <span className="font-mono-tech text-xs text-[#5E5B52]">
                Select technology to inspect
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {visibleNodes.map((node) => {
                const isSelected = node.id === selectedNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNode(node)}
                    className={`flex min-h-[52px] items-center justify-between gap-2 border px-3.5 py-2.5 text-left transition-colors ${
                      isSelected
                        ? 'border-[#3D5527] bg-[#3D5527] text-[#FAF8F3]'
                        : 'border-[#DDD6C8] bg-[#FAF8F3] text-[#171717] hover:border-[#3D5527] hover:bg-[#F1EDE4]'
                    }`}
                  >
                    <span className="truncate font-display text-sm font-semibold">
                      {node.name}
                    </span>
                    <span
                      className={`shrink-0 font-mono-tech text-xs ${
                        isSelected ? 'text-[#DCE5C8]' : 'text-[#5E5B52]'
                      }`}
                    >
                      {node.projects.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial Stack Inspector (5 cols) */}
          <div className="flex flex-col justify-between border border-[#DDD6C8] bg-[#F1EDE4] p-6 sm:p-7 lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNode.id}
                initial={prefersReduced ? undefined : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-[#DDD6C8] pb-3">
                    <span className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#3D5527]">
                      <Cpu className="h-3.5 w-3.5" />
                      {selectedNode.layer}
                    </span>
                    <span className="font-mono-tech text-xs text-[#5E5B52]">
                      Stack Inspector
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-3xl font-bold text-[#171717]">
                    {selectedNode.name}
                  </h3>

                  <p className="mt-3 text-[15px] leading-relaxed text-[#33322E]">
                    {selectedNode.role}
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#DDD6C8] pt-4">
                    <div>
                      <span className="block font-mono-tech text-xs uppercase tracking-wider text-[#5E5B52]">
                        Layer
                      </span>
                      <span className="mt-0.5 block font-display text-sm font-bold text-[#171717]">
                        {selectedNode.layer}
                      </span>
                    </div>
                    <div>
                      <span className="block font-mono-tech text-xs uppercase tracking-wider text-[#5E5B52]">
                        Verified Usage
                      </span>
                      <span className="mt-0.5 block font-display text-sm font-bold text-[#3D5527]">
                        {selectedNode.projects.length}{' '}
                        {selectedNode.projects.length === 1 ? 'System' : 'Systems'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-[#DDD6C8] pt-5">
                  <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#5E5B52]">
                    Applied In Shipped Builds
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedNode.projects.map((proj) => (
                      <a
                        key={proj}
                        href="#projects"
                        className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#B9CEBD] bg-[#E8EFE0] px-3.5 py-2 font-mono-tech text-xs font-semibold text-[#2C3F1B] transition-colors hover:border-[#3D5527] hover:bg-[#3D5527] hover:text-[#FAF8F3]"
                      >
                        <Database className="h-3.5 w-3.5" />
                        <span>{proj}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Core Computer Science Coursework Strip */}
        <div className="mt-6 border border-[#DDD6C8] bg-[#F1EDE4] p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-4 w-4 text-[#3D5527]" />
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#171717]">
                Core CS Coursework
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {COURSEWORK.map((subject) => (
                <span
                  key={subject}
                  className="border border-[#DDD6C8] bg-[#FAF8F3] px-3 py-1.5 font-mono-tech text-xs font-medium text-[#33322E]"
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
