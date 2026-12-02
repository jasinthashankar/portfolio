import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[#B9A9FF]/12 bg-[#060913] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center border border-[#695CFF]/55 bg-[#101629] font-display text-xs font-bold text-[#F4F3FF]">
              JS
            </span>
            <span className="font-display text-sm font-bold tracking-[0.16em] text-[#F4F3FF]">
              {PROFILE.name}
            </span>
          </div>
          <p className="mt-2 font-mono-tech text-xs text-[#8E9BB8]">
            Full-Stack Software Developer &amp; AI Engineer · {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            className="inline-flex items-center gap-1.5 border border-[#B9A9FF]/18 bg-[#101629] px-3 py-1.5 text-xs text-[#D7D5F0] transition-colors hover:border-[#42D9FF] hover:text-[#42D9FF]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume PDF</span>
          </a>
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex h-8 w-8 items-center justify-center border border-[#B9A9FF]/18 bg-[#101629] text-[#D7D5F0] transition-colors hover:border-[#42D9FF] hover:text-[#42D9FF]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="flex h-8 w-8 items-center justify-center border border-[#B9A9FF]/18 bg-[#101629] text-[#D7D5F0] transition-colors hover:border-[#42D9FF] hover:text-[#42D9FF]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.socials.email}`}
            aria-label="Send email"
            className="flex h-8 w-8 items-center justify-center border border-[#B9A9FF]/18 bg-[#101629] text-[#D7D5F0] transition-colors hover:border-[#42D9FF] hover:text-[#42D9FF]"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
