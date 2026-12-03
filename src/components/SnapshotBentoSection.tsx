import { motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Cpu,
  FolderGit2,
  GraduationCap,
  Calendar,
} from 'lucide-react';
import { DEVELOPER_SNAPSHOT } from '../data/portfolio';
import { SectionDivider } from './MotionPrimitives';

const SNAPSHOT_ICONS: Record<string, typeof GraduationCap> = {
  degree: GraduationCap,
  cgpa: Award,
  batch: Calendar,
  internships: Briefcase,
  projects: FolderGit2,
  focus: Cpu,
};

export function SnapshotBentoSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="snapshot" className="relative py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionDivider index="03" label="PERSONAL DEVELOPER SNAPSHOT" />

        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#F4F3FF] sm:text-4xl">
            At a Glance.
          </h2>
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#42D9FF]">
            Verified Academic &amp; Engineering Profile
          </span>
        </div>

        {/* Asymmetric 12-Column Animated Bento Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {DEVELOPER_SNAPSHOT.map((item, idx) => {
            const Icon = SNAPSHOT_ICONS[item.id] || Cpu;
            const spanClass =
              item.span === 'wide'
                ? 'sm:col-span-2 lg:col-span-6'
                : 'sm:col-span-1 lg:col-span-3';

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: prefersReduced ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                whileHover={prefersReduced ? undefined : { y: -4 }}
                className={`group relative flex flex-col justify-between overflow-hidden border border-[#B9A9FF]/16 bg-[#0B1020]/90 p-6 transition-colors hover:border-[#42D9FF]/50 ${spanClass}`}
              >
                {/* Hover ambient gradient corner */}
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-25"
                  style={{ backgroundColor: item.accent }}
                  aria-hidden="true"
                />

                <div className="relative flex items-start justify-between gap-3">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#A7B3CE]">
                    {item.label}
                  </span>
                  <span
                    className="flex h-8 w-8 items-center justify-center border border-[#B9A9FF]/18 bg-[#101629] transition-colors group-hover:border-[#42D9FF]/50"
                    style={{ color: item.accent }}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                <div className="relative mt-6">
                  <p className="font-display text-2xl font-bold tracking-tight text-[#F4F3FF] sm:text-[1.65rem]">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A7B3CE]">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
