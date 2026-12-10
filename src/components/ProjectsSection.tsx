import {useEffect, useState, type MouseEvent} from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Layers,
  X,
  CheckCircle2,
  Info,
} from 'lucide-react';
import {PROJECTS, type ProjectItem} from '../data/portfolioData';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

function ProjectCard({project, index, onSelect}: ProjectCardProps) {
  const prefersReduced = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, {stiffness: 180, damping: 24});
  const springY = useSpring(mouseY, {stiffness: 180, damping: 24});

  const rotateY = useTransform(springX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [4.5, -4.5]);

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      initial={{opacity: 0, y: 28}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.15}}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={prefersReduced ? undefined : {perspective: 1100}}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="group"
    >
      <motion.div
        style={prefersReduced ? undefined : {rotateX, rotateY}}
        className="relative grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b12] transition-colors duration-300 hover:border-violet-400/45 lg:grid-cols-12"
      >
        {/* Subtle ambient accent */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accentColor} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
        />

        {/* Preview Image Column */}
        <div className="relative overflow-hidden bg-zinc-900 lg:col-span-6">
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Inspect ${project.title} preview`}
            className="block h-full w-full text-left focus-visible:outline-none"
          >
            <div className="aspect-[4/3] h-full w-full overflow-hidden">
              {!imgError ? (
                <img
                  src={project.image}
                  alt={`${project.title} — ${project.category} preview`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-violet-950/70 via-zinc-900 to-sky-950/70 p-8 text-center">
                  <Layers className="h-10 w-10 text-violet-300" />
                  <p className="mt-3 font-display text-lg font-semibold text-white">
                    {project.title}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">{project.category}</p>
                </div>
              )}
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-65 transition-opacity duration-300 group-hover:opacity-45" />
          </button>
        </div>

        {/* Details Column */}
        <div className="relative z-10 flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
          <div>
            {/* Editorial unboxed index & category */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-400">
              <span className="font-mono text-violet-300 tabular-nums">
                Project {project.index}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-sky-300">{project.category}</span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {project.title}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {project.description}
            </p>

            {/* Feature list */}
            {project.features && project.features.length > 0 && (
              <div className="mt-6">
                <p className="text-xs font-semibold tracking-wider text-zinc-400">
                  Key Capabilities
                </p>
                <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300 sm:text-sm"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="mt-8 border-t border-white/10 pt-5">
            {/* Zero-pill clean unboxed technologies list */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-zinc-400">
              {project.technologies.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-2.5">
                  <span className="text-zinc-200">{tech}</span>
                  {idx < project.technologies.length - 1 && (
                    <span aria-hidden="true" className="text-zinc-600">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelect(project)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:from-violet-500 hover:to-sky-500 whitespace-nowrap shrink-0"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Demo</span>
              </button>

              <button
                type="button"
                onClick={() => onSelect(project)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-zinc-200 transition-colors duration-200 hover:border-violet-400/50 hover:bg-white/[0.08] whitespace-nowrap shrink-0"
              >
                <Code2 className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                <span>GitHub Repo</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.06] bg-[#050507] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-0 h-80 w-80 rounded-full bg-sky-500/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
        >
          <p className="font-mono text-xs font-medium tracking-wider text-sky-400">
            04. Selected Works
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            THINGS I&apos;VE BUILT
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Practical projects built while learning web architecture, user interface design, and
            applied problem solving.
          </p>
        </motion.div>

        <div className="mt-12 space-y-8">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Interactive Project Case Study & Preview Lightbox */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-modal"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.22}}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{opacity: 0, scale: 0.95, y: 16}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.96, y: 12}}
              transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0d0d15] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-zinc-200 transition-colors hover:bg-white/15"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-900">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <span className="font-mono text-violet-300">
                    Project {selectedProject.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-sky-300">{selectedProject.category}</span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {selectedProject.description}
                </p>

                {selectedProject.features && (
                  <div className="mt-6">
                    <p className="text-xs font-semibold tracking-wider text-zinc-400">
                      Included Features
                    </p>
                    <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {selectedProject.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2 text-sm text-zinc-300"
                        >
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-violet-400"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-xs font-medium text-zinc-400">
                    Technologies: {selectedProject.technologies.join(' · ')}
                  </p>

                  {selectedProject.isPlaceholderLinks && (
                    <div className="mt-4 flex items-start gap-3 rounded-xl border border-sky-400/25 bg-sky-500/10 p-4 text-xs leading-relaxed text-sky-200">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                      <span>
                        Placeholder repository and live deployment URLs are currently active.
                        Update <code className="font-mono text-white">githubUrl</code> and{' '}
                        <code className="font-mono text-white">liveUrl</code> in{' '}
                        <code className="font-mono text-white">src/data/portfolioData.ts</code>{' '}
                        once hosted links are ready.
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
