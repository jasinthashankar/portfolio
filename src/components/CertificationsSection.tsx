import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  ChevronDown,
  Cloud,
  Code2,
  Database,
  GitPullRequest,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  CREDLY_BADGES,
  CREDLY_PROFILE_URL,
} from '../data/portfolio';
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
  const [showAllBadges, setShowAllBadges] = useState(false);

  const spotlightIds = new Set(['mongodb', 'ssoc']);
  const spotlights = CERTIFICATIONS.filter((c) => spotlightIds.has(c.id));
  const ledgerItems = CERTIFICATIONS.filter((c) => !spotlightIds.has(c.id));

  const visibleCredlyBadges = showAllBadges
    ? CREDLY_BADGES
    : CREDLY_BADGES.filter((b) => b.featured);

  return (
    <section id="certifications" className="relative py-16 sm:py-24">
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
                      <span className="border border-[#695CFF]/45 bg-[#695CFF]/20 px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[#F4F3FF]">
                        {cert.badge}
                      </span>
                    </div>

                    <p className="mt-5 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#B9A9FF]">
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
                        <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#A7B3CE]">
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

                    <span className="shrink-0 self-start border border-[#42D9FF]/30 bg-[#42D9FF]/10 px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[#42D9FF] sm:self-center">
                      {cert.badge}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Credly Certifications Subsection */}
        <div id="credly-certifications" className="mt-14 border-t border-[#B9A9FF]/15 pt-12">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#42D9FF]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#B9A9FF]" />
                VERIFIED DIGITAL BADGES
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F4F3FF] sm:text-3xl">
                Credly Certifications
              </h3>
              <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#A7B3CE] sm:text-sm">
                {CREDLY_BADGES.length} verified badges issued by MongoDB and Amazon Web Services Training and Certification on my public Credly profile.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowAllBadges((prev) => !prev)}
                aria-expanded={showAllBadges}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#B9A9FF]/25 bg-[#101629] px-4 py-2.5 text-xs font-semibold text-[#F4F3FF] transition-colors hover:border-[#42D9FF] hover:text-[#42D9FF]"
              >
                <span>
                  {showAllBadges
                    ? 'Show Featured Badges'
                    : `Show All ${CREDLY_BADGES.length} Badges`}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    showAllBadges ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <a
                href={CREDLY_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#5245E5] px-4 py-2.5 text-xs font-semibold text-[#F4F3FF] transition-colors hover:bg-[#42D9FF] hover:text-[#080B16]"
              >
                <span>View All Verified Badges</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCredlyBadges.map((badge, idx) => (
              <motion.a
                key={badge.id}
                href={badge.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: prefersReduced ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.35, delay: Math.min(idx, 5) * 0.04 }}
                className="group flex min-h-[88px] items-start gap-3.5 border border-[#B9A9FF]/16 bg-[#0B1020]/90 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#42D9FF]/60 hover:bg-[#101629]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#B9A9FF]/20 bg-[#080B16] p-1">
                  <img
                    src={badge.imageUrl}
                    alt={`${badge.name} badge`}
                    width={40}
                    height={40}
                    loading="lazy"
                    className="h-10 w-10 object-contain"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#B9A9FF]">
                      {badge.issuer}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#42D9FF] opacity-75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </div>
                  <h4 className="mt-1 font-display text-sm font-bold leading-snug text-[#F4F3FF] group-hover:text-[#42D9FF]">
                    {badge.name}
                  </h4>
                  <p className="mt-1.5 font-mono-tech text-[11px] text-[#A7B3CE]">
                    Issued {badge.issuedAt} · Verify on Credly
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
