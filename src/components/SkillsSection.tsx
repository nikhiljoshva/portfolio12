import {useState} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {
  Code2,
  Terminal,
  FileCode2,
  Palette,
  Braces,
  Atom,
  Database,
  GitBranch,
  FolderGit2,
  Laptop,
} from 'lucide-react';
import {TECH_STACK, type SkillItem} from '../data/portfolioData';

const CATEGORIES = ['All', 'Programming', 'Frontend', 'Database', 'Tools'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

const SKILL_ICON_MAP: Record<string, typeof Code2> = {
  c: Terminal,
  python: Code2,
  html: FileCode2,
  css: Palette,
  javascript: Braces,
  react: Atom,
  mysql: Database,
  git: GitBranch,
  github: FolderGit2,
  vscode: Laptop,
};

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');

  const filteredSkills: SkillItem[] =
    activeCategory === 'All'
      ? TECH_STACK
      : TECH_STACK.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      className="relative border-t border-white/[0.06] bg-[#09090e] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-0 h-80 w-80 rounded-full bg-violet-600/12 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
          >
            <p className="font-mono text-xs font-medium tracking-wider text-violet-400">
              03. Learning &amp; Building With
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              MY TECH STACK
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Technologies and developer tools I am actively learning, practicing, and applying in
              academic and personal projects.
            </p>
          </motion.div>

          {/* Interactive Category Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter tech stack by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#050507] p-1 self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-[0_0_20px_rgba(124,58,237,0.35)]'
                      : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skill Cards Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => {
              const Icon = SKILL_ICON_MAP[skill.id] ?? Code2;
              return (
                <motion.div
                  key={skill.id}
                  layout
                  initial={{opacity: 0, y: 18, scale: 0.97}}
                  animate={{opacity: 1, y: 0, scale: 1}}
                  exit={{opacity: 0, scale: 0.96}}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.03,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{y: -4}}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d15] p-6 transition-colors duration-200 hover:border-violet-400/45"
                >
                  {/* Subtle hover aura */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -right-16 h-32 w-32 rounded-full bg-gradient-to-br from-violet-500/15 to-sky-500/15 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-violet-300 transition-colors duration-200 group-hover:border-sky-400/40 group-hover:text-sky-300">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-medium text-zinc-400">
                        {skill.category} · <span className="text-sky-300">{skill.stage}</span>
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-white">
                      {skill.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {skill.summary}
                    </p>
                  </div>

                  {/* Animated Learning Focus Bar (compositor scaleX) */}
                  <div className="mt-6 pt-4 border-t border-white/[0.07]">
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                      <span>Learning Momentum</span>
                      <span className="font-mono text-zinc-300 tabular-nums">
                        {skill.stage}
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800/90">
                      <motion.div
                        initial={{scaleX: 0}}
                        whileInView={{scaleX: skill.progress / 100}}
                        viewport={{once: true, amount: 0.4}}
                        transition={{duration: 0.85, ease: [0.16, 1, 0.3, 1]}}
                        style={{originX: 0}}
                        className="h-full w-full rounded-full bg-gradient-to-r from-violet-500 via-purple-400 to-sky-400"
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
