import {useEffect, useState} from 'react';
import {motion, useMotionValue, useSpring, useReducedMotion} from 'motion/react';

export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hoveredInteractive, setHoveredInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = {damping: 28, stiffness: 320, mass: 0.45};
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const pointerFine = window.matchMedia('(pointer: fine)').matches;
    if (!pointerFine) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, input, textarea, [data-cursor="interactive"]');
      setHoveredInteractive(Boolean(interactive));
    };

    const handleLeave = () => {
      mouseX.set(-100);
      mouseY.set(-100);
    };

    window.addEventListener('mousemove', handleMove, {passive: true});
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY, prefersReduced]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 hidden lg:block">
      {/* Trailing subtle ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: hoveredInteractive ? 1.55 : 1,
          borderColor: hoveredInteractive
            ? 'rgba(56, 189, 248, 0.55)'
            : 'rgba(139, 92, 246, 0.42)',
        }}
        transition={{duration: 0.16}}
        className="fixed top-0 left-0 h-8 w-8 rounded-full border bg-violet-500/5"
      />
      {/* Ambient cursor aura */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="fixed top-0 left-0 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.08)_0%,rgba(56,189,248,0.03)_45%,transparent_70%)]"
      />
    </div>
  );
}
