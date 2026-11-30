import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const SPRING_EASE = [0.22, 1, 0.36, 1] as const;

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400 origin-left z-[100]"
    />
  );
};

export const Reveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}> = ({ children, delay = 0, className = '', y = 20 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, ease: SPRING_EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const SpotlightCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, opacity: 0 }))}
      className={`relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-[#111114]/90 transition-colors duration-300 hover:border-zinc-700 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: coords.opacity,
          background: `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, rgba(16, 185, 129, 0.10), transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

export interface TabOption<T extends string> {
  id: T;
  label: string;
  count?: number;
}

export function AnimatedPillTabs<T extends string>({
  tabs,
  active,
  onChange,
  layoutId,
}: {
  tabs: TabOption<T>[];
  active: T;
  onChange: (id: T) => void;
  layoutId: string;
}) {
  return (
    <div className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-1 backdrop-blur-md sm:rounded-full">
      {tabs.map((tab) => {
        const isActive = tab.id === active;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
              isActive ? 'text-zinc-950' : 'text-zinc-400 hover:text-zinc-100'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-zinc-100"
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              <span>{tab.label}</span>
              {typeof tab.count === 'number' && (
                <span
                  className={`font-mono text-[10px] ${
                    isActive ? 'text-zinc-600' : 'text-zinc-500'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
