import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#F3EBDD]/15 bg-[#542333] py-10 text-[#F3EBDD]">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center border border-[#F3EBDD]/50 font-display text-xs font-bold text-[#F3EBDD]">
              JS
            </span>
            <span className="font-display text-sm font-bold tracking-wide text-[#F3EBDD]">
              {PROFILE.name}
            </span>
          </div>
          <p className="mt-2 font-mono-tech text-xs text-[#EADFD2]">
            {PROFILE.professionalTitle} · {PROFILE.location}
          </p>
          <p className="mt-1 font-mono-tech text-xs text-[#D9C9B9]">
            &copy; {year} {PROFILE.shortName} Built with React, TypeScript &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            className="inline-flex min-h-[44px] items-center border border-[#F3EBDD]/25 bg-[#3F1926] px-4 py-2 font-mono-tech text-xs font-semibold text-[#F3EBDD] transition-colors hover:border-[#F3EBDD]"
          >
            Resume PDF
          </a>
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#F3EBDD]/25 bg-[#3F1926] text-[#F3EBDD] transition-colors hover:border-[#F3EBDD]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#F3EBDD]/25 bg-[#3F1926] text-[#F3EBDD] transition-colors hover:border-[#F3EBDD]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.socials.email}`}
            aria-label="Email Jasintha S."
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#F3EBDD]/25 bg-[#3F1926] text-[#F3EBDD] transition-colors hover:border-[#F3EBDD]"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
