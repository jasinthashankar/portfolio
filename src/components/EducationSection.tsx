import { BookOpen, GraduationCap, MapPin } from 'lucide-react';
import { COURSEWORK } from '../data/portfolio';
import { EditorialReveal, SectionSpecHeader } from './MotionPrimitives';

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative overflow-hidden border-t border-[#D9C9B9] bg-[#FAF6EF] py-18 text-[#292725] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSpecHeader
          index="05"
          kicker="Education"
          title="Academic foundation."
          description="Undergraduate Computer Science and Engineering curriculum focused on algorithms, software architecture, cloud systems, and machine learning."
        />

        <EditorialReveal className="mt-10 grid grid-cols-1 gap-px border border-[#D9C9B9] bg-[#D9C9B9] lg:grid-cols-12">
          <div className="bg-[#F3EBDD] p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#542333]">
                <GraduationCap className="h-4 w-4" />
                2023 – 2027 Cohort
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#777B50]">
                <MapPin className="h-3.5 w-3.5" />
                Kazhipattur, Chennai
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold text-[#292725] sm:text-3xl">
              B.E. Computer Science and Engineering
            </h3>
            <p className="mt-1.5 text-base font-medium text-[#542333]">
              Anand Institute of Higher Technology
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#D9C9B9] pt-5 sm:grid-cols-2">
              <div>
                <span className="block font-mono-tech text-xs uppercase tracking-wider text-[#777B50]">
                  Cumulative GPA
                </span>
                <span className="mt-1 block font-display text-2xl font-bold text-[#292725]">
                  8.14 / 10
                </span>
              </div>
              <div>
                <span className="block font-mono-tech text-xs uppercase tracking-wider text-[#777B50]">
                  Expected Graduation
                </span>
                <span className="mt-1 block font-display text-2xl font-bold text-[#542333]">
                  2027
                </span>
              </div>
            </div>
          </div>

          <div className="bg-[#FAF6EF] p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-2 border-b border-[#D9C9B9] pb-3">
              <BookOpen className="h-4 w-4 text-[#542333]" />
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#292725]">
                Core CS Coursework
              </span>
            </div>

            <ul className="mt-4 divide-y divide-[#D9C9B9]/80">
              {COURSEWORK.map((subject, idx) => (
                <li
                  key={subject}
                  className="flex items-center justify-between py-2.5 text-sm font-medium text-[#292725]"
                >
                  <span>{subject}</span>
                  <span className="font-mono-tech text-xs text-[#777B50]">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
