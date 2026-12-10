import {useState, type FormEvent} from 'react';
import {motion} from 'motion/react';
import {Mail, Github, Copy, Check, Send, Info} from 'lucide-react';
import {PORTFOLIO_PROFILE} from '../data/portfolioData';
import {MagneticWrapper} from './MagneticButton';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [draftNotice, setDraftNotice] = useState<string | null>(null);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorNotice(null);
    setDraftNotice(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorNotice('Please complete your name, email address, and message before continuing.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );

    // No backend server is connected, so we transparently open a pre-filled mailto draft.
    window.location.href = `mailto:${PORTFOLIO_PROFILE.email}?subject=${subject}&body=${body}`;
    setDraftNotice(
      `Prepared your email draft for ${PORTFOLIO_PROFILE.email}. Note: this static portfolio has no backend mail server connected—if your mail app did not open, please email directly.`
    );
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.06] bg-[#050507] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/3 h-80 w-80 rounded-full bg-sky-500/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
        >
          <p className="font-mono text-xs font-medium tracking-wider text-sky-400">
            06. Get In Touch
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            LET&apos;S CONNECT
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-zinc-300">
            Have an idea, project or opportunity? I&apos;d love to connect and learn something new.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={{opacity: 0, y: 22}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="rounded-2xl border border-white/10 bg-[#0b0b12] p-6 transition-colors duration-200 hover:border-violet-400/40">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-violet-300">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-zinc-400">Email</p>
                    <a
                      href={`mailto:${PORTFOLIO_PROFILE.email}`}
                      className="text-sm font-semibold text-white transition-colors hover:text-violet-300 sm:text-base"
                    >
                      {PORTFOLIO_PROFILE.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-violet-400/40 hover:text-white whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* GitHub Placeholder Card */}
            <div className="rounded-2xl border border-white/10 bg-[#0b0b12] p-6 transition-colors duration-200 hover:border-sky-400/40">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-sky-300">
                  <Github className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-zinc-400">GitHub Profile</p>
                  <a
                    href={PORTFOLIO_PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-white transition-colors hover:text-sky-300 sm:text-base"
                  >
                    {PORTFOLIO_PROFILE.githubHandle}
                  </a>
                </div>
              </div>
            </div>

            {/* Honest Profile Note */}
            <div className="rounded-2xl border border-white/10 bg-[#0b0b12]/70 p-6 text-sm leading-relaxed text-zinc-400">
              <p className="font-semibold text-zinc-200">{PORTFOLIO_PROFILE.fullName}</p>
              <p className="mt-1">
                {PORTFOLIO_PROFILE.degree} · {PORTFOLIO_PROFILE.department}
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                {PORTFOLIO_PROFILE.college} · Class of {PORTFOLIO_PROFILE.expectedGraduation}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{opacity: 0, y: 22}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/10 bg-[#0b0b12] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold tracking-wide text-zinc-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Nikhil Joshva T"
                    className="mt-2 w-full rounded-xl border border-white/12 bg-[#050507] px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition-all duration-200 focus:border-violet-400 focus:ring-2 focus:ring-violet-500/25 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold tracking-wide text-zinc-300"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-white/12 bg-[#050507] px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition-all duration-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/25 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold tracking-wide text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share an idea, collaboration, or opportunity..."
                  className="mt-2 w-full resize-y rounded-xl border border-white/12 bg-[#050507] px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition-all duration-200 focus:border-violet-400 focus:ring-2 focus:ring-violet-500/25 focus:outline-none"
                />
              </div>

              {errorNotice && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200"
                >
                  {errorNotice}
                </p>
              )}

              {draftNotice && (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2.5 rounded-xl border border-sky-400/30 bg-sky-500/10 px-4 py-3 text-xs leading-relaxed text-sky-200"
                >
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                  <span>{draftNotice}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-zinc-500">
                  Direct recipient:{' '}
                  <span className="font-mono text-zinc-300">
                    {PORTFOLIO_PROFILE.email}
                  </span>
                </p>

                <MagneticWrapper>
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(124,58,237,0.35)] transition-all duration-200 hover:from-violet-500 hover:to-sky-500 whitespace-nowrap shrink-0"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </MagneticWrapper>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
