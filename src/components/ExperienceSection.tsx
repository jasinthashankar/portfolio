import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Briefcase, Calendar, Download, MapPin } from 'lucide-react';
import { EXPERIENCES, PROFILE } from '../data/portfolio';
import { SectionSpecHeader } from './MotionPrimitives';

export function ExperienceSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-t border-[#DDD6C8] bg-[#FAF8F3] py-18 text-[#171717] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSpecHeader
          index="02"
          kicker="Industry Practice"
          title="EXPERIENCE"
          accentWord="ledger."
          description="Remote web and AI engineering internships bridging production React interfaces, animations, and multi-tenant RAG systems."
        />

        {/* Editorial Two-Column Experience Ledger */}
        <div className="mt-12 divide-y divide-[#DDD6C8] border-y border-[#DDD6C8] bg-[#FCFBF8]">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10"
            >
              {/* Left Metadata & Stack Column (4 cols) */}
              <div className="flex flex-col justify-between gap-5 lg:col-span-4">
                <div>
                  <span className="inline-flex items-center gap-2 border border-[#B9CEBD] bg-[#E8EFE0] px-2.5 py-1 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#2C3F1B]">
                    <Briefcase className="h-3.5 w-3.5" />
                    Internship 0{idx + 1}
                  </span>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#171717]">
                    {exp.company}
                  </h3>
                  <p className="mt-1 font-display text-base font-semibold text-[#3D5527]">
                    {exp.role}
                  </p>

                  <div className="mt-4 space-y-1.5 font-mono-tech text-xs text-[#4A473F]">
                    <p className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-[#3D5527]" />
                      <span>{exp.period}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-[#3D5527]" />
                      <span>{exp.location}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 border-t border-[#DDD6C8] pt-4">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#DDD6C8] bg-[#F1EDE4] px-2.5 py-1 font-mono-tech text-xs font-medium text-[#33322E]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Responsibilities Column (8 cols) */}
              <div className="lg:col-span-8 lg:border-l lg:border-[#DDD6C8] lg:pl-10">
                <p className="text-[15px] font-medium leading-relaxed text-[#171717] sm:text-base">
                  {exp.summary}
                </p>

                <ul className="mt-5 space-y-3 border-t border-[#DDD6C8]/80 pt-5">
                  {exp.highlights.map((bullet, bIdx) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#33322E] sm:text-[15px]"
                    >
                      <span
                        className="font-mono-tech text-xs font-semibold text-[#3D5527]"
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

        {/* Subtle Recruiter Strip */}
        <div className="mt-8 flex flex-col justify-between gap-4 border border-[#DDD6C8] bg-[#F1EDE4] p-6 sm:flex-row sm:items-center sm:p-7">
          <div>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#3D5527]">
              For Engineering Managers &amp; Recruiters
            </span>
            <p className="mt-1 font-display text-lg font-bold text-[#171717] sm:text-xl">
              Full details preserved identically in my downloadable resume PDF.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#C7BFA9] bg-[#FAF8F3] px-4 py-2.5 text-[13px] font-semibold text-[#171717] transition-colors hover:border-[#3D5527] hover:text-[#3D5527]"
            >
              <Download className="h-3.5 w-3.5 text-[#3D5527]" />
              <span>Download Resume</span>
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center gap-1.5 bg-[#3D5527] px-4 py-2.5 text-[13px] font-semibold text-[#FAF8F3] transition-colors hover:bg-[#2C3F1B]"
            >
              <span>Start Conversation</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
