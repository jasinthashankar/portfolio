import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import { SectionSpecHeader } from './MotionPrimitives';

export function ExperienceSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-t border-[#D9C9B9] bg-[#F3EBDD] py-18 text-[#292725] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSpecHeader
          index="04"
          kicker="Professional Experience"
          title="Internship experience."
          description="Remote software engineering internships focused on multi-tenant AI intelligence platforms and responsive admin interfaces."
        />

        <div className="mt-10 divide-y divide-[#D9C9B9] border-y border-[#D9C9B9] bg-[#FAF6EF]">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10"
            >
              <div className="flex flex-col justify-between gap-5 lg:col-span-4">
                <div>
                  <span className="inline-flex items-center gap-2 border border-[#542333]/30 bg-[#ECE1DE] px-2.5 py-1 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#542333]">
                    <Briefcase className="h-3.5 w-3.5" />
                    Internship 0{idx + 1}
                  </span>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#292725]">
                    {exp.company}
                  </h3>
                  <p className="mt-1 font-display text-base font-semibold text-[#542333]">
                    {exp.role}
                  </p>

                  <div className="mt-4 space-y-1.5 font-mono-tech text-xs text-[#57524C]">
                    <p className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-[#777B50]" />
                      <span>{exp.period}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-[#777B50]" />
                      <span>{exp.location}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 border-t border-[#D9C9B9] pt-4">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#D9C9B9] bg-[#F3EBDD] px-2.5 py-1 font-mono-tech text-xs font-medium text-[#292725]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-8 lg:border-l lg:border-[#D9C9B9] lg:pl-10">
                <p className="text-[15px] font-medium leading-relaxed text-[#292725] sm:text-base">
                  {exp.summary}
                </p>

                <ul className="mt-5 space-y-3 border-t border-[#D9C9B9]/80 pt-5">
                  {exp.highlights.map((bullet, bIdx) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#57524C] sm:text-[15px]"
                    >
                      <span
                        className="font-mono-tech text-xs font-semibold text-[#542333]"
                        aria-hidden="true"
                      >
                        0{bIdx + 1}
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
