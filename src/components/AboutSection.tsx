import {motion} from 'motion/react';
import {GraduationCap, Calendar, Rocket, BookOpen, Compass} from 'lucide-react';
import {ABOUT_CONTENT} from '../data/portfolioData';

const cardIcons = [GraduationCap, Calendar, Rocket, BookOpen];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-white/[0.06] bg-[#09090e] py-24 sm:py-28"
    >
      {/* Subtle section ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-1/4 h-72 w-72 rounded-full bg-violet-600/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
        >
          <p className="font-mono text-xs font-medium tracking-wider text-violet-400">
            01. Introduction
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {ABOUT_CONTENT.heading}
          </h2>
        </motion.div>

        {/* Two-column editorial layout */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Narrative, Journey, Goal, Interests */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
            className="space-y-8 lg:col-span-7"
          >
            <p className="text-base leading-relaxed text-zinc-200 sm:text-lg sm:leading-8">
              {ABOUT_CONTENT.bio}
            </p>

            <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  Development Journey
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {ABOUT_CONTENT.journey}
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  Career Goal
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {ABOUT_CONTENT.careerGoal}
                </p>
              </div>
            </div>

            {/* Interests as clean unboxed typographic list */}
            <div className="border-t border-white/10 pt-8">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Compass className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span>Core Interests</span>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {ABOUT_CONTENT.interests.map((interest) => (
                  <div
                    key={interest}
                    className="flex items-center gap-2.5 text-sm text-zinc-300"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-400 to-sky-400"
                    />
                    <span>{interest}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: 4 Animated Info Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:self-start">
            {ABOUT_CONTENT.infoCards.map((card, index) => {
              const Icon = cardIcons[index % cardIcons.length];
              return (
                <motion.div
                  key={card.title}
                  initial={{opacity: 0, y: 22}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, amount: 0.2}}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{y: -4}}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0e0e16] p-6 transition-colors duration-200 hover:border-violet-400/40"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 h-24 w-24 rounded-full bg-violet-500/10 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-violet-300 transition-colors group-hover:border-violet-400/35 group-hover:text-sky-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-base font-semibold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {card.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
