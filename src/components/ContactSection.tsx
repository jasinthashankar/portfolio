import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticWrap, SectionDivider } from './MotionPrimitives';

export function ContactSection() {
  const prefersReduced = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.socials.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.socials.email}`;
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    return `mailto:${PROFILE.socials.email}?subject=${subject}&body=${body}`;
  };

  const validateFields = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMessage('Please fill in your name, email address, and message.');
      setStatusMessage(null);
      return false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      setStatusMessage(null);
      return false;
    }
    setErrorMessage(null);
    return true;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateFields()) return;

    window.location.href = buildMailtoHref();
    setStatusMessage(
      'Opened your default email client with your pre-filled message addressed to jasinthashankar@gmail.com.'
    );
  };

  const handleCopyDraft = async () => {
    if (!validateFields()) return;
    const formatted = `To: ${PROFILE.socials.email}\nFrom: ${name.trim()} (${email.trim()})\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedDraft(true);
      setStatusMessage('Formatted message copied to clipboard for easy pasting.');
      window.setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setErrorMessage('Clipboard access was blocked by the browser.');
    }
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionDivider index="08" label="GET IN TOUCH" />

        <motion.div
          initial={{ opacity: 0, y: prefersReduced ? 0 : 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden border border-[#B9A9FF]/20 bg-gradient-to-br from-[#101629] via-[#0B1020] to-[#080B16] p-6 sm:p-10 lg:p-12"
        >
          {/* Ambient glow inside contact canvas */}
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#695CFF]/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Info */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#F4F3FF] sm:text-4xl">
                  Have an Idea?{' '}
                  <span className="text-gradient-indigo-cyan">
                    Let&apos;s Build Something Great.
                  </span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#A7B3CE] sm:text-base">
                  I&apos;m always interested in exploring software engineering opportunities, collaborating on meaningful projects, and learning something new.
                </p>
                <div className="mt-4 inline-flex items-center gap-2 border border-[#42D9FF]/30 bg-[#080B16]/80 px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#42D9FF]">
                  <span className="h-1.5 w-1.5 bg-[#42D9FF]" />
                  Open to SWE Internships &amp; 2027 New-Grad Roles
                </div>
              </div>

              <div className="mt-8 space-y-3">
                {/* Email Card with Copy (44px min tap targets) */}
                <div className="flex items-center justify-between gap-2 border border-[#B9A9FF]/20 bg-[#080B16]/90 px-3 py-2">
                  <a
                    href={`mailto:${PROFILE.socials.email}`}
                    className="flex min-h-[44px] min-w-0 flex-1 items-center gap-3 text-sm font-medium text-[#F4F3FF] transition-colors hover:text-[#42D9FF]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#695CFF]/40 bg-[#695CFF]/15 text-[#B9A9FF]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <span className="truncate">{PROFILE.socials.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-1.5 border border-[#B9A9FF]/20 bg-[#101629] px-3 py-2 font-mono-tech text-[10px] text-[#E5E3FA] transition-colors hover:border-[#42D9FF] hover:text-[#42D9FF]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#42D9FF]" />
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

                {/* LinkedIn & GitHub */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[44px] items-center justify-between border border-[#B9A9FF]/20 bg-[#080B16]/90 px-4 py-3 text-sm font-medium text-[#F4F3FF] transition-colors hover:border-[#42D9FF] hover:text-[#42D9FF]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Linkedin className="h-4 w-4 text-[#42D9FF]" />
                      <span>LinkedIn</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[44px] items-center justify-between border border-[#B9A9FF]/20 bg-[#080B16]/90 px-4 py-3 text-sm font-medium text-[#F4F3FF] transition-colors hover:border-[#42D9FF] hover:text-[#42D9FF]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Github className="h-4 w-4 text-[#B9A9FF]" />
                      <span>GitHub</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Contact Composer */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#B9A9FF]/18 bg-[#080B16]/90 p-6 sm:p-7 lg:col-span-7"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#F4F3FF]">
                  Compose a Message
                </h3>
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#42D9FF]">
                  Opens Email Client
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-wider text-[#8E9BB8]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full border border-[#B9A9FF]/22 bg-[#101629] px-4 py-3 text-sm text-[#F4F3FF] placeholder-[#8E9BB8] transition-colors focus:border-[#42D9FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-wider text-[#A7B3CE]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full border border-[#B9A9FF]/22 bg-[#101629] px-4 py-3 text-sm text-[#F4F3FF] placeholder-[#8E9BB8] transition-colors focus:border-[#42D9FF] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-wider text-[#A7B3CE]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or collaboration idea..."
                  className="w-full resize-none border border-[#B9A9FF]/22 bg-[#101629] px-4 py-3 text-sm text-[#F4F3FF] placeholder-[#8E9BB8] transition-colors focus:border-[#42D9FF] focus:outline-none"
                />
              </div>

              {errorMessage && (
                <p
                  role="alert"
                  className="mt-3 border border-rose-400/40 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-300"
                >
                  {errorMessage}
                </p>
              )}

              {statusMessage && (
                <p
                  role="status"
                  className="mt-3 border border-[#42D9FF]/40 bg-[#42D9FF]/10 px-3.5 py-2 text-xs text-[#42D9FF]"
                >
                  {statusMessage}
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <MagneticWrap strength={0.2}>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 bg-[#5245E5] px-5 py-3 text-xs font-semibold text-[#F4F3FF] shadow-[0_10px_28px_rgba(82,69,229,0.4)] transition-colors hover:bg-[#42D9FF] hover:text-[#080B16]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Send via Email App</span>
                  </button>
                </MagneticWrap>

                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#B9A9FF]/25 bg-[#101629] px-4 py-3 text-xs font-medium text-[#F4F3FF] transition-colors hover:border-[#42D9FF] hover:text-[#42D9FF]"
                >
                  {copiedDraft ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#42D9FF]" />
                      <span>Message Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
