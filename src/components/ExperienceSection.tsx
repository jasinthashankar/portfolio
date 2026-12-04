import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Briefcase, Calendar, Download, MapPin } from 'lucide-react';
import { EXPERIENCES, PROFILE } from '../data/portfolio';
import { SectionSpecHeader } from './MotionPrimitives';

export function ExperienceSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#F4F0E8] bg-lab-grid-light py-20 text-[#0B0B0E] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSpecHeader
          index="05"
          kicker="Industry Practice"
          title="EXPERIENCE"
          accentWord="ledger."
          description="Remote web and AI engineering internships bridging production React interfaces, animations, and multi-tenant RAG systems."
          surface="light"
        />

        {/* Editorial Two-Column Experience Ledger */}
        <div className="mt-12 divide-y divide-[#0B0B0E]/16 border-y border-[#0B0B0E]/20 bg-[#F9F7F2]">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10"
            >
              {/* Left Metadata Column (4 cols) */}
              <div className="lg:col-span-4">
                <div className="inline-flex items-center gap-2 border border-[#5235CE]/35 bg-[#5235CE]/10 px-2.5 py-1 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#5235CE]">
                  <Briefcase className="h-3.5 w-3.5" />
                  Internship 0{idx + 1}
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0B0B0E]">
                  {exp.company}
                </h3>
                <p className="mt-1 font-display text-base font-semibold text-[#5235CE]">
                  {exp.role}
                </p>

                <div className="mt-4 space-y-1.5 font-mono-tech text-xs text-[#3B3934]">
                  <p className="inline-flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-[#0B6E4B]" />
                    <span>{exp.period}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-[#5235CE]" />
                    <span>{exp.location}</span>
                  </p>
                </div>
              </div>

              {/* Right Responsibilities & Stack Column (8 cols) */}
              <div className="flex flex-col justify-between lg:col-span-8">
                <div>
                  <p className="text-[15px] font-medium leading-relaxed text-[#1B1A18] sm:text-base">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {exp.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#22211E] sm:text-[15px]"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#5235CE]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#0B0B0E]/12 pt-4">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#0B0B0E]/20 bg-[#EAE4D6] px-2.5 py-1 font-mono-tech text-xs font-medium text-[#0B0B0E]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Recruiter Action Callout */}
        <div className="mt-8 flex flex-col justify-between gap-4 border border-[#0B0B0E] bg-[#0B0B0E] p-6 text-[#F4F0E8] sm:flex-row sm:items-center sm:p-7">
          <div>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#D2F865]">
              For Engineering Managers &amp; Recruiters
            </span>
            <p className="mt-1 font-display text-lg font-bold text-[#F4F0E8] sm:text-xl">
              Full details preserved identically in my downloadable resume PDF.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#F4F0E8]/30 bg-[#131318] px-4 py-2.5 text-[13px] font-semibold text-[#F4F0E8] transition-colors hover:border-[#D2F865] hover:text-[#D2F865]"
            >
              <Download className="h-3.5 w-3.5 text-[#D2F865]" />
              <span>Download Resume</span>
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center gap-1.5 bg-[#D2F865] px-4 py-2.5 text-[13px] font-bold text-[#0B0B0E] transition-colors hover:bg-[#8AF2C9]"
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
