import { FormEvent, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SectionSpecHeader } from './MotionPrimitives';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.socials.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.socials.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg('Please fill out your name, email, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Hi Jasintha,\n\n${trimmedMessage}\n\nBest,\n${trimmedName} (${trimmedEmail})`,
    );
    window.location.href = `mailto:${PROFILE.socials.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    window.setTimeout(() => setSentNotice(false), 4000);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#1A1B19] py-18 text-[#FAF8F3] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSpecHeader
          index="07"
          kicker="Direct Dispatch"
          title="LET’S BUILD"
          accentWord="together."
          description="Open to software development internships, full-stack engineering roles, and ambitious AI collaborations."
          surface="dark"
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Direct Channels (5 cols) */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between border border-[#FAF8F3]/14 bg-[#222320] p-6 sm:p-7">
              <div>
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#B9CE8B]">
                  Direct Email
                </span>

                <div className="mt-4 flex items-center justify-between gap-2 border border-[#FAF8F3]/16 bg-[#1A1B19] px-3 py-2">
                  <a
                    href={`mailto:${PROFILE.socials.email}`}
                    className="flex min-h-[44px] min-w-0 flex-1 items-center gap-3 text-sm font-medium text-[#FAF8F3] transition-colors hover:text-[#B9CE8B]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#B9CE8B]" />
                    <span className="truncate">{PROFILE.socials.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-1.5 border border-[#FAF8F3]/20 bg-[#222320] px-3 py-2 font-mono-tech text-xs text-[#FAF8F3] transition-colors hover:border-[#B9CE8B] hover:text-[#B9CE8B]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#B9CE8B]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-between border border-[#FAF8F3]/16 bg-[#1A1B19] px-4 py-3 text-sm font-medium text-[#FAF8F3] transition-colors hover:border-[#B9CE8B] hover:text-[#B9CE8B]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Github className="h-4 w-4 text-[#B9CE8B]" />
                      <span>GitHub</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-between border border-[#FAF8F3]/16 bg-[#1A1B19] px-4 py-3 text-sm font-medium text-[#FAF8F3] transition-colors hover:border-[#B9CE8B] hover:text-[#B9CE8B]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Linkedin className="h-4 w-4 text-[#B9CE8B]" />
                      <span>LinkedIn</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 border border-[#B9CE8B]/50 bg-[#B9CE8B]/12 px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#B9CE8B] transition-colors hover:bg-[#B9CE8B] hover:text-[#1A1B19]"
              >
                <FileText className="h-4 w-4" />
                <span>Download Full Resume (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right Dispatch Form (7 cols) */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="border border-[#FAF8F3]/14 bg-[#222320] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#FAF8F3]/12 pb-3">
              <h3 className="font-display text-lg font-bold text-[#FAF8F3]">
                Send a Note
              </h3>
              <span className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[#B9CE8B]">
                Opens Email Client
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono-tech text-xs uppercase tracking-wider text-[#D6D1C6]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="min-h-[44px] w-full border border-[#FAF8F3]/18 bg-[#1A1B19] px-3.5 py-2.5 text-sm text-[#FAF8F3] placeholder-[#9A958A] focus:border-[#B9CE8B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono-tech text-xs uppercase tracking-wider text-[#D6D1C6]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="min-h-[44px] w-full border border-[#FAF8F3]/18 bg-[#1A1B19] px-3.5 py-2.5 text-sm text-[#FAF8F3] placeholder-[#9A958A] focus:border-[#B9CE8B] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono-tech text-xs uppercase tracking-wider text-[#D6D1C6]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about a team, role, or engineering project..."
                className="w-full border border-[#FAF8F3]/18 bg-[#1A1B19] px-3.5 py-2.5 text-sm text-[#FAF8F3] placeholder-[#9A958A] focus:border-[#B9CE8B] focus:outline-none"
              />
            </div>

            {errorMsg && (
              <p role="alert" className="mt-3 text-xs font-medium text-[#FCA5A5]">
                {errorMsg}
              </p>
            )}

            {sentNotice && (
              <p className="mt-3 text-xs font-medium text-[#B9CE8B]">
                Opening your email draft to {PROFILE.socials.email}...
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono-tech text-xs text-[#C9C4B8]">
                Chennai, India · Remote Ready
              </span>

              <button
                type="submit"
                className="inline-flex min-h-[48px] items-center gap-2 bg-[#B9CE8B] px-6 py-3 text-sm font-bold text-[#1A1B19] transition-colors hover:bg-[#D0E0AB]"
              >
                <Send className="h-4 w-4" />
                <span>Compose Email</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
