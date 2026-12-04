import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#FAF8F3]/12 bg-[#1A1B19] py-10 text-[#FAF8F3]">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center border border-[#B9CE8B] font-display text-xs font-bold text-[#B9CE8B]">
              JS
            </span>
            <span className="font-display text-sm font-bold tracking-wide text-[#FAF8F3]">
              {PROFILE.name}
            </span>
          </div>
          <p className="mt-2 font-mono-tech text-xs text-[#C9C4B8]">
            {PROFILE.professionalTitle} · {PROFILE.location}
          </p>
          <p className="mt-1 font-mono-tech text-xs text-[#A8A398]">
            &copy; {year} {PROFILE.shortName} Built with React, TypeScript &amp; Framer Motion.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            className="inline-flex min-h-[44px] items-center border border-[#FAF8F3]/20 bg-[#222320] px-4 py-2 font-mono-tech text-xs font-semibold text-[#FAF8F3] transition-colors hover:border-[#B9CE8B] hover:text-[#B9CE8B]"
          >
            Resume PDF
          </a>
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#FAF8F3]/20 bg-[#222320] text-[#FAF8F3] transition-colors hover:border-[#B9CE8B] hover:text-[#B9CE8B]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#FAF8F3]/20 bg-[#222320] text-[#FAF8F3] transition-colors hover:border-[#B9CE8B] hover:text-[#B9CE8B]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.socials.email}`}
            aria-label="Email Jasintha S."
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#FAF8F3]/20 bg-[#222320] text-[#FAF8F3] transition-colors hover:border-[#B9CE8B] hover:text-[#B9CE8B]"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
