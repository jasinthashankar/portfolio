import { motion, useReducedMotion } from 'framer-motion';
import { Award, Cloud, Code2, Database, GitPullRequest, Layers } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';
import { SectionDivider } from './MotionPrimitives';

const CERT_ICONS: Record<string, typeof Award> = {
  mongodb: Database,
  nptel: Cloud,
  nasscom: Award,
  accenture: Code2,
  ssoc: GitPullRequest,
  deployments: Layers,
};

export function CertificationsSection() {
  const prefersReduced = useReducedMotion();

  const spotlightIds = new Set(['mongodb', 'ssoc']);
  const spotlights = CERTIFICATIONS.filter((c) => spotlightIds.has(c.id));
  const ledgerItems = CERTIFICATIONS.filter((c) => !spotlightIds.has(c.id));

  return (
    <section id="certifications" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionDivider index="07" label="CREDENTIALS & MILESTONES" />

        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#F4F3FF] sm:text-4xl lg:text-[2.95rem]">
            Certifications &amp; Achievements.
          </h2>
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#B9A9FF]">
            Verified Industry &amp; Academic Milestones
          </span>
        </div>

        {/* Asymmetric Split: 2 Spotlight Panels + 4-Row Architectural Ledger */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Top/Left Spotlight Credentials */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {spotlights.map((cert, idx) => {
              const Icon = CERT_ICONS[cert.id] || Award;
              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: prefersReduced ? 0 : 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="group relative flex flex-col justify-between overflow-hidden border border-[#695CFF]/35 bg-gradient-to-br from-[#131A33] to-[#0B1020] p-6 transition-colors hover:border-[#42D9FF]"
                >
                  <div
                    className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#695CFF]/20 blur-2xl"
                    aria-hidden="true"
                  />

                  <div className="relative">
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center border border-[#42D9FF]/35 bg-[#080B16] text-[#42D9FF]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="border border-[#695CFF]/45 bg-[#695CFF]/20 px-2.5 py-1 font-mono-tech text-[10px] font-semibold text-[#F4F3FF]">
                        {cert.badge}
                      </span>
                    </div>

                    <p className="mt-5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#B9A9FF]">
                      {cert.issuer} · {cert.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-[#F4F3FF]">
                      {cert.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#A7B3CE]">
                      {cert.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right: 4-Row Architectural Ledger */}
          <div className="flex flex-col justify-between border border-[#B9A9FF]/16 bg-[#0B1020]/85 lg:col-span-7">
            <div className="divide-y divide-[#B9A9FF]/12">
              {ledgerItems.map((cert, idx) => {
                const Icon = CERT_ICONS[cert.id] || Award;
                return (
                  <motion.div
                    key={cert.id}
                    initial={{ opacity: 0, x: prefersReduced ? 0 : 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="group relative flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-[#101629]/75 sm:flex-row sm:items-center sm:p-6"
                  >
                    <span
                      className="absolute bottom-0 left-0 top-0 w-0.5 scale-y-0 bg-gradient-to-b from-[#695CFF] to-[#42D9FF] transition-transform duration-300 group-hover:scale-y-100"
                      aria-hidden="true"
                    />

                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-[#B9A9FF]/18 bg-[#080B16] text-[#B9A9FF] transition-colors group-hover:border-[#42D9FF] group-hover:text-[#42D9FF]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8E9BB8]">
                          {cert.issuer} · {cert.category}
                        </p>
                        <h3 className="mt-1 font-display text-base font-bold text-[#F4F3FF] sm:text-lg">
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#A7B3CE]">
                          {cert.detail}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 self-start border border-[#42D9FF]/30 bg-[#42D9FF]/10 px-2.5 py-1 font-mono-tech text-[10px] font-medium text-[#42D9FF] sm:self-center">
                      {cert.badge}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
