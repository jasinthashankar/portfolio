import portraitImg from '../assets/profile-jasintha.jpg';
import { ABOUT } from '../data/portfolio';
import { EditorialReveal, SectionSpecHeader } from './MotionPrimitives';

const ENGINEERING_PRINCIPLES = [
  {
    index: '01',
    title: 'Boundaries First',
    detail:
      'Define database RLS policies, HTTP-only JWT RBAC rules, and schema validation before building interface layers.',
  },
  {
    index: '02',
    title: 'Resilience Over Assumptions',
    detail:
      'Guard LLM features with hybrid retrieval, refusal checks, and multi-provider fallbacks so products degrade cleanly.',
  },
  {
    index: '03',
    title: 'Verification by Testing',
    detail:
      'Validate systems with real benchmarks and automated test suites—from bit-exact restoration pytests to production deployments.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-[#D9C9B9] bg-[#FAF6EF] py-18 text-[#292725] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSpecHeader
          index="01"
          kicker="About / Engineering Philosophy"
          title="Practical systems thinking."
          description={ABOUT.subheading}
        />

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait + Quick Dossier (4 cols) */}
          <EditorialReveal className="lg:col-span-4">
            <figure className="border border-[#D9C9B9] bg-[#F3EBDD] p-3.5">
              <div className="aspect-[312/408] w-full overflow-hidden bg-[#EADFD2]">
                <img
                  src={portraitImg}
                  alt="Jasintha S. — Software Engineer"
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-3 border-t border-[#D9C9B9] pt-3">
                <p className="font-display text-sm font-bold text-[#292725]">
                  Jasintha S.
                </p>
                <p className="font-mono-tech text-xs text-[#777B50]">
                  B.E. CSE (2023–2027) · Chennai, India
                </p>
              </figcaption>
            </figure>
          </EditorialReveal>

          {/* Engineering Narrative & Principles (8 cols) */}
          <div className="lg:col-span-8">
            <div className="space-y-4 border-l-2 border-[#542333] pl-5">
              {ABOUT.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[15px] leading-relaxed text-[#292725] sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-px border border-[#D9C9B9] bg-[#D9C9B9] sm:grid-cols-3">
              {ENGINEERING_PRINCIPLES.map((item) => (
                <div key={item.index} className="bg-[#F3EBDD] p-5">
                  <span className="font-mono-tech text-xs font-semibold text-[#542333]">
                    {item.index}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-[#292725]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#57524C]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
