import {useEffect, useState} from 'react';
import {motion, AnimatePresence, useReducedMotion} from 'motion/react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({onComplete}: LoadingScreenProps) {
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(prefersReduced ? 100 : 0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      const quickTimer = window.setTimeout(() => {
        setExiting(true);
        window.setTimeout(onComplete, 250);
      }, 300);
      return () => window.clearTimeout(quickTimer);
    }

    const start = performance.now();
    const duration = 1350;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        window.setTimeout(onComplete, 520);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete, prefersReduced]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="preloader"
          initial={{opacity: 1}}
          exit={{opacity: 0, y: -24, filter: 'blur(8px)'}}
          transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050507] px-6"
          aria-label="Loading portfolio"
        >
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-80 w-80 rounded-full bg-gradient-to-tr from-violet-600/25 via-purple-500/15 to-sky-500/20 blur-3xl"
          />

          <div className="relative flex flex-col items-center">
            {/* Animated Initials Monogram "N" */}
            <motion.div
              initial={{scale: 0.86, opacity: 0}}
              animate={{scale: 1, opacity: 1}}
              transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
              className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-white/10 bg-zinc-950/80 shadow-[0_0_50px_rgba(139,92,246,0.28)]"
            >
              <svg
                viewBox="0 0 80 80"
                className="h-14 w-14"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="monogramGrad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#a78bfa" />
                    <stop offset="55%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#38bdf8" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M20 60V20L60 60V20"
                  stroke="url(#monogramGrad)"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{pathLength: 0, opacity: 0.3}}
                  animate={{pathLength: 1, opacity: 1}}
                  transition={{duration: 0.9, ease: [0.16, 1, 0.3, 1]}}
                />
              </svg>
            </motion.div>

            <motion.p
              initial={{opacity: 0, y: 8}}
              animate={{opacity: 1, y: 0}}
              transition={{delay: 0.25, duration: 0.45}}
              className="mt-6 font-display text-sm font-semibold tracking-[0.22em] text-zinc-200"
            >
              NIKHIL JOSHVA T.
            </motion.p>

            {/* Progress Bar */}
            <div className="mt-6 w-56 sm:w-64">
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-zinc-800/90">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 via-purple-400 to-sky-400 transition-[width] duration-75 ease-out"
                  style={{width: `${progress}%`}}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between font-mono text-xs text-zinc-400 tabular-nums">
                <span>Loading Experience</span>
                <span>{progress}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
