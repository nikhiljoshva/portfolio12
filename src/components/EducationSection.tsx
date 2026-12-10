import {useRef} from 'react';
import {motion, useScroll, useTransform} from 'motion/react';
import {Building2, GraduationCap, CalendarDays} from 'lucide-react';
import {EDUCATION_TIMELINE} from '../data/portfolioData';

export function EducationSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const {scrollYProgress} = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="education"
      className="relative border-t border-white/[0.06] bg-[#050507] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-sky-500/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
        >
          <p className="font-mono text-xs font-medium tracking-wider text-sky-400">
            02. Academic Background
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            MY EDUCATION
          </h2>
        </motion.div>

        {/* Animated Vertical Timeline */}
        <div ref={containerRef} className="relative mt-14 pl-8 sm:pl-12">
          {/* Static track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-[2px] bg-white/10 sm:left-4"
          />
          {/* Scroll-driven active gradient line */}
          <motion.div
            aria-hidden="true"
            style={{scaleY: lineScaleY, originY: 0}}
            className="absolute top-2 bottom-2 left-3 w-[2px] bg-gradient-to-b from-violet-400 via-purple-400 to-sky-400 sm:left-4"
          />

          <div className="space-y-10">
            {EDUCATION_TIMELINE.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{opacity: 0, y: 24}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative rounded-2xl border border-white/10 bg-[#0b0b12] p-6 transition-colors duration-200 hover:border-violet-400/35 sm:p-8"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute top-8 -left-[29px] flex h-5 w-5 items-center justify-center rounded-full border border-violet-400/60 bg-[#050507] shadow-[0_0_16px_rgba(139,92,246,0.5)] sm:-left-[41px]"
                >
                  <span className="h-2 w-2 rounded-full bg-gradient-to-r from-violet-400 to-sky-400" />
                </span>

                {/* Unboxed metadata header */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400 sm:text-sm">
                  <div className="flex items-center gap-2 font-mono text-violet-300 tabular-nums">
                    <CalendarDays className="h-4 w-4 text-sky-400" aria-hidden="true" />
                    <span>{item.period}</span>
                  </div>
                  <span className="font-medium text-zinc-300">{item.status}</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
                  {item.degree}
                </h3>

                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-300">
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="h-4 w-4 text-violet-400" aria-hidden="true" />
                    <span>{item.department}</span>
                  </span>
                  <span aria-hidden="true" className="text-zinc-600">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="h-4 w-4 text-sky-400" aria-hidden="true" />
                    <span>{item.institution}</span>
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-zinc-400"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
