import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Layers,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  CREDLY_BADGES,
  CREDLY_PROFILE_URL,
} from '../data/portfolio';
import { SectionSpecHeader } from './MotionPrimitives';

const CERT_ICONS: Record<string, typeof Award> = {
  mongodb: Database,
  nptel: Cloud,
  nasscom: Layers,
  accenture: Code2,
  ssoc: GitBranch,
  deployments: Award,
};

export function CertificationsSection() {
  const prefersReduced = useReducedMotion();
  const [showAllCredly, setShowAllCredly] = useState(false);

  const visibleCredly = showAllCredly
    ? CREDLY_BADGES
    : CREDLY_BADGES.filter((b) => b.featured);

  return (
    <section
      id="credentials"
      className="relative overflow-hidden border-t border-[#0B0B0E]/16 bg-[#EAE4D6] py-20 text-[#0B0B0E] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSpecHeader
          index="06"
          kicker="Verified Craft & Recognition"
          title="CREDENTIALS &"
          accentWord="achievements."
          description="Academic honors, open-source contributions, simulation credentials, and public Credly digital badges."
          surface="light"
        />

        {/* Resume Certifications & Achievements Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => {
            const Icon = CERT_ICONS[cert.id] || Award;
            return (
              <motion.article
                key={cert.id}
                initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.4, delay: Math.min(idx, 5) * 0.05 }}
                className="flex flex-col justify-between border border-[#0B0B0E]/18 bg-[#F4F0E8] p-6 transition-colors hover:border-[#0B0B0E]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center border border-[#0B0B0E]/18 bg-[#0B0B0E] text-[#D2F865]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="border border-[#5235CE]/35 bg-[#5235CE]/10 px-2.5 py-1 font-mono-tech text-xs font-semibold text-[#5235CE]">
                      {cert.badge}
                    </span>
                  </div>

                  <p className="mt-4 font-mono-tech text-xs uppercase tracking-[0.12em] text-[#3B3934]">
                    {cert.issuer} · {cert.category}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold leading-snug text-[#0B0B0E]">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#22211E] sm:text-[15px]">
                    {cert.detail}
                  </p>
                </div>

                {cert.verificationNote && (
                  <div className="mt-4 flex items-start gap-2 border border-[#5235CE]/30 bg-[#5235CE]/8 p-3 text-xs leading-relaxed text-[#3D24B0]">
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{cert.verificationNote}</span>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>

        {/* Public Credly Badges Showcase */}
        <div
          id="credly-certifications"
          className="mt-14 border border-[#0B0B0E] bg-[#0B0B0E] p-6 text-[#F4F0E8] sm:p-8"
        >
          <div className="flex flex-col justify-between gap-5 border-b border-[#F4F0E8]/14 pb-6 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#D2F865]">
                <BadgeCheck className="h-4 w-4" />
                Credly Certifications · Public Profile
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F4F0E8] sm:text-3xl">
                {CREDLY_BADGES.length} Verified Public Skill Badges
              </h3>
              <p className="mt-1.5 text-[15px] text-[#D0CCC4]">
                Direct verification records from MongoDB &amp; AWS Educate on Credly.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowAllCredly((prev) => !prev)}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#F4F0E8]/25 bg-[#131318] px-4 py-2 text-[13px] font-semibold text-[#F4F0E8] transition-colors hover:border-[#8AF2C9] hover:text-[#8AF2C9]"
              >
                {showAllCredly
                  ? 'Show Featured Badges (6)'
                  : `View All ${CREDLY_BADGES.length} On Page`}
              </button>

              <a
                href={CREDLY_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#D2F865] px-5 py-2 text-[13px] font-bold text-[#0B0B0E] transition-colors hover:bg-[#8AF2C9]"
              >
                <span>View All Verified Badges</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCredly.map((badge, idx) => (
              <motion.a
                key={badge.id}
                href={badge.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={prefersReduced ? undefined : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.3, delay: Math.min(idx, 5) * 0.04 }}
                className="group flex min-h-[88px] items-start gap-3.5 border border-[#F4F0E8]/14 bg-[#131318] p-4 transition-colors hover:border-[#D2F865]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#F4F0E8]/16 bg-[#0B0B0E] p-1">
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
                    <span className="font-mono-tech text-xs uppercase tracking-wider text-[#C4B7FF]">
                      {badge.issuer}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#D2F865]" />
                  </div>
                  <h4 className="mt-1 font-display text-sm font-bold leading-snug text-[#F4F0E8] group-hover:text-[#D2F865] sm:text-[15px]">
                    {badge.name}
                  </h4>
                  <p className="mt-1.5 font-mono-tech text-xs text-[#C8C4BC]">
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
