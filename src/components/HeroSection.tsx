import {useEffect, useState, type MouseEvent} from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import {ArrowDown, ArrowRight, Download, User} from 'lucide-react';
import {
  HERO_CONTENT,
  HERO_ROLES,
  PORTFOLIO_PROFILE,
} from '../data/portfolioData';
import {MagneticWrapper} from './MagneticButton';
import {ParticleField} from './ParticleField';

interface HeroSectionProps {
  onDownloadResume: () => void;
}

export function HeroSection({onDownloadResume}: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  // Subtle parallax for the portrait card
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, {stiffness: 140, damping: 22});
  const smoothY = useSpring(pointerY, {stiffness: 140, damping: 22});
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  const handleHeroMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleHeroLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <section
      id="home"
      onMouseMove={handleHeroMove}
      onMouseLeave={handleHeroLeave}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#050507] pt-24 pb-20"
    >
      {/* Subtle animated architectural grid */}
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-65"
      />

      {/* Floating particle constellation */}
      <ParticleField />

      {/* Moving gradient orbs */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : {
                x: [0, 38, -24, 0],
                y: [0, -28, 22, 0],
                scale: [1, 1.08, 0.96, 1],
              }
        }
        transition={{duration: 16, repeat: Infinity, ease: 'easeInOut'}}
        className="pointer-events-none absolute -top-24 -left-24 h-[28rem] w-[28rem] rounded-full bg-violet-600/20 blur-[120px]"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : {
                x: [0, -42, 26, 0],
                y: [0, 32, -24, 0],
                scale: [1, 0.94, 1.06, 1],
              }
        }
        transition={{duration: 19, repeat: Infinity, ease: 'easeInOut'}}
        className="pointer-events-none absolute right-[-6rem] bottom-[-4rem] h-[30rem] w-[30rem] rounded-full bg-sky-500/16 blur-[130px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.div
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-wide text-zinc-400 sm:text-sm"
            >
              <span className="text-violet-300">{PORTFOLIO_PROFILE.department}</span>
              <span aria-hidden="true" className="text-zinc-600">
                ·
              </span>
              <span>{PORTFOLIO_PROFILE.college}</span>
              <span aria-hidden="true" className="text-zinc-600">
                ·
              </span>
              <span className="tabular-nums">
                Class of {PORTFOLIO_PROFILE.expectedGraduation}
              </span>
            </motion.div>

            {/* Staggered Display Headline */}
            <motion.h1
              initial={{opacity: 0, y: 24}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
              className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]"
            >
              HEY, I&apos;M{' '}
              <span className="bg-gradient-to-r from-violet-400 via-purple-300 to-sky-400 bg-clip-text text-transparent">
                NIKHIL.
              </span>
            </motion.h1>

            {/* Animated Role Subtitle */}
            <motion.div
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1]}}
              className="mt-4 flex h-9 items-center overflow-hidden"
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={HERO_ROLES[roleIndex]}
                  initial={{opacity: 0, y: 14}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -14}}
                  transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                  className="font-display text-lg font-semibold text-sky-300 sm:text-2xl"
                >
                  {HERO_ROLES[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </motion.div>

            <motion.p
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1]}}
              className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg"
            >
              {HERO_CONTENT.description}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1]}}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticWrapper>
                <button
                  type="button"
                  onClick={scrollToProjects}
                  className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(124,58,237,0.38)] transition-all duration-200 hover:from-violet-500 hover:to-sky-500 hover:shadow-[0_0_36px_rgba(56,189,248,0.4)] whitespace-nowrap shrink-0"
                >
                  <span>Explore My Projects</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </MagneticWrapper>

              <MagneticWrapper>
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-zinc-100 backdrop-blur-md transition-all duration-200 hover:border-violet-400/50 hover:bg-white/[0.09] whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              </MagneticWrapper>
            </motion.div>

            {/* Clean unboxed editorial metadata strip */}
            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              transition={{duration: 0.6, delay: 0.44}}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs text-zinc-400 sm:text-sm"
            >
              <div>
                <span className="text-zinc-500">Degree · </span>
                <span className="font-medium text-zinc-200">{PORTFOLIO_PROFILE.degree}</span>
              </div>
              <div>
                <span className="text-zinc-500">Focus · </span>
                <span className="font-medium text-zinc-200">AI &amp; ML · Web Engineering</span>
              </div>
              <div>
                <span className="text-zinc-500">Email · </span>
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="font-medium text-zinc-200 transition-colors hover:text-violet-300"
                >
                  {PORTFOLIO_PROFILE.email}
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Portrait Visual Card */}
          <motion.div
            initial={{opacity: 0, scale: 0.94, y: 20}}
            animate={{opacity: 1, scale: 1, y: 0}}
            transition={{duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1]}}
            className="flex items-center justify-center lg:col-span-5"
            style={{perspective: 1000}}
          >
            <motion.div
              style={prefersReduced ? undefined : {rotateX, rotateY}}
              className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/12 bg-[#0c0c12] p-3 shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
            >
              {/* Soft outer rim aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-br from-violet-500/20 via-transparent to-sky-500/20 opacity-70 blur-xl"
              />

              <div className="relative aspect-square overflow-hidden rounded-xl bg-zinc-900">
                {!imgError ? (
                  <img
                    src={PORTFOLIO_PROFILE.portraitImage}
                    alt="Portrait of Nikhil Joshva T., Computer Science Engineering student"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-violet-950/70 via-zinc-900 to-sky-950/70 p-8 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-white/5">
                      <User className="h-10 w-10 text-violet-300" />
                    </div>
                    <p className="mt-4 font-display text-lg font-semibold text-white">
                      {PORTFOLIO_PROFILE.fullName}
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">
                      {PORTFOLIO_PROFILE.department}
                    </p>
                  </div>
                )}

                {/* Subtle bottom gradient scrim for legible caption */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5">
                  <p className="font-display text-base font-semibold text-white">
                    {PORTFOLIO_PROFILE.fullName}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-300">
                    {PORTFOLIO_PROFILE.degree} · {PORTFOLIO_PROFILE.college}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll-Down Indicator */}
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          transition={{delay: 0.75, duration: 0.5}}
          className="mt-14 flex justify-center lg:mt-16"
        >
          <button
            type="button"
            onClick={scrollToAbout}
            aria-label="Scroll to About section"
            className="group flex flex-col items-center gap-2 text-xs font-medium tracking-wider text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={prefersReduced ? undefined : {y: [0, 6, 0]}}
              transition={{duration: 1.8, repeat: Infinity, ease: 'easeInOut'}}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] transition-colors group-hover:border-violet-400/50"
            >
              <ArrowDown className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
            </motion.span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
