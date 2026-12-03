import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Briefcase, Calendar, Download, Globe } from 'lucide-react';
import { EXPERIENCES, PROFILE } from '../data/portfolio';
import { SectionDivider } from './MotionPrimitives';

export function ExperienceSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="experience" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionDivider index="06" label="PROFESSIONAL EXPERIENCE" />

        <div className="mb-12">
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#F4F3FF] sm:text-4xl lg:text-[2.95rem]">
            Engineering in Production.
          </h2>
        </div>

        {/* Architectural Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10">
          {/* Glowing Indigo-to-Cyan Vertical Rail */}
          <div
            className="absolute bottom-2 left-2 top-2 w-px bg-gradient-to-b from-[#42D9FF] via-[#695CFF] to-transparent sm:left-3.5"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: prefersReduced ? 0 : 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="group relative border border-[#B9A9FF]/16 bg-[#0D1224]/90 p-6 transition-colors duration-300 hover:border-[#695CFF]/50 sm:p-8"
              >
                {/* Timeline Node */}
                <span
                  className="absolute -left-[21px] top-8 flex h-3.5 w-3.5 items-center justify-center border border-[#42D9FF] bg-[#080B16] shadow-[0_0_16px_rgba(66,217,255,0.65)] sm:-left-[29px]"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 bg-[#42D9FF]" />
                </span>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  {/* Left Meta Column */}
                  <div className="border-b border-[#B9A9FF]/12 pb-5 lg:col-span-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold tracking-[0.16em] text-[#42D9FF]">
                      <Briefcase className="h-3.5 w-3.5" />
                      {exp.company}
                    </span>

                    <h3 className="mt-2 font-display text-2xl font-bold text-[#F4F3FF]">
                      {exp.role}
                    </h3>

                    <div className="mt-4 space-y-2 font-mono-tech text-xs text-[#8E9BB8]">
                      <p className="flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 text-[#695CFF]" />
                        <span>{exp.period}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Globe className="h-3.5 w-3.5 text-[#695CFF]" />
                        <span>{exp.location}</span>
                      </p>
                    </div>
                  </div>

                  {/* Right Deliverables Column */}
                  <div className="lg:col-span-8">
                    <p className="text-sm font-medium leading-relaxed text-[#F4F3FF] sm:text-base">
                      {exp.summary}
                    </p>

                    <ul className="mt-4 space-y-2.5">
                      {exp.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A7B3CE]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#695CFF]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#B9A9FF]/10 pt-4">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#B9A9FF]/15 bg-[#080B16] px-2.5 py-1 font-mono-tech text-[11px] text-[#D7D5F0]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Recruiter Action Strip */}
        <motion.div
          initial={{ opacity: 0, y: prefersReduced ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45 }}
          className="mt-10 flex flex-col justify-between gap-4 border border-[#695CFF]/30 bg-gradient-to-r from-[#101629] to-[#0B1020] p-5 sm:flex-row sm:items-center sm:p-6"
        >
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#42D9FF]">
              For Hiring Teams &amp; Recruiters
            </p>
            <p className="mt-1 font-display text-base font-semibold text-[#F4F3FF] sm:text-lg">
              Ready to contribute to full-stack engineering and AI product teams.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#B9A9FF]/25 bg-[#080B16] px-4 py-2.5 text-xs font-semibold text-[#F4F3FF] transition-colors hover:border-[#42D9FF] hover:text-[#42D9FF]"
            >
              <Download className="h-3.5 w-3.5 text-[#42D9FF]" />
              <span>Download Resume</span>
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center gap-1.5 bg-[#5245E5] px-4 py-2.5 text-xs font-semibold text-[#F4F3FF] transition-colors hover:bg-[#42D9FF] hover:text-[#080B16]"
            >
              <span>Schedule a Conversation</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
