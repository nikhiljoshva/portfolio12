import {useRef, useState, type ReactNode, type MouseEvent} from 'react';
import {motion, useReducedMotion} from 'motion/react';

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticWrapper({
  children,
  className = '',
  strength = 0.22,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [offset, setOffset] = useState({x: 0, y: 0});

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({x: relX * strength, y: relY * strength});
  };

  const handleMouseLeave = () => {
    setOffset({x: 0, y: 0});
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{x: offset.x, y: offset.y}}
      transition={{type: 'spring', stiffness: 320, damping: 20, mass: 0.35}}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}
