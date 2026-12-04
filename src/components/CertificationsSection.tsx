import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, BadgeCheck, Info } from 'lucide-react';
import {
  CERTIFICATIONS,
  CREDLY_BADGES,
  CREDLY_PROFILE_URL,
} from '../data/portfolio';
import { SectionSpecHeader } from './MotionPrimitives';

export function CertificationsSection() {
  const prefersReduced = useReducedMotion();
  const [showAllCredly, setShowAllCredly] = useState(false);

  const visibleCredly = showAllCredly
    ? CREDLY_BADGES
    : CREDLY_BADGES.filter((b) => b.featured);

  const flaggedNote = CERTIFICATIONS.find((c) => c.verificationNote)?.verificationNote;

  return (
    <section
      id="credentials"
      className="relative overflow-hidden border-t border-[#DDD6C8] bg-[#F1EDE4] py-18 text-[#171717] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSpecHeader
          index="05"
          kicker="Verified Craft & Recognition"
          title="CREDENTIALS &"
          accentWord="certifications."
          description="Academic honors, open-source contributions, simulation credentials, and public Credly digital badges."
        />

        {/* Structured Two-Column Editorial Ledger (eliminates uneven card heights) */}
        <div className="mt-10 grid grid-cols-1 gap-px border border-[#DDD6C8] bg-[#DDD6C8] md:grid-cols-2">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={prefersReduced ? undefined : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.35, delay: Math.min(idx, 5) * 0.04 }}
              className="flex flex-col justify-between bg-[#FAF8F3] p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[#5E5B52]">
                    {cert.issuer} · {cert.category}
                  </span>
                  <span className="border border-[#B9CEBD] bg-[#E8EFE0] px-2.5 py-0.5 font-mono-tech text-xs font-semibold text-[#2C3F1B]">
                    {cert.badge}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-[#171717] sm:text-xl">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#33322E] sm:text-[15px]">
                  {cert.detail}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {flaggedNote && (
          <div className="mt-4 flex items-start gap-2.5 border border-[#DDD6C8] bg-[#FAF8F3] px-4 py-3 text-xs leading-relaxed text-[#4A473F]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#3D5527]" />
            <span>{flaggedNote}</span>
          </div>
        )}

        {/* Public Credly Badges Showcase (unified warm surface) */}
        <div
          id="credly-certifications"
          className="mt-12 border border-[#DDD6C8] bg-[#FAF8F3] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-5 border-b border-[#DDD6C8] pb-6 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#3D5527]">
                <BadgeCheck className="h-4 w-4" />
                Credly Public Profile
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#171717] sm:text-3xl">
                {CREDLY_BADGES.length} Verified Public Skill Badges
              </h3>
              <p className="mt-1.5 text-[15px] text-[#4A473F]">
                Direct verification records from MongoDB &amp; AWS Educate on Credly.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowAllCredly((prev) => !prev)}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#C7BFA9] bg-[#F1EDE4] px-4 py-2 text-[13px] font-semibold text-[#171717] transition-colors hover:border-[#3D5527] hover:text-[#3D5527]"
              >
                {showAllCredly
                  ? 'Show Featured Badges (6)'
                  : `View All ${CREDLY_BADGES.length} On Page`}
              </button>

              <a
                href={CREDLY_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#3D5527] px-5 py-2 text-[13px] font-semibold text-[#FAF8F3] transition-colors hover:bg-[#2C3F1B]"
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
                initial={prefersReduced ? undefined : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.28, delay: Math.min(idx, 5) * 0.03 }}
                className="group flex min-h-[92px] items-start gap-3.5 border border-[#DDD6C8] bg-[#FCFBF8] p-4 transition-colors hover:border-[#3D5527] hover:bg-[#F1EDE4]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#DDD6C8] bg-[#FAF8F3] p-1">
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
                    <span className="font-mono-tech text-xs uppercase tracking-wide text-[#3D5527]">
                      {badge.issuer}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#5E5B52] transition-colors group-hover:text-[#3D5527]" />
                  </div>
                  <h4 className="mt-1 font-display text-sm font-bold leading-snug text-[#171717] group-hover:text-[#3D5527] sm:text-[15px]">
                    {badge.name}
                  </h4>
                  <p className="mt-1.5 font-mono-tech text-xs text-[#5E5B52]">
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
