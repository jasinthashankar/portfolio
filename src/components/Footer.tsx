import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#F4F0E8]/14 bg-[#0B0B0E] py-10 text-[#F4F0E8]">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center border border-[#D2F865] font-display text-xs font-bold text-[#D2F865]">
              JS
            </span>
            <span className="font-display text-sm font-bold tracking-wide text-[#F4F0E8]">
              {PROFILE.name}
            </span>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#B6A6FF]">
              · Creative Developer Lab
            </span>
          </div>
          <p className="mt-2 font-mono-tech text-xs text-[#B8B4AC]">
            {PROFILE.professionalTitle} · {PROFILE.location}
          </p>
          <p className="mt-1 font-mono-tech text-[11px] text-[#9B9790]">
            &copy; {year} {PROFILE.shortName} Built with React, TypeScript &amp; Framer Motion.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            className="inline-flex min-h-[44px] items-center border border-[#F4F0E8]/20 bg-[#131318] px-4 py-2 font-mono-tech text-xs font-semibold text-[#F4F0E8] transition-colors hover:border-[#D2F865] hover:text-[#D2F865]"
          >
            Resume PDF
          </a>
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#F4F0E8]/20 bg-[#131318] text-[#F4F0E8] transition-colors hover:border-[#B6A6FF] hover:text-[#B6A6FF]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#F4F0E8]/20 bg-[#131318] text-[#F4F0E8] transition-colors hover:border-[#8AF2C9] hover:text-[#8AF2C9]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.socials.email}`}
            aria-label="Email Jasintha S."
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#F4F0E8]/20 bg-[#131318] text-[#F4F0E8] transition-colors hover:border-[#D2F865] hover:text-[#D2F865]"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
