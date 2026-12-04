import { SKILL_CATEGORIES } from '../data/portfolio';
import { EditorialReveal, SectionSpecHeader } from './MotionPrimitives';

export function SkillsSection() {
  return (
    <section
      id="toolkit"
      className="relative overflow-hidden border-t border-[#D9C9B9] bg-[#FAF6EF] py-18 text-[#292725] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSpecHeader
          index="03"
          kicker="Technical Toolkit"
          title="Engineering stack."
          description="Core languages, frameworks, databases, AI retrieval tools, and development utilities used across shipped systems."
        />

        {/* Structured Engineering Specification Grid (no wall of colorful badges) */}
        <EditorialReveal className="mt-10 grid grid-cols-1 gap-px border border-[#D9C9B9] bg-[#D9C9B9] md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <div key={category.id} className="flex flex-col justify-between bg-[#F3EBDD] p-6">
              <div>
                <div className="flex items-baseline justify-between gap-2 border-b border-[#D9C9B9] pb-3">
                  <h3 className="font-display text-xl font-bold text-[#292725]">
                    {category.title}
                  </h3>
                  <span className="font-mono-tech text-xs font-semibold text-[#777B50]">
                    0{idx + 1}
                  </span>
                </div>

                <p className="mt-2.5 text-sm text-[#57524C]">
                  {category.subtitle}
                </p>

                <dl className="mt-5 divide-y divide-[#D9C9B9]/80 border-t border-[#D9C9B9]/80">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-baseline justify-between gap-3 py-2.5"
                    >
                      <dt className="font-display text-sm font-semibold text-[#292725]">
                        {item.name}
                      </dt>
                      {item.tag && (
                        <dd className="font-mono-tech text-xs text-[#542333]">
                          {item.tag}
                        </dd>
                      )}
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          ))}
        </EditorialReveal>
      </div>
    </section>
  );
}
