import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BookOpen,
  Brain,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { SectionDivider } from './MotionPrimitives';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  aiml: Brain,
  tools: Wrench,
  core: BookOpen,
};

export function SkillsSection() {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const totalSkills = SKILL_CATEGORIES.reduce(
    (acc, cat) => acc + cat.items.length,
    0
  );

  const displayedCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionDivider index="04" label="MY TECHNICAL WORLD" />

        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#F4F3FF] sm:text-4xl lg:text-[2.95rem]">
              My Technical World.
            </h2>
            <p className="mt-2.5 max-w-xl text-sm text-[#8E9BB8] sm:text-base">
              A production-oriented stack spanning full-stack web engineering, cloud-backed persistence, and applied AI systems.
            </p>
          </div>
          <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#B9A9FF]">
            {totalSkills} Core Capabilities
          </span>
        </div>

        {/* Two-Pane Interactive Ecosystem Inspector */}
        <div className="grid grid-cols-1 border border-[#B9A9FF]/15 bg-[#0B1020]/80 lg:grid-cols-12">
          {/* Left Rail: Category Tabs */}
          <div
            className="flex flex-row flex-wrap border-b border-[#B9A9FF]/15 bg-[#090D1A] lg:col-span-4 lg:flex-col lg:border-b-0 lg:border-r"
            role="tablist"
            aria-label="Filter technical skills by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`relative flex items-center justify-between px-4 py-3.5 text-left text-xs font-medium transition-colors sm:px-5 lg:py-4 ${
                selectedCategory === 'all'
                  ? 'text-[#F4F3FF]'
                  : 'text-[#8E9BB8] hover:text-[#F4F3FF]'
              }`}
            >
              {selectedCategory === 'all' && (
                <motion.span
                  layoutId="skill-rail-active"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 -z-0 border-l-2 border-[#42D9FF] bg-gradient-to-r from-[#695CFF]/22 to-transparent"
                />
              )}
              <span className="relative z-10 font-display text-sm font-semibold">
                All ({totalSkills})
              </span>
              <span className="relative z-10 hidden font-mono-tech text-[10px] text-[#42D9FF] sm:inline">
                FULL STACK
              </span>
            </button>

            {SKILL_CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id] || Code2;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative flex items-center justify-between gap-2 border-t border-[#B9A9FF]/10 px-4 py-3.5 text-left text-xs font-medium transition-colors sm:px-5 lg:py-4 ${
                    isSelected
                      ? 'text-[#F4F3FF]'
                      : 'text-[#8E9BB8] hover:text-[#F4F3FF]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skill-rail-active"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-0 border-l-2 border-[#42D9FF] bg-gradient-to-r from-[#695CFF]/22 to-transparent"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2.5">
                    <Icon className="h-3.5 w-3.5 text-[#695CFF]" />
                    <span className="font-display text-xs font-semibold sm:text-sm">
                      {cat.title}
                    </span>
                  </span>
                  <span className="relative z-10 font-mono-tech text-[10px] text-[#8E9BB8]">
                    {cat.items.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Stage: Architectural Skill Tokens */}
          <div className="divide-y divide-[#B9A9FF]/12 lg:col-span-8">
            {displayedCategories.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.id] || Code2;
              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="p-6 transition-colors hover:bg-[#101629]/45 sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 text-[#42D9FF]" />
                      <h3 className="font-display text-lg font-bold text-[#F4F3FF]">
                        {category.title}
                      </h3>
                    </div>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#8E9BB8]">
                      {category.subtitle}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <span
                        key={item.name}
                        className="group/chip inline-flex items-center gap-2 border border-[#B9A9FF]/18 bg-[#101629] px-3 py-2 text-xs font-medium text-[#F4F3FF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#42D9FF]/65 hover:bg-gradient-to-r hover:from-[#695CFF]/20 hover:to-[#42D9FF]/15"
                      >
                        <span className="h-1.5 w-1.5 bg-[#695CFF] transition-colors group-hover/chip:bg-[#42D9FF]" />
                        <span>{item.name}</span>
                        {item.tag && (
                          <span className="hidden font-mono-tech text-[9px] text-[#8E9BB8] group-hover/chip:text-[#B9A9FF] sm:inline">
                            / {item.tag}
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
