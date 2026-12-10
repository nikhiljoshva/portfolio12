import {useEffect} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {Download, Eye, FileText, Printer, X, ExternalLink} from 'lucide-react';
import {
  ABOUT_CONTENT,
  PORTFOLIO_PROFILE,
  PROJECTS,
  TECH_STACK,
} from '../data/portfolioData';
import {MagneticWrapper} from './MagneticButton';

interface ResumeSectionProps {
  isModalOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
}

export function ResumeSection({
  isModalOpen,
  onOpenModal,
  onCloseModal,
}: ResumeSectionProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModalOpen) onCloseModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isModalOpen, onCloseModal]);

  const handleDownload = () => {
    // If a real PDF file path is configured in PORTFOLIO_PROFILE.resumePdfUrl, download it directly.
    if (PORTFOLIO_PROFILE.resumePdfUrl) {
      const link = document.createElement('a');
      link.href = PORTFOLIO_PROFILE.resumePdfUrl;
      link.download = 'Nikhil_Joshva_T_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    // Otherwise open the clean factual resume viewer where the visitor can print/save as PDF.
    onOpenModal();
  };

  return (
    <section
      id="resume"
      className="relative border-t border-white/[0.06] bg-[#09090e] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="no-print pointer-events-none absolute right-1/4 bottom-0 h-72 w-72 rounded-full bg-violet-600/12 blur-[120px]"
      />

      <div className="no-print relative mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Text & Actions */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6"
          >
            <p className="font-mono text-xs font-medium tracking-wider text-violet-400">
              05. Curriculum Vitae
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              MY RESUME
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-zinc-300">
              Interested in learning more about my education, technical skills and projects?
              Explore my resume.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticWrapper>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_26px_rgba(124,58,237,0.35)] transition-all duration-200 hover:from-violet-500 hover:to-sky-500 whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              </MagneticWrapper>

              <MagneticWrapper>
                <button
                  type="button"
                  onClick={onOpenModal}
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-zinc-100 transition-colors duration-200 hover:border-violet-400/50 hover:bg-white/[0.08] whitespace-nowrap shrink-0"
                >
                  <Eye className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>View Resume</span>
                </button>
              </MagneticWrapper>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-zinc-500">
              Ready to attach your own PDF file anytime by adding it to{' '}
              <code className="font-mono text-zinc-300">public/</code> and setting{' '}
              <code className="font-mono text-zinc-300">resumePdfUrl</code>.
            </p>
          </motion.div>

          {/* Right Document-Style Preview Visual */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6"
          >
            <div
              onClick={onOpenModal}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenModal();
                }
              }}
              aria-label="Open full resume preview"
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/12 bg-[#0d0d15] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.55)] transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/45 sm:p-8"
            >
              {/* Top Document Header */}
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {PORTFOLIO_PROFILE.fullName}
                  </h3>
                  <p className="mt-1 text-xs text-sky-300">
                    {PORTFOLIO_PROFILE.degree} · {PORTFOLIO_PROFILE.department}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    {PORTFOLIO_PROFILE.college} · Expected {PORTFOLIO_PROFILE.expectedGraduation}
                  </p>
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-violet-300 transition-colors group-hover:text-sky-300">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>

              {/* Document Summary Preview */}
              <div className="mt-5 space-y-4 text-xs leading-relaxed text-zinc-400">
                <div>
                  <p className="font-semibold text-zinc-200">Profile Summary</p>
                  <p className="mt-1 line-clamp-3">{ABOUT_CONTENT.bio}</p>
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-white/[0.07] pt-4 sm:grid-cols-2">
                  <div>
                    <p className="font-semibold text-zinc-200">Technical Stack</p>
                    <p className="mt-1 text-zinc-400">
                      {TECH_STACK.map((s) => s.name).join(' · ')}
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-zinc-200">Projects</p>
                    <p className="mt-1 text-zinc-400">
                      {PROJECTS.map((p) => p.title).join(' · ')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-medium text-violet-300">
                <span>Click to inspect full document</span>
                <ExternalLink
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Fullscreen Factual Resume Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            key="resume-modal"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            onClick={onCloseModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-heading"
          >
            <motion.div
              initial={{opacity: 0, scale: 0.96, y: 16}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.96, y: 12}}
              transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
              onClick={(e) => e.stopPropagation()}
              className="print-resume relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0c0c14] p-6 text-zinc-200 shadow-2xl sm:p-10"
            >
              {/* Modal Controls */}
              <div className="no-print mb-6 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <span className="font-mono text-xs text-zinc-400">
                  Resume Preview
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-violet-500"
                  >
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Save / Print PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={onCloseModal}
                    aria-label="Close resume modal"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:bg-white/15"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Clean Factual Resume Document */}
              <div className="space-y-7">
                <header className="border-b border-white/15 pb-5">
                  <h3
                    id="resume-modal-heading"
                    className="font-display text-2xl font-bold text-white sm:text-3xl"
                  >
                    {PORTFOLIO_PROFILE.fullName}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-violet-300">
                    {PORTFOLIO_PROFILE.professionalTitle}
                  </p>
                  <p className="mt-2 text-xs text-zinc-400">
                    {PORTFOLIO_PROFILE.email} · {PORTFOLIO_PROFILE.college} · Expected{' '}
                    {PORTFOLIO_PROFILE.expectedGraduation}
                  </p>
                </header>

                <section>
                  <h4 className="font-display text-sm font-bold tracking-wider text-white">
                    About
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {ABOUT_CONTENT.bio}
                  </p>
                </section>

                <section>
                  <h4 className="font-display text-sm font-bold tracking-wider text-white">
                    Education
                  </h4>
                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2 text-sm">
                    <div>
                      <p className="font-semibold text-zinc-100">
                        {PORTFOLIO_PROFILE.degree} — {PORTFOLIO_PROFILE.department}
                      </p>
                      <p className="text-zinc-400">{PORTFOLIO_PROFILE.college}</p>
                    </div>
                    <span className="font-mono text-xs text-zinc-400 tabular-nums">
                      Expected Graduation: {PORTFOLIO_PROFILE.expectedGraduation}
                    </span>
                  </div>
                </section>

                <section>
                  <h4 className="font-display text-sm font-bold tracking-wider text-white">
                    Technical Skills (Learning &amp; Project Stack)
                  </h4>
                  <div className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
                    <p>
                      <span className="font-semibold text-zinc-100">Programming:</span>{' '}
                      <span className="text-zinc-300">C, Python</span>
                    </p>
                    <p>
                      <span className="font-semibold text-zinc-100">Frontend:</span>{' '}
                      <span className="text-zinc-300">HTML, CSS, JavaScript, React</span>
                    </p>
                    <p>
                      <span className="font-semibold text-zinc-100">Database:</span>{' '}
                      <span className="text-zinc-300">MySQL</span>
                    </p>
                    <p>
                      <span className="font-semibold text-zinc-100">Tools:</span>{' '}
                      <span className="text-zinc-300">Git, GitHub, VS Code</span>
                    </p>
                  </div>
                </section>

                <section>
                  <h4 className="font-display text-sm font-bold tracking-wider text-white">
                    Projects
                  </h4>
                  <div className="mt-3 space-y-4">
                    {PROJECTS.map((project) => (
                      <div key={project.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="font-semibold text-zinc-100">
                            {project.title} —{' '}
                            <span className="font-normal text-zinc-400">
                              {project.category}
                            </span>
                          </p>
                          <span className="font-mono text-xs text-zinc-400">
                            {project.technologies.join(' · ')}
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-zinc-300">
                          {project.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h4 className="font-display text-sm font-bold tracking-wider text-white">
                    Interests
                  </h4>
                  <p className="mt-2 text-sm text-zinc-300">
                    {ABOUT_CONTENT.interests.join(' · ')}
                  </p>
                </section>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
